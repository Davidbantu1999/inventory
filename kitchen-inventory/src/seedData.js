import { ref, set, get } from "firebase/database";
import { db } from "./firebase";

const SEED_ITEMS = [
  // Shop 1 - Vegetables
  { id: "item_001", name: "Tomatoes", quantity: 15, shop: "shop1", starred: true },
  { id: "item_002", name: "Onions", quantity: 20, shop: "shop1", starred: true },
  { id: "item_003", name: "Potatoes", quantity: 30, shop: "shop1", starred: false },
  { id: "item_004", name: "Carrots", quantity: 12, shop: "shop1", starred: true },
  { id: "item_005", name: "Spinach", quantity: 5, shop: "shop1", starred: false },
  { id: "item_006", name: "Capsicum", quantity: 8, shop: "shop1", starred: false },

  // Shop 2 - Dairy & Eggs
  { id: "item_007", name: "Milk (Liters)", quantity: 10, shop: "shop2", starred: true },
  { id: "item_008", name: "Butter", quantity: 4, shop: "shop2", starred: false },
  { id: "item_009", name: "Cheese Blocks", quantity: 6, shop: "shop2", starred: true },
  { id: "item_010", name: "Eggs (Dozen)", quantity: 8, shop: "shop2", starred: false },
  { id: "item_011", name: "Cream", quantity: 3, shop: "shop2", starred: false },

  // Shop 3 - Meat & Fish
  { id: "item_012", name: "Chicken (kg)", quantity: 25, shop: "shop3", starred: true },
  { id: "item_013", name: "Beef (kg)", quantity: 10, shop: "shop3", starred: false },
  { id: "item_014", name: "Mutton (kg)", quantity: 8, shop: "shop3", starred: true },
  { id: "item_015", name: "Fish Fillets", quantity: 12, shop: "shop3", starred: false },
  { id: "item_016", name: "Prawns (kg)", quantity: 5, shop: "shop3", starred: false },

  // Shop 4 - Grains & Spices
  { id: "item_017", name: "Basmati Rice (kg)", quantity: 50, shop: "shop4", starred: true },
  { id: "item_018", name: "All-Purpose Flour (kg)", quantity: 30, shop: "shop4", starred: false },
  { id: "item_019", name: "Turmeric Powder", quantity: 10, shop: "shop4", starred: false },
  { id: "item_020", name: "Cumin Seeds", quantity: 7, shop: "shop4", starred: true },
  { id: "item_021", name: "Coriander Powder", quantity: 6, shop: "shop4", starred: false },
  { id: "item_022", name: "Chilli Powder", quantity: 8, shop: "shop4", starred: false },
  { id: "item_023", name: "Garam Masala", quantity: 4, shop: "shop4", starred: false },

  // Shop 5 - Pantry & Condiments
  { id: "item_024", name: "Olive Oil (L)", quantity: 6, shop: "shop5", starred: true },
  { id: "item_025", name: "Soy Sauce", quantity: 5, shop: "shop5", starred: false },
  { id: "item_026", name: "Tomato Paste", quantity: 12, shop: "shop5", starred: false },
  { id: "item_027", name: "Sugar (kg)", quantity: 15, shop: "shop5", starred: true },
  { id: "item_028", name: "Salt (kg)", quantity: 10, shop: "shop5", starred: false },
  { id: "item_029", name: "Vinegar", quantity: 4, shop: "shop5", starred: false },
  { id: "item_030", name: "Honey Jars", quantity: 3, shop: "shop5", starred: false },
];

export async function seedDatabaseIfEmpty() {
  try {
    const snapshot = await get(ref(db, "items"));
    if (snapshot.exists()) return;

    const updates = {};
    SEED_ITEMS.forEach((item) => {
      updates[`items/${item.id}`] = {
        name: item.name,
        quantity: item.quantity,
        shop: item.shop,
        starred: item.starred,
        createdAt: Date.now(),
      };
    });

    await set(ref(db, "items"), null);
    for (const [path, value] of Object.entries(updates)) {
      await set(ref(db, path), value);
    }
    console.log("Database seeded successfully.");
  } catch (error) {
    console.error("Seed error:", error);
  }
}
