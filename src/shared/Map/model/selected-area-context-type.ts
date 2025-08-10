import L from "leaflet";
import { DEFAULT_POSITION_MAP } from "./default-position-map";
export type LatLng = { lat: number; lng: number };

export type SelectedAreaContextType = {
  coords: LatLng[] | null;
  setCoords: React.Dispatch<React.SetStateAction<LatLng[] | null>>;
  drawnItems: L.FeatureGroup | null;
  setDrawnItems: React.Dispatch<React.SetStateAction<L.FeatureGroup | null>>;
  clearLayer: () => void;
};
