import React from "react";
import { render, screen } from "@testing-library/react";
import { Home } from "./Home";

jest.mock("../../widgets/MapWidget/ui", () => () => (
  <div>Mocked MapWidget</div>
));

describe("Home", () => {
  test("renders MapWidget", () => {
    render(<Home />);
    expect(screen.getByText("Mocked MapWidget")).toBeInTheDocument();
  });
});
