
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import * as inventoryAPI from "./branchInventoryAPI";

// ==========================================
// AUTHENTICATION HELPER
// ==========================================

const getAuthToken = () => {
  const token = localStorage.getItem("token");

  if (
    !token ||
    token === "null" ||
    token === "undefined"
  ) {
    throw new Error(
      "Authentication required. Please log in again."
    );
  }

  try {
    const decoded = jwtDecode(token);

    if (
      decoded.exp &&
      decoded.exp * 1000 <= Date.now()
    ) {
      throw new Error(
        "Your session has expired. Please log in again."
      );
    }

    return token;

  } catch (error) {
    if (error.message.includes("session has expired")) {
      throw error;
    }

    throw new Error(
      "Invalid authentication token. Please log in again."
    );
  }
};

// ==========================================
// ERROR HELPER
// ==========================================

const getErrorMessage = (err) => {
  return (
    err.response?.data?.message ||
    err.response?.data?.error ||
    (typeof err.response?.data === "string"
      ? err.response.data
      : null) ||
    err.message ||
    "Something went wrong."
  );
};

// ==========================================
// FETCH ALL INVENTORY
// ==========================================

export const fetchInventory = createAsyncThunk(
  "branchInventory/fetchInventory",
  async (_, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.fetchInventoryAPI(token);

      return response.data.data;

    } catch (err) {
      console.error("FETCH INVENTORY ERROR:", {
        status: err.response?.status,
        response: err.response?.data,
        message: err.message,
      });

      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// FETCH INVENTORY BY ID
// ==========================================

export const fetchInventoryById = createAsyncThunk(
  "branchInventory/fetchInventoryById",
  async (id, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.fetchInventoryByIdAPI(
          id,
          token
        );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// FETCH INVENTORY BY BRANCH
// ==========================================

export const fetchInventoryByBranch = createAsyncThunk(
  "branchInventory/fetchInventoryByBranch",
  async (branchId, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.fetchInventoryByBranchAPI(
          branchId,
          token
        );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// FETCH INVENTORY BY PRODUCT
// ==========================================

export const fetchInventoryByProduct = createAsyncThunk(
  "branchInventory/fetchInventoryByProduct",
  async (productId, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.fetchInventoryByProductAPI(
          productId,
          token
        );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// FETCH LOW STOCK
// ==========================================

export const fetchLowStock = createAsyncThunk(
  "branchInventory/fetchLowStock",
  async (branchId = null, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.fetchLowStockAPI(
          branchId,
          token
        );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// CREATE INVENTORY
// ==========================================

export const createInventory = createAsyncThunk(
  "branchInventory/createInventory",
  async (inventory, thunkAPI) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.createInventoryAPI(
          inventory,
          token
        );

      return response.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// ADD STOCK
// ==========================================

export const addStock = createAsyncThunk(
  "branchInventory/addStock",
  async (
    { productId, branchId, quantity },
    thunkAPI
  ) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.addStockAPI(
          productId,
          branchId,
          quantity,
          token
        );

      return {
        ...response.data,
        productId,
        branchId,
      };

    } catch (err) {
      console.error("ADD STOCK ERROR:", {
        status: err.response?.status,
        response: err.response?.data,
        message: err.message,
      });

      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// UPDATE PRODUCT AND STOCK
// ==========================================

export const updateProductAndStock = createAsyncThunk(
  "branchInventory/updateProductAndStock",
  async (
    { productId, branchId, updatedFields },
    thunkAPI
  ) => {
    try {
      const token = getAuthToken();

      const response =
        await inventoryAPI.updateProductAndStockAPI(
          productId,
          branchId,
          updatedFields,
          token
        );

      return {
        ...response.data,
        productId,
        branchId,
        updatedFields,
      };

    } catch (err) {
      console.error("UPDATE PRODUCT AND STOCK ERROR:", {
        status: err.response?.status,
        response: err.response?.data,
        message: err.message,
      });

      return thunkAPI.rejectWithValue(
        getErrorMessage(err)
      );
    }
  }
);

// ==========================================
// REDUX SLICE
// ==========================================

const branchInventorySlice = createSlice({
  name: "inventory",

  initialState: {
    inventory: [],
    currentInventory: null,
    lowStock: [],

    status: "idle",
    getInventoryStatus: "idle",
    addStockStatus: "idle",
    updateStockStatus: "idle",
    createInventoryStatus: "idle",

    error: null,
  },

  reducers: {
    clearCurrentInventory(state) {
      state.currentInventory = null;
    },

    clearInventoryError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH ALL INVENTORY

      .addCase(fetchInventory.pending, (state) => {
        state.getInventoryStatus = "loading";
        state.error = null;
      })

      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.getInventoryStatus = "succeeded";
        state.inventory = action.payload || [];
      })

      .addCase(fetchInventory.rejected, (state, action) => {
        state.getInventoryStatus = "failed";
        state.error = action.payload;
      })

      // FETCH BY ID

      .addCase(fetchInventoryById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchInventoryById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentInventory = action.payload;
      })

      .addCase(fetchInventoryById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // FETCH BY BRANCH

      .addCase(fetchInventoryByBranch.pending, (state) => {
        state.getInventoryStatus = "loading";
        state.error = null;
      })

      .addCase(fetchInventoryByBranch.fulfilled, (state, action) => {
        state.inventory = action.payload || [];
        state.getInventoryStatus = "succeeded";
      })

      .addCase(fetchInventoryByBranch.rejected, (state, action) => {
        state.getInventoryStatus = "failed";
        state.error = action.payload;
      })

      // FETCH BY PRODUCT

      .addCase(fetchInventoryByProduct.fulfilled, (state, action) => {
        state.inventory = action.payload || [];
      })

      .addCase(fetchInventoryByProduct.rejected, (state, action) => {
        state.error = action.payload;
      })

      // FETCH LOW STOCK

      .addCase(fetchLowStock.fulfilled, (state, action) => {
        state.lowStock = action.payload || [];
      })

      .addCase(fetchLowStock.rejected, (state, action) => {
        state.error = action.payload;
      })

      // CREATE INVENTORY

      .addCase(createInventory.pending, (state) => {
        state.createInventoryStatus = "loading";
        state.error = null;
      })

      .addCase(createInventory.fulfilled, (state) => {
        state.createInventoryStatus = "succeeded";
      })

      .addCase(createInventory.rejected, (state, action) => {
        state.createInventoryStatus = "failed";
        state.error = action.payload;
      })

      // ADD STOCK

      .addCase(addStock.pending, (state) => {
        state.addStockStatus = "loading";
        state.error = null;
      })

      .addCase(addStock.fulfilled, (state) => {
        state.addStockStatus = "succeeded";
      })

      .addCase(addStock.rejected, (state, action) => {
        state.addStockStatus = "failed";
        state.error = action.payload;
      })

      // UPDATE PRODUCT AND STOCK

      .addCase(updateProductAndStock.pending, (state) => {
        state.updateStockStatus = "loading";
        state.error = null;
      })

      .addCase(updateProductAndStock.fulfilled, (state) => {
        state.updateStockStatus = "succeeded";
      })

      .addCase(updateProductAndStock.rejected, (state, action) => {
        state.updateStockStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const {
  clearCurrentInventory,
  clearInventoryError,
} = branchInventorySlice.actions;

export default branchInventorySlice.reducer;
