export function clearLine(): void {
  process.stdout.write("\r\x1B[K");
}

export function pressEnterToContinue(): void {
  prompt("Presiona Enter para continuar...");
}

export async function confirm(message: string): Promise<boolean> {
  const answer = await prompt(`${message} (s/n): `);
  return answer?.toLowerCase() === "s" || answer?.toLowerCase() === "si";
}
