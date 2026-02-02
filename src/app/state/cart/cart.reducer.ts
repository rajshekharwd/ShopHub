// cart.reducer.ts
import { createReducer, on } from '@ngrx/store';
import { addToCart, decrementQuantity, incrementQuantity, removeFromCart } from './cart.actions';
import { initialState } from './cart.state';

export const cartReducer = createReducer(
  initialState,

  // ✅ Add to cart (only when new product)
  on(addToCart, (state, { item }) => {
    const existing = state.items.find(i => i.productId === item.productId);

    if (existing) {
      return {
        ...state,
        items: state.items.map(i =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        )
      };
    }

    // 👉 ONLY HERE length increases
    return {
      ...state,
      items: [...state.items, item]
    };
  }),

  // ✅ Increment (NO new item)
  on(incrementQuantity, (state, { productId }) => ({
    ...state,
    items: state.items.map(i =>
      i.productId === productId
        ? { ...i, quantity: i.quantity + 1 }
        : i
    )
  })),

  // ✅ Decrement (NO removal unless quantity = 1)
  on(decrementQuantity, (state, { productId }) => ({
    ...state,
    items: state.items.map(i =>
      i.productId === productId && i.quantity > 1
        ? { ...i, quantity: i.quantity - 1 }
        : i
    )
  })),


  // ✅ Remove item (length decreases)
  on(removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter(i => i.productId !== productId)
  }))
);
