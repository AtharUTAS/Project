import { screen, render } from "@testing-library/react";
import Profile from "./Profile";

describe("Testing Profile", () => {
  // Test case 1
  it("should render the logo image", () => {
    render(<Profile />);
    const element = screen.getByAltText("Logoimage");
    expect(element).toBeInTheDocument(); 
  });
});
