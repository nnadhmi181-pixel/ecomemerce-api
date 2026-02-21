const orders = [
  {
    id: 1,
    user_id: 2, // Jane's order
    items: [
      { product_id: 4, quantity: 2, price: 24.99 }, // 2 t-shirts
      { product_id: 9, quantity: 1, price: 89.99 }, // 1 coffee maker
    ],
    total: 139.97,
    status: "completed",
    created_at: "2026-01-15T10:30:00Z",
  },
  {
    id: 2,
    user_id: 3, // Bob's order
    items: [
      { product_id: 10, quantity: 1, price: 119.99 }, // 1 pair of shoes
    ],
    total: 119.99,
    status: "pending",
    created_at: "2026-01-20T14:45:00Z",
  },
  {
    id: 3,
    user_id: 2, // Jane's another order
    items: [
      { product_id: 6, quantity: 1, price: 44.99 }, // 1 hoodie
    ],
    total: 44.99,
    status: "processing",
    created_at: "2026-01-22T09:15:00Z",
  },
];