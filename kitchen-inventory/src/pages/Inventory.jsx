import { Package, Star } from "lucide-react";

const SHOP_LABELS = {
  shop1: "Shop 1 – Vegetables",
  shop2: "Shop 2 – Dairy & Eggs",
  shop3: "Shop 3 – Meat & Fish",
  shop4: "Shop 4 – Grains & Spices",
  shop5: "Shop 5 – Pantry & Condiments",
};

export default function Inventory({ items }) {
  const shops = ["shop1", "shop2", "shop3", "shop4", "shop5"];

  return (
    <main className="page-content">
      <div className="page-header-row">
        <div className="page-title-wrap">
          <Package size={22} className="page-icon" />
          <h1 className="page-title">Full Inventory</h1>
        </div>
      </div>

      <div className="inventory-stats">
        <div className="stat-card">
          <span className="stat-value">{items.length}</span>
          <span className="stat-label">Total Items</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{items.filter((i) => i.starred).length}</span>
          <span className="stat-label">Starred</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{items.reduce((s, i) => s + i.quantity, 0)}</span>
          <span className="stat-label">Total Units</span>
        </div>
      </div>

      {shops.map((shopId) => {
        const shopItems = items.filter((i) => i.shop === shopId);
        if (shopItems.length === 0) return null;
        return (
          <div key={shopId} className="inventory-group">
            <h3 className="inventory-group-title">{SHOP_LABELS[shopId]}</h3>
            <div className="inventory-table">
              <div className="inv-table-header">
                <span>Item Name</span>
                <span>Quantity</span>
                <span>Starred</span>
              </div>
              {shopItems.map((item) => (
                <div key={item.id} className="inv-table-row">
                  <span className="inv-item-name">{item.name}</span>
                  <span className="inv-item-qty">{item.quantity}</span>
                  <span className="inv-item-star">
                    {item.starred && <Star size={15} fill="currentColor" className="star-gold" />}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </main>
  );
}
