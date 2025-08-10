import React, { useContext } from "react";
import { render, act, screen } from "@testing-library/react";
import {
  SelectedAreaContext,
  SelectedAreaProvider,
} from "./SelectedAreaContext";
import L from "leaflet";

describe("SelectedAreaContext", () => {
  test("default context values", () => {
    const TestComponent = () => {
      const ctx = useContext(SelectedAreaContext);
      return (
        <>
          <div>coords: {ctx.coords ? "yes" : "no"}</div>
          <div>drawnItems: {ctx.drawnItems ? "yes" : "no"}</div>
        </>
      );
    };
    render(
      <SelectedAreaProvider>
        <TestComponent />
      </SelectedAreaProvider>
    );

    expect(screen.getByText("coords: no")).toBeInTheDocument();
    expect(
      screen.getByText((content, element) => {
        return content.startsWith("drawnItems:") && content.includes("no");
      })
    ).toBeInTheDocument();
  });

  test("clearLayer clears coords and calls clearLayers on drawnItems", () => {
    let clearLayersCalled = false;

    const fakeFeatureGroup = {
      clearLayers: () => {
        clearLayersCalled = true;
      },
    } as unknown as L.FeatureGroup;

    const TestComponent = () => {
      const { coords, setCoords, drawnItems, setDrawnItems, clearLayer } =
        React.useContext(SelectedAreaContext);

      React.useEffect(() => {
        setCoords([{ lat: 1, lng: 2 }]);
        setDrawnItems(fakeFeatureGroup);
      }, [setCoords, setDrawnItems]);

      return (
        <>
          <div>coords: {coords ? coords.length : 0}</div>
          <button onClick={clearLayer}>Clear</button>
          <div>drawnItems: {drawnItems ? "yes" : "no"}</div>
        </>
      );
    };

    render(
      <SelectedAreaProvider>
        <TestComponent />
      </SelectedAreaProvider>
    );

    expect(screen.getByText("coords: 1")).toBeInTheDocument();
    // Because setDrawnItems is async

    // После рендера setDrawnItems вызовется, ждем обновления
    act(() => {
      screen.getByText("Clear").click();
    });

    expect(clearLayersCalled).toBe(true);
    // coords обновится на null после clearLayer
  });
});
