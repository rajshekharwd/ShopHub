import { createFeatureSelector, createSelector, select } from "@ngrx/store";
import { ProductsState } from "./products.state";


export const selectProductsState = createFeatureSelector<ProductsState>('products');

export const selectAllProducts = createSelector(
    selectProductsState,
    state => state.products   // ✅ SAME name as state
);

export const selectLoading = createSelector(
    selectProductsState,
    state => state.loading
)



export const selectCategoryNames = createSelector(
  selectAllProducts,
  selectLoading,
  (products, loading) => {
    if (loading || products.length === 0) {
      return [];
    }
    const categories = [...new Set(products.map(p => p.categoryName))];
    return ['All Products', ...categories];
  }
)

export const selectSelectedCategory = createSelector(
  selectProductsState,
  state => state.selectedCategory
);
export const selectFilterValue = createSelector(
  selectProductsState,
  state => state.filter
);


// export const selectFilteredProducts = createSelector(
//   selectAllProducts,
//   selectSelectedCategory,
//   selectFilterValue,
//   (products, category, filter) => {

//     let filteredProducts = products;

//     // Category filter
//     if (category && category !== 'All Products') {

//       filteredProducts = filteredProducts.filter(
//         p => p.categoryName === category
//       );
//     }

//     // Text filter
//     if (filter) {
//       filteredProducts = filteredProducts.filter(
//         p => 
//           p.title.toLowerCase().includes(filter.toLowerCase()) || 
//           p.description.toLowerCase().includes(filter.toLowerCase()) ||
//           p.categoryName.toLowerCase().includes(filter.toLowerCase())
//       );
//     }

//     return filteredProducts;
//   }
// );

export const selectFilteredProducts = createSelector(
  selectAllProducts,
  selectSelectedCategory,
  selectFilterValue,
  (products, category, filter) => {

    const search = filter?.toLowerCase().trim() ?? '';

    return products.filter(p => {

      // ✅ Category condition
      const categoryMatch =
        !category ||
        category.toLowerCase() === 'all products' ||
        p.categoryName.toLowerCase() === category.toLowerCase();

      // ✅ Search condition
      const searchMatch =
        !search ||
        p.title.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.categoryName.toLowerCase().includes(search);

      return categoryMatch && searchMatch;
    });
  }
);



export const selectSelectedProductId = createSelector(
  selectProductsState,
  state => state.selectedProductId
);

export const selectSelectedProduct = createSelector(
  selectAllProducts,
  selectSelectedProductId,
  (products, id) => {
    const product = products.find(p => p.id === id) || null;
    return product;
  }
);







