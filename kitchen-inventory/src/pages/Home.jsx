import StarredSection from "../components/StarredSection";
import ShopSection from "../components/ShopSection";

export default function Home({
  items,
  purchaseList,
  onToggleStar,
  onUpdateQuantity,
  onEditName,
  onDeleteItem,
  onAddToPurchase,
  onAddNewItem,
}) {
  const starredItems = items.filter((i) => i.starred);

  return (
    <main className="page-content">
      <StarredSection items={starredItems} />
      <ShopSection
        items={items}
        purchaseList={purchaseList}
        onToggleStar={onToggleStar}
        onUpdateQuantity={onUpdateQuantity}
        onEditName={onEditName}
        onDeleteItem={onDeleteItem}
        onAddToPurchase={onAddToPurchase}
        onAddNewItem={onAddNewItem}
      />
    </main>
  );
}
