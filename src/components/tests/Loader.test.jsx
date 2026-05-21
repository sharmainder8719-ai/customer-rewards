import { render, screen } from "@testing-library/react";
import Loader from "../Loader";

describe("Loader Component", () => {
  test("renders loader properly", () => {
    render(<Loader />);

    // update text according to your Loader component
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});