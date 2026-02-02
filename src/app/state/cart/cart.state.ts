import { ICartItem } from "../../core/models/product";

export interface CartState {
  items: ICartItem[];
}
export const initialState: CartState = {
  items: []
};