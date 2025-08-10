import React, { FC } from "react";
import { Modal, Button, ModalBody, ModalFooter } from "flowbite-react";
import type { ModalContentProps } from "../../../widgets/ModalWidget/model/modal-type";
import styles from "./ModalWrapper.module.css";

export const ModalContent: FC<ModalContentProps> = ({
  open,
  onClose,
  coords,
  cornerNames,
}) => {
  return (
    <Modal
      show={open}
      onClose={onClose}
      position="center"
      size="md"
      className={styles.map_modal}
    >
      <div className="p-5 border-b border-gray-200 dark:border-gray-600 bg-white rounded-t-lg">
        <h3 className="text-xl font-semibold text-gray-900">
          Coordinates of the selected area:
        </h3>
      </div>
      <ModalBody className="bg-white max-h-60 overflow-y-auto">
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          {coords.map(({ lat, lng }, i) => (
            <li key={i}>
              <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                <b>{cornerNames[i] || `Точка ${i + 1}`}</b>: {lat.toFixed(5)},{" "}
                {lng.toFixed(5)}
              </div>
            </li>
          ))}
        </ul>
      </ModalBody>
      <ModalFooter className="bg-white rounded-b-lg border-t border-gray-200">
        <Button onClick={onClose} color="blue" className="px-6 py-2">
          Ok
        </Button>
      </ModalFooter>
    </Modal>
  );
};
