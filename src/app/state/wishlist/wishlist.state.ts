import { IProduct } from "../../core/models/product";


export interface WishlistState{
    items:IProduct[];
}
export const initialWishlistState:WishlistState={
    items:[]
}