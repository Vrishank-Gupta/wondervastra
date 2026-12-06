"use client";
export function PrintButton() {
  return <button type="button" className="btn btn-ink" onClick={() => window.print()}>Print this poster</button>;
}
