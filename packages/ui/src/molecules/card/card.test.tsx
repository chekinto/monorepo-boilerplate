import { render, screen } from "@testing-library/react";
import { Card } from ".";

describe("Card", () => {
  it("should render the Card component along with its children", () => {
    render(<Card>dummy test</Card>);
    expect(screen.getByText(/dummy test/)).toBeInTheDocument();
  });
});
