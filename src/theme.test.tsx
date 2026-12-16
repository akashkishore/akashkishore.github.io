import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider, useTheme } from "./theme";

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {theme}
    </button>
  );
}

function mockSystemTheme(theme: "light" | "dark") {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: theme === "dark" && query === "(prefers-color-scheme: dark)",
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
  document.documentElement.classList.remove("dark");
});

test("follows the system's dark setting on a first visit", () => {
  mockSystemTheme("dark");
  render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  );

  expect(screen.getByRole("button")).toHaveTextContent("dark");
  expect(document.documentElement).toHaveClass("dark");
});

test("a theme picked with the toggle is saved and beats the system setting", async () => {
  mockSystemTheme("dark");
  window.localStorage.setItem("theme", "light");
  render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  );
  expect(screen.getByRole("button")).toHaveTextContent("light");

  await userEvent.click(screen.getByRole("button"));

  expect(screen.getByRole("button")).toHaveTextContent("dark");
  expect(window.localStorage.getItem("theme")).toBe("dark");
});

test("blocked storage doesn't stop the site from loading or the toggle from working", async () => {
  mockSystemTheme("light");
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("SecurityError");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("SecurityError");
  });
  render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  );
  expect(screen.getByRole("button")).toHaveTextContent("light");

  await userEvent.click(screen.getByRole("button"));

  expect(screen.getByRole("button")).toHaveTextContent("dark");
  expect(document.documentElement).toHaveClass("dark");
});
