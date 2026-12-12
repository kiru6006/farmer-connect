let seq = 0;

/** Generate collision-resistant prefixed demo IDs. */
export function newId(prefix: string): string {
  seq = (seq + 1) % 1000;
  return `${prefix}-${Date.now().toString(36).toUpperCase()}${seq ? seq.toString(36).toUpperCase() : ''}`;
}
