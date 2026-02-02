import { createAction, props } from "@ngrx/store";
import { IProduct } from "../../core/models/product";


export const addToWishList = createAction(
    '[Wishlist] Add Item',
    props<{ product: IProduct }>()
)
export const removeFromCart = createAction(
    '[Wishlist] Remove Item',
    props<{product:number}>()
)