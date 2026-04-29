import { useEffect, useState } from "react";
import { ref, onValue, update, remove, push, set } from "firebase/database";
import { db } from "./firebase";
import { seedDatabaseIfEmpty } from "./seedData";
import Header from "./components/Header";
import Home from "./pages/Home";
import PurchaseList from "./pages/PurchaseList";
import PurchaseHistory from "./pages/PurchaseHistory";
import Inventory from "./pages/Inventory";
import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [items, setItems] = useState([]);
  const [purchaseList, setPurchaseList] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Seed & subscribe to items
  useEffect(() => {
    seedDatabaseIfEmpty().catch(console.error);

    const itemsRef = ref(db, "items");
    const unsubItems = onValue(
      itemsRef,
      (snap) => {
        const data = snap.val();
        if (data) {
          const arr = Object.entries(data).map(([id, val]) => ({ id, ...val }));
          arr.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          setItems(arr);
        } else {
          setItems([]);
        }
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    const purchaseRef = ref(db, "purchaseList");
    const unsubPurchase = onValue(purchaseRef, (snap) => {
      const data = snap.val();
      if (data) {
        setPurchaseList(Object.entries(data).map(([id, val]) => ({ id, ...val })));
      } else {
        setPurchaseList([]);
      }
    });

    const historyRef = ref(db, "purchaseHistory");
    const unsubHistory = onValue(historyRef, (snap) => {
      const data = snap.val();
      if (data) {
        setHistory(Object.entries(data).map(([id, val]) => ({ id, ...val })));
      } else {
        setHistory([]);
      }
    });

    return () => {
      unsubItems();
      unsubPurchase();
      unsubHistory();
    };
  }, []);

  // ── Item Operations ──────────────────────────────────────────────────────────

  async function handleToggleStar(itemId, currentStarred) {
    await update(ref(db, `items/${itemId}`), { starred: !currentStarred });
  }

  async function handleUpdateQuantity(itemId, newQty) {
    await update(ref(db, `items/${itemId}`), { quantity: newQty });
  }

  async function handleEditName(itemId, newName) {
    await update(ref(db, `items/${itemId}`), { name: newName });
  }

  async function handleDeleteItem(itemId) {
    await remove(ref(db, `items/${itemId}`));
    // Also remove from purchase list if present
    const entry = purchaseList.find((p) => p.itemId === itemId);
    if (entry) await remove(ref(db, `purchaseList/${entry.id}`));
  }

  async function handleAddNewItem(name, shop) {
    const newItemRef = push(ref(db, "items"));
    await set(newItemRef, {
      name,
      quantity: 0,
      shop,
      starred: false,
      createdAt: Date.now(),
    });
  }

  // ── Purchase List Operations ─────────────────────────────────────────────────

  async function handleAddToPurchase(item) {
    const already = purchaseList.find((p) => p.itemId === item.id);
    if (already) {
      // Toggle off
      await remove(ref(db, `purchaseList/${already.id}`));
    } else {
      const newRef = push(ref(db, "purchaseList"));
      await set(newRef, {
        itemId: item.id,
        name: item.name,
        addedAt: Date.now(),
      });
    }
  }

  async function handleRemoveFromPurchase(itemId) {
    const entry = purchaseList.find((p) => p.itemId === itemId);
    if (entry) await remove(ref(db, `purchaseList/${entry.id}`));
  }

  async function handleClearPurchase() {
    await set(ref(db, "purchaseList"), null);
  }

  async function handleCheckoutPurchase(checked) {
    if (purchaseList.length === 0) return;

    // Build checkout items
    const checkoutItems = purchaseList.map((p) => {
      const item = items.find((i) => i.id === p.itemId);
      return { itemId: p.itemId, name: item?.name || p.name };
    });

    // Save to history
    const histRef = push(ref(db, "purchaseHistory"));
    await set(histRef, {
      timestamp: Date.now(),
      items: checkoutItems,
    });

    // Clear purchase list
    await set(ref(db, "purchaseList"), null);
    setCurrentPage("purchaseHistory");
  }

  // ── Render ───────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Loading Kitchen Inventory…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <h2>Connection Error</h2>
        <p>{error}</p>
        <p className="error-hint">
          Please add your Firebase config to <code>src/firebase.js</code> and refresh.
        </p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        purchaseCount={purchaseList.length}
      />

      {currentPage === "home" && (
        <Home
          items={items}
          purchaseList={purchaseList}
          onToggleStar={handleToggleStar}
          onUpdateQuantity={handleUpdateQuantity}
          onEditName={handleEditName}
          onDeleteItem={handleDeleteItem}
          onAddToPurchase={handleAddToPurchase}
          onAddNewItem={handleAddNewItem}
        />
      )}

      {currentPage === "purchaseList" && (
        <PurchaseList
          purchaseList={purchaseList}
          items={items}
          onRemoveFromPurchase={handleRemoveFromPurchase}
          onClearPurchase={handleClearPurchase}
          onCheckoutPurchase={handleCheckoutPurchase}
        />
      )}

      {currentPage === "purchaseHistory" && (
        <PurchaseHistory history={history} />
      )}

      {currentPage === "inventory" && (
        <Inventory items={items} />
      )}
    </div>
  );
}
