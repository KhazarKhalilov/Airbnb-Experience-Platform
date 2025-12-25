import type { ReactNode, MouseEvent } from "react";

type ModalProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({
  isOpen,
  title,
  onClose,
  children,
}: ModalProps) {
  if (!isOpen) return null;

  const stop = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modalCard" onClick={stop}>
        <div className="row">
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button
            type="button"
            className="btn btn--small"
            onClick={onClose}
          >
            X
          </button>
        </div>

        <div style={{ marginTop: 12 }}>{children}</div>
      </div>
    </div>
  );
}
