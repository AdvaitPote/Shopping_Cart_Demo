interface Cart {
  items: string[] | null;
}

export function calculateTax(cart: Cart): number {
  // ❌ Null pointer if cart.items is null
  if (cart.items!.length === 0) {
    return 0;
  }

  return cart.items!.length * 10;
}