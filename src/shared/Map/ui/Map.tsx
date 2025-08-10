import React, { FC } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import DrawControl from "../lib";
import { DEFAULT_POSITION_MAP } from "../model/default-position-map";

const Map: FC = () => {
  return (
    <MapContainer
      center={DEFAULT_POSITION_MAP}
      zoom={13}
      style={{ height: "100vh", width: "100vw" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <DrawControl />
    </MapContainer>
  );
};

export default Map;
