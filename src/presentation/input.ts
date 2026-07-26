export function pressEnterToContinue(): void {
  prompt("Presiona Enter para continuar...");
}

export async function confirm(message: string): Promise<boolean> {
  const answer = await prompt(`${message} (s/n): `);
  return answer?.toLowerCase() === "s" || answer?.toLowerCase() === "si";
}

export async function selectFromList<T>(
  items: T[],
  labelFn: (item: T) => string,
  promptText: string
): Promise<T | null> {
  if (items.length === 0) return null;

  if (items.length === 1) return items[0]!;

  console.log(promptText);
  items.forEach((item, idx) => {
    console.log(`  ${idx + 1}. ${labelFn(item)}`);
  });

  const input = await prompt("Selecciona el numero: ");
  const index = input ? parseInt(input, 10) - 1 : -1;

  if (isNaN(index) || index < 0 || index >= items.length) {
    console.log("Seleccion no valida.");
    return null;
  }

  return items[index] ?? null;
}
