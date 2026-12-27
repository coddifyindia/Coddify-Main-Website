import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WorksGrid } from "./WorksGrid";
import { works } from "@/content/works";

describe("WorksGrid", () => {
  it("links every project to its story and its live site", () => {
    render(<WorksGrid />);

    expect(screen.getAllByRole("listitem")).toHaveLength(works.length);
    for (const work of works) {
      expect(screen.getByRole("heading", { name: work.name })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: `Read the ${work.name} story` })).toHaveAttribute(
        "href",
        `/works/${work.id}`,
      );
      const link = screen.getByRole("link", { name: new RegExp(`Visit ${work.name}`) });
      expect(link).toHaveAttribute("href", work.url);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
