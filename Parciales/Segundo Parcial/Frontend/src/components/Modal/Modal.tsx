import React, { useRef, useEffect } from "react";
import { Modal as BootstrapModal } from "bootstrap";

type Props = {
  title: string;
  body: React.ReactNode;
  footer: React.ReactNode;
  id: string;
  show: boolean;
  onClose: () => void;
};

const Modal: React.FC<Props> = ({ title, body, footer, id, show, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const modalInstanceRef = useRef<BootstrapModal | null>(null);

  useEffect(() => {
    if (modalRef.current) {
      modalInstanceRef.current = new BootstrapModal(modalRef.current);
    }
  }, []);

  useEffect(() => {
    if (modalInstanceRef.current) {
      show ? modalInstanceRef.current.show() : modalInstanceRef.current.hide();
    }
  }, [show]);

  return (
    <div
      className="modal fade"
      id={id}
      tabIndex={-1}
      aria-hidden="true"
      ref={modalRef}
      onClick={(e) => {
        if (e.target === modalRef.current) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">{body}</div>
          <div className="modal-footer">{footer}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
