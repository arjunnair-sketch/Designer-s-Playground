// A Material Symbol (Pantheon Outline set) for each product in products.json.
// Add a line here when a product is added there.
const PRODUCT_ICONS: Record<string, string> = {
  billing: "receipt_long",
  "electron-poss": "point_of_sale",
  "marketing-automation": "campaign",
  "captain-app": "room_service",
  "merchant-app": "storefront",
  "android-poss": "phone_android",
  kiosk: "touch_app",
  "token-display-system": "tv",
  "dine-in-qr": "qr_code_2",
  "petpooja-finance": "account_balance",
  "petpooja-pay": "payments",
  "petpooja-track": "track_changes",
  oow: "language",
  "kitchen-display-system": "soup_kitchen",
};

export const productIcon = (id: string) => PRODUCT_ICONS[id] ?? "category";
