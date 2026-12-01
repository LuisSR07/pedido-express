/**
 * Maps a key (customer type, payment method, invoice format...) to its implementation.
 *
 * It replaces the `switch` statements of the original OrderService: supporting a new
 * case means registering a new entry, not editing existing code (Open/Closed Principle).
 */
export class Registry<T> {
  private readonly entries: ReadonlyMap<string, T>

  constructor(
    private readonly label: string,
    entries: Record<string, T>,
  ) {
    this.entries = new Map(Object.entries(entries))
  }

  get(key: string): T {
    const entry = this.entries.get(key)
    if (entry === undefined) {
      throw new Error(`${this.label} no soportado: ${key}`)
    }
    return entry
  }
}
