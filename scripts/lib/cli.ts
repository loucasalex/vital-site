import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

export async function promptChoice<T extends string>(
  label: string,
  options: Array<{ value: T; label: string }>,
): Promise<T> {
  if (options.length === 0) {
    throw new Error("No options available to choose from.");
  }

  console.log(`\n${label}\n`);
  options.forEach((option, index) => {
    console.log(`  ${index + 1}. ${option.label}`);
  });

  const rl = readline.createInterface({ input, output });
  try {
    while (true) {
      const answer = await rl.question("\nEnter number (or q to quit): ");
      if (answer.trim().toLowerCase() === "q") {
        throw new Error("Cancelled.");
      }
      const n = Number.parseInt(answer, 10);
      if (n >= 1 && n <= options.length) {
        return options[n - 1].value;
      }
      console.log("Invalid choice. Try again.");
    }
  } finally {
    rl.close();
  }
}

export function parseArgs(argv: string[]): {
  list: boolean;
  idea?: string;
  slug?: string;
  fromSeo?: number;
  help: boolean;
} {
  const result = {
    list: false,
    idea: undefined as string | undefined,
    slug: undefined as string | undefined,
    fromSeo: undefined as number | undefined,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") result.help = true;
    if (arg === "--list") result.list = true;
    if (arg === "--idea") result.idea = argv[++i];
    if (arg === "--slug") result.slug = argv[++i];
    if (arg === "--from-seo") result.fromSeo = Number.parseInt(argv[++i], 10);
  }

  return result;
}
