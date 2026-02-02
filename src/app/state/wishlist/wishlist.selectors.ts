import { createFeatureSelector, createSelector } from "@ngrx/store";
import { WishlistState } from "./wishlist.state";

export const selectWishlist = createFeatureSelector<WishlistState>('wishlist');

export const selectWishlistItems = createSelector(
    selectWishlist,
    (state) => state.items
)

export const selectWishlistCount = createSelector(
    selectWishlist,
    (state)=> state.items.length
)

export const isInWishlist = (productId:number) => createSelector(
    selectWishlist,
    (state) => state.items.some(p=> p.id === productId)
)