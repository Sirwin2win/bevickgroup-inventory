   import { configureStore } from '@reduxjs/toolkit';
    import productReducer from "../features/products/productSlice"
  //  import filterReducer  from '../features/filtersSlice'
   import authReducer  from '../features/auth/authSlice'
   import BranchReducer  from '../features/branches/branchSlice'
   import categoryReducer from '../features/category/categorySlice';
   import branchInventoryReducer from '../features/branchInventory/branchInventorySlice';
  //  import mailReducer from '../features/mail/mailSlice'
// import payReducer from '../features/pay/paySlice';
// import orderReducer from '../features/orders/orderSlice'
// import { version } from 'react';
// import cartSlice from '../features/carts/cartSlice'



    // const persistConfig={
    //   key:"root",
    //   version:1,
    //   storage,
    // }

    // const reducer = combineReducers({
   
    // })
  //  const persistedReducer = persistReducer(persistConfig,reducer)

    const store = configureStore({
        reducer: {
        //  pay:payReducer,
         auth: authReducer,
         branches: BranchReducer,
        products: productReducer,
        inventory: branchInventoryReducer,
        // cart : cartSlice,
        //  // product: detailSlice,
        //  filter: filterReducer,
         categories:categoryReducer,
        //  mails: mailReducer,
        // //  carts:cartReducer
        // orders:orderReducer,
        }
    });

    export default store