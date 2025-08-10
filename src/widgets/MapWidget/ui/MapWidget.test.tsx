import React from "react";
import { render, screen } from "@testing-library/react";
import { MapWidget } from "./MapWidget";

jest.mock("../../../shared/Map/ui/Map", () => () => <div>Mocked Map</div>);
jest.mock("../../ModalWidget/ui", () => () => <div>Mocked ModalWrapper</div>);

describe("MapWidget", () => {
  test("renders Map and ModalWrapper inside SelectedAreaProvider", () => {
    render(<MapWidget />);
    expect(screen.getByText("Mocked Map")).toBeInTheDocument();
    expect(screen.getByText("Mocked ModalWrapper")).toBeInTheDocument();
  });
});
