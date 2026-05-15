/**
 * Google OAuth (desktop / user) auth for Search Console scripts.
 * Opens a browser on first run, then reuses a gitignored token file.
 */

import { exec } from "node:child_process";
import { promises as fs } from "node:fs";
import http from "node:http";
import path from "node:path";
import { OAuth2Client, type Credentials } from "google-auth-library";

const SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"];
const OAUTH_PORT = 4319;
const REDIRECT_PATH = "/oauth2callback";
const REDIRECT_URI = `http://127.0.0.1:${OAUTH_PORT}${REDIRECT_PATH}`;
const TOKEN_PATH = path.join("data", "search-console", "oauth-token.json");

type OAuthClientConfig = {
  clientId: string;
  clientSecret: string;
};

function openBrowser(url: string): void {
  const escaped = url.replace(/"/g, '\\"');
  const command =
    process.platform === "win32"
      ? `start "" "${escaped}"`
      : process.platform === "darwin"
        ? `open "${escaped}"`
        : `xdg-open "${escaped}"`;

  exec(command, (err) => {
    if (err) console.warn("Could not open browser automatically. Use the URL printed below.");
  });
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function loadOAuthClientConfig(): Promise<OAuthClientConfig> {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim();
  if (clientId && clientSecret) {
    return { clientId, clientSecret };
  }

  const clientPath =
    process.env.GOOGLE_OAUTH_CLIENT_PATH?.trim() ??
    path.join("credentials", "google-oauth-client.json");

  if (!(await fileExists(clientPath))) {
    throw new Error(
      "Missing OAuth client credentials. Set GOOGLE_OAUTH_CLIENT_ID and " +
        "GOOGLE_OAUTH_CLIENT_SECRET in .env.local, or download a Desktop OAuth " +
        `client JSON to ${clientPath} (see README).`,
    );
  }

  const raw = await fs.readFile(clientPath, "utf8");
  const json = JSON.parse(raw) as {
    installed?: { client_id?: string; client_secret?: string };
    web?: { client_id?: string; client_secret?: string };
  };
  const block = json.installed ?? json.web;
  if (!block?.client_id || !block?.client_secret) {
    throw new Error(`Invalid OAuth client file: ${clientPath}`);
  }

  return { clientId: block.client_id, clientSecret: block.client_secret };
}

async function saveToken(credentials: Credentials): Promise<void> {
  await fs.mkdir(path.dirname(TOKEN_PATH), { recursive: true });
  await fs.writeFile(TOKEN_PATH, JSON.stringify(credentials, null, 2), "utf8");
}

async function loadStoredToken(): Promise<Credentials | null> {
  if (!(await fileExists(TOKEN_PATH))) return null;
  const raw = await fs.readFile(TOKEN_PATH, "utf8");
  return JSON.parse(raw) as Credentials;
}

function waitForAuthorizationCode(authUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      void (async () => {
        try {
          if (!req.url) {
            res.writeHead(400);
            res.end("Bad request");
            return;
          }

          const requestUrl = new URL(req.url, `http://127.0.0.1:${OAUTH_PORT}`);
          if (requestUrl.pathname !== REDIRECT_PATH) {
            res.writeHead(404);
            res.end("Not found");
            return;
          }

          const error = requestUrl.searchParams.get("error");
          if (error) {
            res.writeHead(400, { "Content-Type": "text/plain" });
            res.end(`Authentication failed: ${error}`);
            reject(new Error(`Google OAuth error: ${error}`));
            server.close();
            return;
          }

          const code = requestUrl.searchParams.get("code");
          if (!code) {
            res.writeHead(400, { "Content-Type": "text/plain" });
            res.end("No authorization code received.");
            reject(new Error("No authorization code in callback URL."));
            server.close();
            return;
          }

          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(
            "<!DOCTYPE html><html><body><h1>Signed in</h1>" +
              "<p>You can close this tab and return to the terminal.</p></body></html>",
          );
          resolve(code);
          server.close();
        } catch (err) {
          reject(err);
          server.close();
        }
      })();
    });

    server.on("error", reject);

    server.listen(OAUTH_PORT, "127.0.0.1", () => {
      console.log("No valid OAuth token found. Opening browser for Google sign-in...");
      console.log(`Redirect URI: ${REDIRECT_URI}`);
      console.log(`If the browser does not open, visit:\n${authUrl}\n`);
      openBrowser(authUrl);
    });
  });
}

async function runInteractiveLogin(oauth2Client: OAuth2Client): Promise<OAuth2Client> {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    prompt: "consent",
  });

  const code = await waitForAuthorizationCode(authUrl);
  const { tokens } = await oauth2Client.getToken({ code, redirect_uri: REDIRECT_URI });
  oauth2Client.setCredentials(tokens);
  await saveToken(tokens);

  console.log(`Saved OAuth token to ${TOKEN_PATH}`);
  return oauth2Client;
}

async function ensureValidCredentials(oauth2Client: OAuth2Client): Promise<void> {
  const credentials = oauth2Client.credentials;
  if (!credentials.access_token && !credentials.refresh_token) {
    throw new Error("No access or refresh token available.");
  }

  const expiry = credentials.expiry_date ?? 0;
  const expiresSoon = expiry > 0 && expiry < Date.now() + 60_000;

  if (credentials.refresh_token && (!credentials.access_token || expiresSoon)) {
    const { credentials: refreshed } = await oauth2Client.refreshAccessToken();
    oauth2Client.setCredentials(refreshed);
    await saveToken(refreshed);
    return;
  }

  if (!credentials.access_token) {
    throw new Error("Access token missing and no refresh token to renew it.");
  }
}

/**
 * Returns an OAuth2 client authorized as the signed-in Google user.
 * Runs browser login on first use or when the stored token cannot be refreshed.
 */
export async function getSearchConsoleOAuthClient(): Promise<OAuth2Client> {
  const { clientId, clientSecret } = await loadOAuthClientConfig();
  const oauth2Client = new OAuth2Client(clientId, clientSecret, REDIRECT_URI);

  const stored = await loadStoredToken();
  if (stored) {
    oauth2Client.setCredentials(stored);
    try {
      await ensureValidCredentials(oauth2Client);
      return oauth2Client;
    } catch {
      console.warn("Stored OAuth token is invalid or expired. Signing in again...");
    }
  }

  return runInteractiveLogin(oauth2Client);
}

export { TOKEN_PATH };
