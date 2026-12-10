import { render, screen, within } from "@testing-library/react";
import type { JSX } from "react";
import SamplePost from "../../test/fixtures/writing/posts/choosing-a-pan.mdx";
import { writingMdxComponents } from "./mdx-components";

function RenderPost(): JSX.Element {
  return <SamplePost components={writingMdxComponents} />;
}

test("nested markdown lists remain nested in rendered mdx", () => {
  render(<RenderPost />);

  const parentItem = screen.getByText("Which brand?").closest("li");

  expect(parentItem).not.toBeNull();

  const nestedList = within(parentItem as HTMLLIElement).getByRole("list");
  expect(nestedList).toBeInTheDocument();
  expect(within(nestedList).getByText("Budget")).toBeInTheDocument();
  expect(within(nestedList).getByText("Premium")).toBeInTheDocument();
});
