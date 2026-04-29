import { ClipboardList, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function PurchaseHistory({ history }) {
  const [expanded, setExpanded] = useState(null);

  function toggle(id) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  const sorted = [...history].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <main className="page-content">
      <div className="page-header-row">
        <div className="page-title-wrap">
          <ClipboardList size={22} className="page-icon" />
          <h1 className="page-title">Purchase History</h1>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-page">
          <ClipboardList size={60} className="empty-icon" />
          <p>No purchase history yet.</p>
          <p className="empty-sub">Complete a checkout from the Purchase List page.</p>
        </div>
      ) : (
        <div className="history-list">
          {sorted.map((entry) => {
            const date = new Date(entry.timestamp).toLocaleString();
            const isOpen = expanded === entry.id;
            return (
              <div key={entry.id} className="history-card">
                <button
                  className="history-card-header"
                  onClick={() => toggle(entry.id)}
                >
                  <div className="history-card-info">
                    <span className="history-date">{date}</span>
                    <span className="history-count">{entry.items.length} items purchased</span>
                  </div>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {isOpen && (
                  <div className="history-card-body">
                    {entry.items.map((item, idx) => (
                      <div key={idx} className="history-item-row">
                        <span className="history-item-name">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
