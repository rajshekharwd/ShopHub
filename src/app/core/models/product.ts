

export interface IProductResponse {
    message: string;
    status:  number;
    data:    IProduct[];
}
export interface IProduct {
    id:              number;
    categoryId:      number;
    subcategoryId:   number;
    categoryName:      string;
    subcategoryName:   string;
    title:           string;
    description:     string;
    price:           number;
    sellingPrice:    number;
    discountPercent: number;
    rating:          number;
}

export interface ICartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}