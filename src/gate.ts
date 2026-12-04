const MAX_ENTRY_CHARACTERS = 200;

export function assertValidEntry(text: string): void {
  const characterCount = [...text].length;

  if (characterCount === 0 || text.trim().length === 0) {
    throw new Error("entry.txt must not be empty or whitespace-only");
  }

  if (characterCount > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt is ${characterCount} characters; the gate allows ${MAX_ENTRY_CHARACTERS}`);
  }

  if (/[\r\n]/.test(text)) {
    throw new Error("the prediction must stay on one line");
  }
}
