import { ShoppingCart, Trash2, CheckSquare, Square, Send } from "lucide-react";
import { useState } from "react";

export default function PurchaseList({ purchaseList, items, onRemoveFromPurchase, onClearPurchase, onCheckoutPurchase }) {
  const [checked, setChecked] = useState({});

  function toggleCheck(id) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const enriched = purchaseList.map((p) => {
    const item = items.find((i) => i.id === p.itemId);
    return { ...p, name: item?.name || p.name || "Unknown Item", currentQty: item?.quantity ?? "—" };
  });

  return (
    <main className="page-content">
      <div className="page-header-row">
        <div className="page-title-wrap">
          <ShoppingCart size={22} className="page-icon" />
          <h1 className="page-title">Purchase List</h1>
        </div>
        {enriched.length > 0 && (
          <div className="page-actions">
            <button className="btn btn-danger btn-sm" onClick={onClearPurchase}>
              Clear All
            </button>
            <button className="btn btn-save btn-sm" onClick={() => onCheckoutPurchase(checked)}>
              <Send size={15} /> Checkout
            </button>
          </div>
        )}
      </div>

      {enriched.length === 0 ? (
        <div className="empty-page">
          <ShoppingCart size={60} className="empty-icon" />
          <p>Your purchase list is empty.</p>
          <p className="empty-sub">Add items from the shop sections on the Home page.</p>
        </div>
      ) : (
        <div className="purchase-list">
          {enriched.map((entry) => {
            const isChecked = !!checked[entry.itemId];
            return (
              <div key={entry.itemId} className={`purchase-row ${isChecked ? "checked" : ""}`}>
                <button className="check-btn" onClick={() => toggleCheck(entry.itemId)}>
                  {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
                </button>

                <div className="purchase-info">
                  <span className="purchase-name">{entry.name}</span>
                  <span className="purchase-qty-label">
                    Current stock: <strong>{entry.currentQty}</strong>
                  </span>
                </div>

                <button
                  className="icon-btn remove-btn"
                  onClick={() => onRemoveFromPurchase(entry.itemId)}
                  aria-label="Remove"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
