import { IProduct} from "../../core/models/product";


export interface ProductsState{
    products: IProduct[];   // ✅ property ka naam "products"
    loading: boolean;
    selectedCategory: string;
    filter: string;
    selectedProductId?:  number | null;
}
export const initialProductsState:ProductsState={
products: [],
loading: false,
selectedCategory: 'All Products',
selectedProductId: null,
filter:''
}