import React from 'react';
import Modal from './Modal';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary'
}) => {
  const confirmBtnStyle = {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: variant === 'danger' ? '#ef4444' : '#3b82f6',
    color: 'white',
    fontWeight: '600',
    marginRight: '0.5rem'
  };

  const cancelBtnStyle = {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    cursor: 'pointer',
    backgroundColor: 'white',
    color: '#333'
  };

  const footerStyle = {
    marginTop: '1.5rem',
    display: 'flex',
    justifyContent: 'flex-end'
  };

  const messageStyle = {
    color: '#666',
    lineHeight: '1.5'
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p style={messageStyle}>{message}</p>
      <div style={footerStyle}>
        <button style={cancelBtnStyle} onClick={onClose}>
          {cancelLabel}
        </button>
        <button style={confirmBtnStyle} onClick={() => {
          onConfirm();
          onClose();
        }}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
