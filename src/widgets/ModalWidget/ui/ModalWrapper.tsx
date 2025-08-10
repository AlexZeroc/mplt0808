import React, {
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  FC,
} from "react";
import ReactDOM from "react-dom";
import { SelectedAreaContext } from "../../../shared/Map/lib/SelectedAreaContext";
import { SelectedAreaContextType } from "../../../shared/Map/model/selected-area-context-type";
import ModalContent from "../../../shared/Modal/ui";
import type { CornerNamesTuple } from "../model/modal-type";

export const ModalWrapper: FC = () => {
  const { coords, clearLayer } =
    useContext<SelectedAreaContextType>(SelectedAreaContext);
  const [open, setOpen] = useState<boolean>(!!coords);

  const cornerNames: CornerNamesTuple = useMemo<CornerNamesTuple>(
    () => ["Northwest:", "Northeast:", "Southeast:", "Southwest:"],
    []
  );

  const handleOk = useCallback(() => {
    clearLayer();
    setOpen(false);
  }, [clearLayer]);

  useEffect(() => {
    setOpen(!!coords);
  }, [coords]);

  if (!coords) return null;

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <ModalContent
      open={open}
      onClose={handleOk}
      coords={coords}
      cornerNames={cornerNames}
    />,
    modalRoot
  );
};
