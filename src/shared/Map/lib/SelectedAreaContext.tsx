import React, {
  createContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
  FC,
} from "react";
import L from "leaflet";
import type {
  SelectedAreaContextType,
  LatLng,
} from "../model/selected-area-context-type";

export const SelectedAreaContext = createContext<SelectedAreaContextType>({
  coords: null,
  setCoords: () => {},
  drawnItems: null,
  setDrawnItems: () => {},
  clearLayer: () => {},
});

export const SelectedAreaProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [coords, setCoords] = useState<LatLng[] | null>(null);
  const [drawnItems, setDrawnItems] = useState<L.FeatureGroup | null>(null);

  const clearLayer = useCallback((): void => {
    if (drawnItems) {
      drawnItems.clearLayers();
    }
    setCoords(null);
  }, [drawnItems, setCoords]);

  const contextValue = useMemo<SelectedAreaContextType>(
    () => ({
      coords,
      setCoords,
      drawnItems,
      setDrawnItems,
      clearLayer,
    }),
    [coords, setCoords, drawnItems, setDrawnItems, clearLayer]
  );

  return (
    <SelectedAreaContext.Provider value={contextValue}>
      {children}
    </SelectedAreaContext.Provider>
  );
};
