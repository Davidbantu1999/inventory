import { useState } from "react";
import {
  Menu,
  X,
  Home,
  ShoppingCart,
  ClipboardList,
  Package,
  ChefHat,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", icon: Home, page: "home" },
  { label: "Purchase List", icon: ShoppingCart, page: "purchaseList" },
  { label: "Purchase History", icon: ClipboardList, page: "purchaseHistory" },
  { label: "Inventory", icon: Package, page: "inventory" },
];

export default function Header({ currentPage, onNavigate, purchaseCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page) {
    onNavigate(page);
    setMenuOpen(false);
  }

  return (
    <>
      <header className="header">
        <div className="header-left">
          <button
            className="icon-btn hamburger-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div className="header-brand" onClick={() => navigate("home")}>
            <ChefHat size={26} className="brand-icon" />
            <span className="brand-title">Kitchen Inventory</span>
          </div>
        </div>

        <div className="header-right">
          <button
            className={`icon-btn header-nav-btn ${currentPage === "inventory" ? "active" : ""}`}
            onClick={() => navigate("inventory")}
            aria-label="Inventory"
            title="Inventory"
          >
            <Package size={22} />
          </button>
          <button
            className={`icon-btn header-nav-btn purchase-btn ${currentPage === "purchaseList" ? "active" : ""}`}
            onClick={() => navigate("purchaseList")}
            aria-label="Purchase List"
            title="Purchase List"
          >
            <ShoppingCart size={22} />
            {purchaseCount > 0 && (
              <span className="badge">{purchaseCount}</span>
            )}
          </button>
        </div>
      </header>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="drawer-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Side Drawer */}
      <aside className={`side-drawer ${menuOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <div className="drawer-brand">
            <ChefHat size={28} />
            <span>Kitchen Inventory</span>
          </div>
          <button
            className="icon-btn"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="drawer-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                className={`drawer-nav-item ${isActive ? "active" : ""}`}
                onClick={() => navigate(item.page)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
                {item.page === "purchaseList" && purchaseCount > 0 && (
                  <span className="drawer-badge">{purchaseCount}</span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
