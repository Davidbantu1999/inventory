import { Star } from "lucide-react";

export default function StarredSection({ items }) {
  if (!items || items.length === 0) {
    return (
      <section className="starred-section">
        <div className="section-heading">
          <Star size={20} className="section-icon starred-icon" />
          <h2>Starred Items</h2>
        </div>
        <p className="empty-msg">No starred items yet. Star items from the shop sections below.</p>
      </section>
    );
  }

  return (
    <section className="starred-section">
      <div className="section-heading">
        <Star size={20} className="section-icon starred-icon" />
        <h2>Starred Items</h2>
        <span className="item-count">{items.length} items</span>
      </div>

      {/* 2-row horizontal scroll grid */}
      <div className="starred-scroll-container">
        <div className="starred-grid">
          {items.map((item) => (
            <div key={item.id} className="starred-card">
              <div className="starred-card-name">{item.name}</div>
              <div className="starred-card-qty">{item.quantity}</div>
              <div className="starred-card-label">qty</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
