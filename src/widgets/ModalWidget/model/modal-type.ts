import type { LatLng } from "../../../shared/Map/model/selected-area-context-type";

type CornerName = "Northwest:" | "Northeast:" | "Southeast:" | "Southwest:";

export type CornerNamesTuple = [CornerName, CornerName, CornerName, CornerName];

export type ModalContentProps = {
  open: boolean;
  onClose: () => void;
  coords: LatLng[];
  cornerNames: CornerNamesTuple;
};
