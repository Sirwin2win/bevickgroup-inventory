   import { configureStore } from '@reduxjs/toolkit';
    import productReducer from "../features/products/productSlice"
   import authReducer  from '../features/auth/authSlice'
   import BranchReducer  from '../features/branches/branchSlice'
   import categoryReducer from '../features/category/categorySlice';
   import branchInventoryReducer from '../features/branchInventory/branchInventorySlice';
   import customerReducer from "../features/customer/customerSlice";
   import bookingReducer from "../features/booking/bookingSlice";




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
         auth: authReducer,
         branches: BranchReducer,
        products: productReducer,
        inventory: branchInventoryReducer,
         categories:categoryReducer,
         customers: customerReducer,
         bookings: bookingReducer,
        }
    });

    export default store