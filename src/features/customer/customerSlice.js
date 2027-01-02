
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as customerAPI from "./customerApi";

// ==========================================
// FETCH ALL CUSTOMERS
// ==========================================
export const fetchCustomers = createAsyncThunk(
  "customers/fetchCustomers",
  async (_, thunkAPI) => {
    try {
      const response = await customerAPI.fetchCustomersAPI();
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// ==========================================
// FETCH SINGLE CUSTOMER
// ==========================================
export const fetchCustomer = createAsyncThunk(
  "customers/fetchCustomer",
  async (id, thunkAPI) => {
    try {
      const response = await customerAPI.fetchCustomerByIdAPI(id);
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// ==========================================
// ADD CUSTOMER
// ==========================================
export const addCustomer = createAsyncThunk(
  "customers/addCustomer",
  async (customer, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await customerAPI.createCustomerAPI(
        customer,
        token
      );

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// ==========================================
// UPDATE CUSTOMER
// ==========================================
export const updateCustomer = createAsyncThunk(
  "customers/updateCustomer",
  async ({ id, updatedFields }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await customerAPI.updateCustomerAPI(
        id,
        updatedFields,
        token
      );

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// ==========================================
// DELETE CUSTOMER
// ==========================================
export const deleteCustomer = createAsyncThunk(
  "customers/deleteCustomer",
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      await customerAPI.deleteCustomerAPI(id, token);

      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// ==========================================
// CUSTOMER SLICE
// ==========================================
const customerSlice = createSlice({
  name: "customers",

  initialState: {
    customers: [],
    currentCustomer: null,

    addStatus: "idle",
    getStatus: "idle",
    getCustomerStatus: "idle",
    updateCustomerStatus: "idle",
    status: "idle",

    error: null,
  },

  reducers: {
    clearCurrentCustomer(state) {
      state.currentCustomer = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==========================================
      // FETCH ALL CUSTOMERS
      // ==========================================
      .addCase(fetchCustomers.pending, (state) => {
        state.getStatus = "loading";
        state.error = null;
      })

      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.getStatus = "succeeded";
        state.customers = action.payload;
      })

      .addCase(fetchCustomers.rejected, (state, action) => {
        state.getStatus = "failed";
        state.error = action.payload;
      })

      // ==========================================
      // FETCH SINGLE CUSTOMER
      // ==========================================
      .addCase(fetchCustomer.pending, (state) => {
        state.getCustomerStatus = "loading";
        state.error = null;
      })

      .addCase(fetchCustomer.fulfilled, (state, action) => {
        state.getCustomerStatus = "succeeded";
        state.currentCustomer = action.payload;
      })

      .addCase(fetchCustomer.rejected, (state, action) => {
        state.getCustomerStatus = "failed";
        state.error = action.payload;
      })

      // ==========================================
      // ADD CUSTOMER
      // ==========================================
      .addCase(addCustomer.pending, (state) => {
        state.addStatus = "loading";
        state.error = null;
      })

      .addCase(addCustomer.fulfilled, (state, action) => {
        state.addStatus = "succeeded";

        const added =
          action.payload.data ||
          action.payload.customer ||
          action.payload;

        state.customers.unshift(added);
      })

      .addCase(addCustomer.rejected, (state, action) => {
        state.addStatus = "failed";
        state.error = action.payload;
      })

      // ==========================================
      // UPDATE CUSTOMER
      // ==========================================
      .addCase(updateCustomer.pending, (state) => {
        state.updateCustomerStatus = "loading";
        state.error = null;
      })

      .addCase(updateCustomer.fulfilled, (state, action) => {
        state.updateCustomerStatus = "succeeded";

        const updated =
          action.payload.data ||
          action.payload.customer ||
          action.payload;

        const index = state.customers.findIndex(
          (customer) =>
            String(customer.id) === String(updated.id)
        );

        if (index !== -1) {
          state.customers[index] = {
            ...state.customers[index],
            ...updated,
          };
        }

        if (
          state.currentCustomer &&
          String(state.currentCustomer.id) === String(updated.id)
        ) {
          state.currentCustomer = {
            ...state.currentCustomer,
            ...updated,
          };
        }
      })

      .addCase(updateCustomer.rejected, (state, action) => {
        state.updateCustomerStatus = "failed";
        state.error = action.payload;
      })

      // ==========================================
      // DELETE CUSTOMER
      // ==========================================
      .addCase(deleteCustomer.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.status = "succeeded";

        state.customers = state.customers.filter(
          (customer) =>
            String(customer.id) !== String(action.payload)
        );

        if (
          state.currentCustomer &&
          String(state.currentCustomer.id) === String(action.payload)
        ) {
          state.currentCustomer = null;
        }
      })

      .addCase(deleteCustomer.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

// ==========================================
// EXPORT ACTIONS AND REDUCER
// ==========================================
export const { clearCurrentCustomer } = customerSlice.actions;

export default customerSlice.reducer;
