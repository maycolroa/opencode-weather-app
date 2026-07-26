const noColor =
  process.env["NO_COLOR"] !== undefined || !process.stdout.isTTY;

const reset = noColor ? "" : "\x1B[0m";
const bold = noColor ? "" : "\x1B[1m";
const dim = noColor ? "" : "\x1B[2m";
const red = noColor ? "" : "\x1B[31m";
const green = noColor ? "" : "\x1B[32m";
const yellow = noColor ? "" : "\x1B[33m";
const cyan = noColor ? "" : "\x1B[36m";

export function c(text: string, ...codes: string[]): string {
  if (noColor) return text;
  return codes.join("") + text + reset;
}

export { reset, bold, dim, red, green, yellow, cyan };
