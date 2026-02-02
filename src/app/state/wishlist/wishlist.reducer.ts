import { createReducer, on } from "@ngrx/store";
import { initialWishlistState } from "./wishlist.state";
import * as WishlistActions from './wishlist.actions';

export const wishlistReducer = createReducer(
    initialWishlistState,
    on(WishlistActions.addToWishList, (state, { product})=>{
        const exists = state.items.some(p => p.id === product.id);
        if (exists) {
            return state; // No duplicates allowed
        }
        return{
            ...state,
            items:[...state.items, product]
        }
    }),
    on(WishlistActions.removeFromCart,(state, {product})=>({
        ...state,
        items: state.items.filter(p=> p.id !== product)
    }))
)