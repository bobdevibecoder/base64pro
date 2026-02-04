export function convertForward(input: string): string {
  if (!input.trim()) throw new Error('Input is empty');
  try {
    return btoa(input);
  } catch (e) {
    throw new Error('Invalid text for Base64 encoding');
  }
}

export function convertBackward(input: string): string {
  if (!input.trim()) throw new Error('Input is empty');
  try {
    return atob(input.trim());
  } catch (e) {
    throw new Error('Invalid Base64 string');
  }
}

export function detectFormat(input: string): 'forward' | 'backward' | 'unknown' {
  if (!input.trim()) return 'unknown';
  const trimmed = input.trim();
  const base64Pattern = /^[A-Za-z0-9+/]*={0,2}$/;
  if (base64Pattern.test(trimmed) && trimmed.length > 0) {
    try {
      atob(trimmed);
      return 'backward';
    } catch {
      return 'unknown';
    }
  }
  return 'forward';
}