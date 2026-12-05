// src/features/products/productSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as productAPI from "./productApi";

// Thunks

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await productAPI.fetchProductsAPI(token);
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const fetchProduct = createAsyncThunk(
  "products/fetchProduct",
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await productAPI.fetchProductByIdAPI(id, token);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);
// Create Products
export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (product, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await productAPI.createProductAPI(product, token);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);
// Update Products (PATCH)
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, updatedFields }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await productAPI.patchProductAPI(id, updatedFields, token);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);
// Delete Products
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      await productAPI.deleteProductAPI(id, token);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);

// Slice

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    currentProduct: null, // for editing / viewing one
    addProdStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    updateProdStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    getProdStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    deleteProdStatus: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    // optional non-async actions
    clearCurrentProduct(state) {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch all products
      .addCase(fetchProducts.pending, (state) => {
        state.getProdStatus = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.getProdStatus = "succeeded";
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.getProdStatus = "failed";
        state.error = action.payload;
      })

      // fetch one product
      .addCase(fetchProduct.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentProduct = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // add product
      .addCase(addProduct.pending, (state) => {
        state.addProdStatus = "loading";
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.addProdStatus = "succeeded";
        state.products.push(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.addProdStatus = "failed";
        state.error = action.payload;
      })

      // update product
      .addCase(updateProduct.pending, (state) => {
        state.updateProdStatus = "loading";
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updateProdStatus = "succeeded";
        const updated = action.payload;
        const index = state.products.findIndex((p) => p.id === updated.id);
        if (index !== -1) {
          state.products[index] = updated;
        }
        // if currentProduct is the one updated, update that too
        if (state.currentProduct && state.currentProduct.id === updated.id) {
          state.currentProduct = updated;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.updateProdStatus = "failed";
        state.error = action.payload;
      })

      // delete product
      .addCase(deleteProduct.pending, (state) => {
        state.deleteProdStatus = "loading";
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.deleteProdStatus = "succeeded";
        const id = action.payload;
        state.products = state.products.filter((p) => p.id !== id);
        // clear currentProduct if it was deleted
        if (state.currentProduct && state.currentProduct.id === id) {
          state.currentProduct = null;
        }
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.deleteProdStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearCurrentProduct } = productSlice.actions;

export default productSlice.reducer;
