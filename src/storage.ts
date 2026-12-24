// Browser storage can be missing or full (private windows, blocked cookies),
// and the app must keep working without it.
const PREFIX = 'codex.';

export function readSaved(key: string): string | null {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeSaved(key: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    // Nothing to do: the value simply isn't remembered.
  }
}

export function removeSaved(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // Nothing was stored, so there is nothing to remove.
  }
}
