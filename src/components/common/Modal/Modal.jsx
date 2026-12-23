import React, { useEffect, useRef, useState } from "react";

// Shared lock supports nested dialogs: closing a child must not unlock its parent.
let activeModalLocks = 0;
let originalBodyOverflow = "";
function acquireBodyScrollLock() {
  if (activeModalLocks === 0) {
    originalBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  activeModalLocks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    activeModalLocks = Math.max(0, activeModalLocks - 1);
    if (activeModalLocks === 0) {
      document.body.style.overflow = originalBodyOverflow;
      originalBodyOverflow = "";
    }
  };
}

export default function Modal({
  open, onClose, title, children, footer, size = "md",
  showClose = true,
  confirmBeforeClose = true,
}) {
  const closeRef = useRef(onClose);
  const dirtyRef = useRef(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  closeRef.current = onClose;
  const requestClose = () => {
    if (confirmBeforeClose && dirtyRef.current) { setConfirmOpen(true); return; }
    dirtyRef.current = false;
    setConfirmOpen(false);
    closeRef.current?.();
  };
  const discardAndClose = () => {
    dirtyRef.current = false;
    setConfirmOpen(false);
    closeRef.current?.();
  };
  useEffect(() => {
    if (!open) {
      dirtyRef.current = false;
      setConfirmOpen(false);
      return undefined;
    }
    const releaseScroll = acquireBodyScrollLock();
    const key = (event) => {
      // Escape is intentionally not a dismissal mechanism. All dialogs close
      // only through their explicit close controls.
      if (event.key === "Escape") event.stopPropagation();
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      releaseScroll();
    };
  }, [open]);
  if (!open) return null;
  return (
    <div className="admin-modal-backdrop" onMouseDown={() => { /* backdrop intentionally never dismisses */ }}
      onChangeCapture={(event) => {
        if (event.target?.matches?.("input, textarea, select")) dirtyRef.current = true;
      }}
      onClickCapture={(event) => {
        const closeControl = event.target?.closest?.("[data-modal-close]");
        if (closeControl) {
          event.preventDefault();
          event.stopPropagation();
          requestClose();
        }
      }}>
      <section className={`admin-modal admin-modal--${size}`} role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
        <header className="admin-modal__header">
          <h2 id="admin-modal-title" className="h5 mb-0">{title}</h2>
          {showClose && <button className="admin-modal__close" type="button" aria-label="Close dialog" title="Close" onClick={requestClose}>×</button>}
        </header>
        <div className="admin-modal__body">{children}</div>
        {footer && <footer className="admin-modal__footer">{footer}</footer>}
      </section>
      {confirmOpen && <div className="admin-modal-confirm-backdrop" role="presentation">
        <section className="admin-modal admin-modal--sm admin-modal-confirm" role="alertdialog" aria-modal="true" aria-labelledby="admin-modal-confirm-title">
          <header className="admin-modal__header"><h2 id="admin-modal-confirm-title" className="h5 mb-0">Discard changes?</h2></header>
          <div className="admin-modal__body"><p className="mb-0">You have unsaved changes. Do you want to close this form and discard them?</p></div>
          <footer className="admin-modal__footer"><button type="button" className="btn btn-outline-secondary" onClick={() => setConfirmOpen(false)}>Keep Editing</button><button type="button" className="btn btn-danger" onClick={discardAndClose}>Discard & Close</button></footer>
        </section>
      </div>}
    </div>
  );
}
