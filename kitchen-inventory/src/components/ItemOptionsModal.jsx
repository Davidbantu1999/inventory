import { useState } from "react";
import { X, Pencil, Trash2, AlertTriangle } from "lucide-react";

export default function ItemOptionsModal({ item, onEditName, onDelete, onClose }) {
  const [view, setView] = useState("options"); // "options" | "editName" | "confirmDelete"
  const [newName, setNewName] = useState(item.name);

  function handleEditSave() {
    if (newName.trim() && newName.trim() !== item.name) {
      onEditName(newName.trim());
    } else {
      onClose();
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        {view === "options" && (
          <>
            <div className="modal-header">
              <h3>{item.name}</h3>
              <button className="icon-btn" onClick={onClose}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body options-body">
              <button
                className="option-btn edit-btn"
                onClick={() => setView("editName")}
              >
                <Pencil size={18} />
                <span>Edit Name</span>
              </button>
              <button
                className="option-btn delete-option-btn"
                onClick={() => setView("confirmDelete")}
              >
                <Trash2 size={18} />
                <span>Delete Item</span>
              </button>
            </div>
          </>
        )}

        {view === "editName" && (
          <>
            <div className="modal-header">
              <h3>Edit Item Name</h3>
              <button className="icon-btn" onClick={onClose}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <input
                className="name-input"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEditSave()}
                autoFocus
              />
            </div>
            <div className="modal-footer">
              <button className="btn btn-cancel" onClick={() => setView("options")}>
                Back
              </button>
              <button className="btn btn-save" onClick={handleEditSave}>
                Save
              </button>
            </div>
          </>
        )}

        {view === "confirmDelete" && (
          <>
            <div className="modal-header">
              <h3 className="danger-title">
                <AlertTriangle size={20} /> Delete Item
              </h3>
              <button className="icon-btn" onClick={onClose}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body confirm-body">
              <p>
                Are you sure you want to delete <strong>{item.name}</strong>? This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-cancel" onClick={() => setView("options")}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={onDelete}>
                Yes, Delete
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
