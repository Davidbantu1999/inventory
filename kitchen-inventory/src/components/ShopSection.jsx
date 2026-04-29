import { useState } from "react";
import { Star, ShoppingCart, ChevronRight, Plus } from "lucide-react";
import QuantityModal from "./QuantityModal";
import ItemOptionsModal from "./ItemOptionsModal";

const SHOPS = [
  { id: "shop1", label: "Shop 1" },
  { id: "shop2", label: "Shop 2" },
  { id: "shop3", label: "Shop 3" },
  { id: "shop4", label: "Shop 4" },
  { id: "shop5", label: "Shop 5" },
];

export default function ShopSection({
  items,
  purchaseList,
  onToggleStar,
  onUpdateQuantity,
  onEditName,
  onDeleteItem,
  onAddToPurchase,
  onAddNewItem,
}) {
  const [activeShop, setActiveShop] = useState("shop1");
  const [quantityModal, setQuantityModal] = useState(null);
  const [optionsModal, setOptionsModal] = useState(null);
  const [addingItem, setAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState("");

  const shopItems = items.filter((i) => i.shop === activeShop);

  function handleSaveQuantity(value) {
    onUpdateQuantity(quantityModal.id, value);
    setQuantityModal(null);
  }

  function handleEditName(newName) {
    onEditName(optionsModal.id, newName);
    setOptionsModal(null);
  }

  function handleDelete() {
    onDeleteItem(optionsModal.id);
    setOptionsModal(null);
  }

  function handleAddItem() {
    const trimmed = newItemName.trim();
    if (!trimmed) return;
    onAddNewItem(trimmed, activeShop);
    setNewItemName("");
    setAddingItem(false);
  }

  return (
    <section className="shop-section">
      {/* Shop Tabs */}
      <div className="shop-tabs-wrap">
        <div className="shop-tabs">
          {SHOPS.map((shop) => (
            <button
              key={shop.id}
              className={`shop-tab ${activeShop === shop.id ? "active" : ""}`}
              onClick={() => setActiveShop(shop.id)}
            >
              {shop.label}
              <span className="tab-count">
                {items.filter((i) => i.shop === shop.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Item List */}
      <div className="item-list">
        {shopItems.length === 0 ? (
          <p className="empty-msg">No items in this shop yet.</p>
        ) : (
          shopItems.map((item) => {
            const inPurchase = purchaseList.some((p) => p.itemId === item.id);
            return (
              <div key={item.id} className="item-row">
                {/* Star */}
                <button
                  className={`item-star-btn ${item.starred ? "starred" : ""}`}
                  onClick={() => onToggleStar(item.id, item.starred)}
                  aria-label={item.starred ? "Unstar" : "Star"}
                >
                  <Star size={18} fill={item.starred ? "currentColor" : "none"} />
                </button>

                {/* Name - tap to open options */}
                <button
                  className="item-name-btn"
                  onClick={() => setOptionsModal(item)}
                >
                  <span className="item-name">{item.name}</span>
                  <ChevronRight size={14} className="item-chevron" />
                </button>

                {/* Quantity - tap to edit */}
                <button
                  className="item-qty-btn"
                  onClick={() => setQuantityModal(item)}
                  aria-label={`Edit quantity for ${item.name}`}
                >
                  <span className="item-qty-label">Qty</span>
                  <span className="item-qty-value">{item.quantity}</span>
                </button>

                {/* Add to Purchase */}
                <button
                  className={`item-purchase-btn ${inPurchase ? "in-list" : ""}`}
                  onClick={() => onAddToPurchase(item)}
                  aria-label="Add to purchase list"
                  title={inPurchase ? "In purchase list" : "Add to purchase list"}
                >
                  <ShoppingCart size={17} />
                </button>
              </div>
            );
          })
        )}

        {/* Add Item Row */}
        {addingItem ? (
          <div className="add-item-row">
            <input
              className="add-item-input"
              type="text"
              placeholder="Item name..."
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddItem();
                if (e.key === "Escape") {
                  setAddingItem(false);
                  setNewItemName("");
                }
              }}
              autoFocus
            />
            <button className="btn btn-save add-item-save" onClick={handleAddItem}>
              Add
            </button>
            <button
              className="btn btn-cancel"
              onClick={() => {
                setAddingItem(false);
                setNewItemName("");
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            className="add-item-trigger"
            onClick={() => setAddingItem(true)}
          >
            <Plus size={16} />
            <span>Add Item to {SHOPS.find((s) => s.id === activeShop)?.label}</span>
          </button>
        )}
      </div>

      {/* Modals */}
      {quantityModal && (
        <QuantityModal
          item={quantityModal}
          onSave={handleSaveQuantity}
          onClose={() => setQuantityModal(null)}
        />
      )}

      {optionsModal && (
        <ItemOptionsModal
          item={optionsModal}
          onEditName={handleEditName}
          onDelete={handleDelete}
          onClose={() => setOptionsModal(null)}
        />
      )}
    </section>
  );
}
