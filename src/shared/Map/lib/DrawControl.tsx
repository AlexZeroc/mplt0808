import { useEffect, useContext, FC } from "react";
import { useMap } from "react-leaflet";
import L, { Map } from "leaflet";
import "leaflet-draw";
import { SelectedAreaContext } from "./SelectedAreaContext";
import type { SelectedAreaContextType } from "../model/selected-area-context-type";
import { STYLE_COORDS_BTN } from "../model/style-coords-button";

export const DrawControl: FC = () => {
  const map: Map = useMap();
  const { setCoords, setDrawnItems } =
    useContext<SelectedAreaContextType>(SelectedAreaContext);

  useEffect(() => {
    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);
    setDrawnItems(drawnItems);

    L.drawLocal.draw.handlers.rectangle.tooltip.start = "";
    (L.drawLocal.draw.handlers.rectangle.tooltip as any).cont = "";
    (L.drawLocal.draw.handlers.rectangle.tooltip as any).end = "";
    (L.drawLocal.draw.handlers.rectangle.tooltip as any).subtext = "";
    L.drawLocal.draw.toolbar.buttons.rectangle = "";
    if (
      L.drawLocal.draw.toolbar.actions &&
      (L.drawLocal.draw.toolbar.actions as any).cancel
    ) {
      (L.drawLocal.draw.toolbar.actions as any).cancel.text = "";
    }

    const drawControl = new L.Control.Draw({
      draw: {
        rectangle: {},
        polygon: false,
        circle: false,
        marker: false,
        polyline: false,
        circlemarker: false,
      },
      edit: {
        featureGroup: drawnItems,
        edit: false,
        remove: false,
      },
    });

    map.addControl(drawControl);

    const onDrawCreated = (e: L.DrawEvents.Created) => {
      const layer = e.layer;
      drawnItems.clearLayers();
      drawnItems.addLayer(layer);

      if (layer instanceof L.Rectangle) {
        const latlngs = (layer.getLatLngs() as L.LatLng[][])[0];
        const coords = latlngs.map((p) => ({ lat: p.lat, lng: p.lng }));
        console.log("Coords set:", coords);
        setCoords(coords);
      }
    };

    map.on(L.Draw.Event.CREATED, onDrawCreated as L.LeafletEventHandlerFn);

    const style = document.createElement("style");
    style.innerHTML = STYLE_COORDS_BTN;
    document.head.appendChild(style);

    return () => {
      map.off(L.Draw.Event.CREATED, onDrawCreated as L.LeafletEventHandlerFn);
      map.removeControl(drawControl);
      map.removeLayer(drawnItems);
      setDrawnItems(null);
      document.head.removeChild(style);
    };
  }, [map, setCoords, setDrawnItems]);

  return null;
};
