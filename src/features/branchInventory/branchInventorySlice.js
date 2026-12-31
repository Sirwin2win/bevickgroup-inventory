
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as inventoryAPI from "./branchInventoryAPI";

// Get all inventory
export const fetchInventory = createAsyncThunk(
    "branchInventory/fetchInventory",
    async (_, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.fetchInventoryAPI(token);
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// Get inventory by ID
export const fetchInventoryById = createAsyncThunk(
    "branchInventory/fetchInventoryById",
    async (id, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.fetchInventoryByIdAPI(id, token);
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// Get inventory by branch
export const fetchInventoryByBranch = createAsyncThunk(
    "branchInventory/fetchInventoryByBranch",
    async (branchId, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.fetchInventoryByBranchAPI(
                branchId,
                token
            );
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// Get inventory by product
export const fetchInventoryByProduct = createAsyncThunk(
    "branchInventory/fetchInventoryByProduct",
    async (productId, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.fetchInventoryByProductAPI(
                productId,
                token
            );
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// Get low stock
export const fetchLowStock = createAsyncThunk(
    "branchInventory/fetchLowStock",
    async (branchId = null, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.fetchLowStockAPI(
                branchId,
                token
            );
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// Create inventory
export const createInventory = createAsyncThunk(
    "branchInventory/createInventory",
    async (inventory, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const response = await inventoryAPI.createInventoryAPI(
                inventory,
                token
            );
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);

// PLUS: Add stock


export const addStock = createAsyncThunk(
  "branchInventory/addStock",
  async ({ productId, branchId, quantity }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      // Check authentication before making the request
      if (!token || token === "null" || token === "undefined") {
        return thunkAPI.rejectWithValue(
          "Your session has expired. Please log in again."
        );
      }

      const response = await inventoryAPI.addStockAPI(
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
        err.response?.data?.message ||
        err.response?.data ||
        err.message
      );
    }
  }
);





export const updateProductAndStock = createAsyncThunk(
  "branchInventory/updateProductAndStock",
  async (
    { productId, branchId, updatedFields },
    thunkAPI
  ) => {
    try {
      const token = localStorage.getItem("token");

      // Check authentication
      if (!token || token === "null" || token === "undefined") {
        return thunkAPI.rejectWithValue(
          "Your session has expired. Please log in again."
        );
      }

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
        err.response?.data?.message ||
        err.response?.data ||
        err.message
      );
    }
  }
);




// Slice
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
        // Fetch all inventory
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
        // Fetch inventory by ID
        .addCase(fetchInventoryById.pending, (state) => {
            state.status = "loading";
        })
        .addCase(fetchInventoryById.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.currentInventory = action.payload;
        })
        .addCase(fetchInventoryById.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.payload;
        })
        // Fetch inventory by branch
        .addCase(fetchInventoryByBranch.fulfilled, (state, action) => {
            state.inventory = action.payload || [];
            state.getInventoryStatus = "succeeded";
        })
        .addCase(fetchInventoryByBranch.rejected, (state, action) => {
            state.getInventoryStatus = "failed";
            state.error = action.payload;
        })
        // Fetch inventory by product
        .addCase(fetchInventoryByProduct.fulfilled, (state, action) => {
            state.inventory = action.payload || [];
        })
        .addCase(fetchInventoryByProduct.rejected, (state, action) => {
            state.error = action.payload;
        })
        // Fetch low stock
        .addCase(fetchLowStock.fulfilled, (state, action) => {
            state.lowStock = action.payload || [];
        })
        .addCase(fetchLowStock.rejected, (state, action) => {
            state.error = action.payload;
        })
        // Create inventory
        .addCase(createInventory.pending, (state) => {
            state.createInventoryStatus = "loading";
        })
        .addCase(createInventory.fulfilled, (state) => {
            state.createInventoryStatus = "succeeded";
        })
        .addCase(createInventory.rejected, (state, action) => {
            state.createInventoryStatus = "failed";
            state.error = action.payload;
        })
        // PLUS: Add stock
        
// PLUS: Add stock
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

// EYE: Update product and stock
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
