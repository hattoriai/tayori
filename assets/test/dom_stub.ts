// The least of HTMLElement that the element's properties use: its
// attributes. Enough to construct a TayoriNews in Node, not to connect it.
class StubElement {
  private readonly attributes = new Map<string, string>();

  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, String(value));
  }
}

(globalThis as Record<string, unknown>).HTMLElement ??= StubElement;
