import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WorkStory } from "./WorkStory";
import { works } from "@/content/works";

describe("WorkStory", () => {
  it.each(works)("tells the $name story", (work) => {
    render(<WorkStory work={work} />);

    expect(screen.getByRole("heading", { level: 1, name: work.name })).toBeInTheDocument();
    expect(screen.getByText(work.challenge)).toBeInTheDocument();
    for (const item of work.built) expect(screen.getByText(item.title)).toBeInTheDocument();
  });

  it("shows a client quote only when there is one", () => {
    const { container, rerender } = render(<WorkStory work={{ ...works[0], quote: undefined }} />);
    expect(container.querySelector("blockquote")).toBeNull();

    const quote = { text: "Sample words", name: "Test Person", role: "Owner" };
    rerender(<WorkStory work={{ ...works[0], quote }} />);
    expect(container.querySelector("blockquote")).toHaveTextContent("Sample words");
  });
});
