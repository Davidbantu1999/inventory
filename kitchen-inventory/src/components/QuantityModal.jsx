import { useState } from "react";
import { X, Plus, Minus } from "lucide-react";

export default function QuantityModal({ item, onSave, onClose }) {
  const [value, setValue] = useState(item.quantity);
  const [inputStr, setInputStr] = useState("");

  function handleMinus() {
    setValue((v) => Math.max(0, v - 1));
    setInputStr("");
  }

  function handlePlus() {
    setValue((v) => v + 1);
    setInputStr("");
  }

  function handleInputChange(e) {
    const raw = e.target.value;
    setInputStr(raw);
    const num = parseInt(raw, 10);
    if (!isNaN(num) && num >= 0) {
      setValue(num);
    }
  }

  function handleSave() {
    onSave(value);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Update Quantity</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-item-name">{item.name}</p>

          <div className="qty-controls">
            <button
              className="qty-btn minus-btn"
              onClick={handleMinus}
              aria-label="Decrease"
            >
              <Minus size={22} />
            </button>

            <div className="qty-display-wrap">
              <span className="qty-display">{value}</span>
            </div>

            <button
              className="qty-btn plus-btn"
              onClick={handlePlus}
              aria-label="Increase"
            >
              <Plus size={22} />
            </button>
          </div>

          <div className="qty-input-wrap">
            <label className="qty-input-label">Or enter value directly (optional)</label>
            <input
              type="number"
              className="qty-input"
              value={inputStr}
              onChange={handleInputChange}
              placeholder={String(value)}
              min="0"
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-save" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
