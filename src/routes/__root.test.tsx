import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";

import { Route } from "./__root";

const ErrorComponent = Route.options.errorComponent;

function renderError(error: unknown): string {
  if (!ErrorComponent) {
    throw new Error("The root route must provide its error boundary");
  }
  return renderToStaticMarkup(<ErrorComponent error={error} reset={() => {}} />);
}

describe("root error boundary", () => {
  it("preserves an Error message as escaped text", () => {
    expect(renderError(new Error("Rejected <input>"))).toContain("Rejected &lt;input&gt;");
  });

  it("renders a safe fallback for a non-Error rejection", () => {
    expect(renderError({ message: { private: "payload" } })).toContain(
      "An unexpected error occurred.",
    );
  });

  it("handles an absent rejection value", () => {
    expect(renderError(undefined)).toContain("An unexpected error occurred.");
  });
});
