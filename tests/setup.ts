import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

/* jsdom has no layout engine, so the browser APIs the animations rely on are stubbed.
   Media queries report "no match" unless a test calls setMedia(). */

let matching: string[] = [];

export function setMedia(...queries: string[]) {
  matching = queries;
}

export class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  targets = new Set<Element>();
  constructor(public callback: IntersectionObserverCallback, public options?: IntersectionObserverInit) {
    FakeIntersectionObserver.instances.push(this);
  }
  observe(el: Element) { this.targets.add(el); }
  unobserve(el: Element) { this.targets.delete(el); }
  disconnect() { this.targets.clear(); }
  takeRecords() { return []; }
}

/* Tell every observer watching this element that it has scrolled into view */
export function scrollIntoView(el: Element) {
  for (const io of [...FakeIntersectionObserver.instances]) {
    if (!io.targets.has(el)) continue;
    const entry = { target: el, isIntersecting: true, intersectionRatio: 1 } as unknown as IntersectionObserverEntry;
    io.callback([entry], io as unknown as IntersectionObserver);
  }
}

class FakeResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  matching = [];
  FakeIntersectionObserver.instances = [];
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  window.matchMedia = ((query: string) => ({
    matches: matching.some((m) => query.includes(m)),
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
  window.scrollTo = (() => {}) as typeof window.scrollTo;
});

afterEach(cleanup);
