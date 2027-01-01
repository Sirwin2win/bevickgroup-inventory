
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as categoryAPI from "./categoryApi";

// Fetch all categories
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, thunkAPI) => {
    try {
      const response = await categoryAPI.fetchCategoriesAPI();
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// Fetch single category
export const fetchCategory = createAsyncThunk(
  "categories/fetchCategory",
  async (id, thunkAPI) => {
    try {
      const response = await categoryAPI.fetchCategoryByIdAPI(id);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// Add category
export const addCategory = createAsyncThunk(
  "categories/addCategory",
  async (category, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await categoryAPI.createCategoryAPI(
        category,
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

// Update category
export const updateCategory = createAsyncThunk(
  "categories/updateCategory",
  async ({ id, updatedFields }, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await categoryAPI.updateCategoryAPI(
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

// Delete category
export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      await categoryAPI.deleteCategoryAPI(id, token);

      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// Category slice
const categorySlice = createSlice({
  name: "categories",

  initialState: {
    categories: [],
    currentCategory: null,

    addStatus: "idle",
    getStatus: "idle",
    getCategoryStatus: "idle",
    updateCategoryStatus: "idle",
    status: "idle",

    error: null,
  },

  reducers: {
    clearCurrentCategory(state) {
      state.currentCategory = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch all categories
      .addCase(fetchCategories.pending, (state) => {
        state.getStatus = "loading";
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.getStatus = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.getStatus = "failed";
        state.error = action.payload;
      })

      // Fetch single category
      .addCase(fetchCategory.pending, (state) => {
        state.getCategoryStatus = "loading";
        state.error = null;
      })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.getCategoryStatus = "succeeded";
        state.currentCategory = action.payload;
      })
      .addCase(fetchCategory.rejected, (state, action) => {
        state.getCategoryStatus = "failed";
        state.error = action.payload;
      })

      // Add category
      .addCase(addCategory.pending, (state) => {
        state.addStatus = "loading";
        state.error = null;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.addStatus = "succeeded";

        const added = action.payload.data || action.payload.category || action.payload;

        state.categories.push(added);
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.addStatus = "failed";
        state.error = action.payload;
      })

      // Update category
      .addCase(updateCategory.pending, (state) => {
        state.updateCategoryStatus = "loading";
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.updateCategoryStatus = "succeeded";

        const updated =
          action.payload.data ||
          action.payload.category ||
          action.payload;

        const index = state.categories.findIndex(
          (category) =>
            String(category.id || category._id) ===
            String(updated.id || updated._id)
        );

        if (index !== -1) {
          state.categories[index] = updated;
        }

        if (
          state.currentCategory &&
          String(state.currentCategory.id || state.currentCategory._id) ===
          String(updated.id || updated._id)
        ) {
          state.currentCategory = updated;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.updateCategoryStatus = "failed";
        state.error = action.payload;
      })

      // Delete category
      .addCase(deleteCategory.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.status = "succeeded";

        state.categories = state.categories.filter(
          (category) =>
            String(category.id || category._id) !==
            String(action.payload)
        );

        if (
          state.currentCategory &&
          String(state.currentCategory.id || state.currentCategory._id) ===
          String(action.payload)
        ) {
          state.currentCategory = null;
        }
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearCurrentCategory } = categorySlice.actions;

export default categorySlice.reducer;
