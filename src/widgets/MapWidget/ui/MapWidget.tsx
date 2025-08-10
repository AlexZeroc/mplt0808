import { FC } from "react";
import Map from "../../../shared/Map/ui/Map";
import { SelectedAreaProvider } from "../../../shared/Map/lib/SelectedAreaContext";
import ModalWrapper from "../../ModalWidget/ui";

export const MapWidget: FC = () => {
  return (
    <SelectedAreaProvider>
      <Map />
      <ModalWrapper />
    </SelectedAreaProvider>
  );
};
