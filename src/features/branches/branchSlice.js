
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as branchAPI from "./branchApi";

// FETCH ALL BRANCHES
export const fetchBranches = createAsyncThunk(
  "branches/fetchBranches",
  async (_, thunkAPI) => {
    try {
      const response = await branchAPI.fetchBranchesAPI();
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// FETCH BRANCH BY ID
export const fetchBranchById = createAsyncThunk(
  "branches/fetchBranchById",
  async (id, thunkAPI) => {
    try {
      const response = await branchAPI.fetchBranchByIdAPI(id);
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// CREATE BRANCH
export const createBranch = createAsyncThunk(
  "branches/createBranch",
  async (branchData, thunkAPI) => {
    try {
      const response = await branchAPI.createBranchesAPI(branchData);
      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// UPDATE BRANCH
export const updateBranch = createAsyncThunk(
  "branches/updateBranch",
  async ({ id, updatedFields }, thunkAPI) => {
    try {
      const response = await branchAPI.updateBranchAPI(
        id,
        updatedFields
      );

      return response.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// DELETE BRANCH
export const deleteBranch = createAsyncThunk(
  "branches/deleteBranch",
  async (id, thunkAPI) => {
    try {
      await branchAPI.deleteBranchAPI(id);
      return Number(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

// INITIAL STATE
const initialState = {
  branches: [],
  currentBranch: null,

  branchStatus: "idle",
  fetchBranchStatus: "idle",
  addBranchStatus: "idle",
  updBranchStatus: "idle",
  deleteBranchStatus: "idle",

  error: null,
};

// BRANCH SLICE
const branchSlice = createSlice({
  name: "branches",
  initialState,

  reducers: {
    clearCurrentBranch(state) {
      state.currentBranch = null;
      state.fetchBranchStatus = "idle";
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH ALL
      .addCase(fetchBranches.pending, (state) => {
        state.branchStatus = "loading";
        state.error = null;
      })

      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.branchStatus = "succeeded";
        state.branches = action.payload || [];
      })

      .addCase(fetchBranches.rejected, (state, action) => {
        state.branchStatus = "failed";
        state.error = action.payload;
      })

      // FETCH ONE
      .addCase(fetchBranchById.pending, (state) => {
        state.fetchBranchStatus = "loading";
        state.error = null;
      })

      .addCase(fetchBranchById.fulfilled, (state, action) => {
        state.fetchBranchStatus = "succeeded";
        state.currentBranch = action.payload;
      })

      .addCase(fetchBranchById.rejected, (state, action) => {
        state.fetchBranchStatus = "failed";
        state.error = action.payload;
      })

      // CREATE
      .addCase(createBranch.pending, (state) => {
        state.addBranchStatus = "loading";
        state.error = null;
      })

      .addCase(createBranch.fulfilled, (state, action) => {
        state.addBranchStatus = "succeeded";

        const newBranch = action.payload;

        if (newBranch?.id) {
          state.branches.unshift(newBranch);
        }
      })

      .addCase(createBranch.rejected, (state, action) => {
        state.addBranchStatus = "failed";
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateBranch.pending, (state) => {
        state.updBranchStatus = "loading";
        state.error = null;
      })

      .addCase(updateBranch.fulfilled, (state, action) => {
        state.updBranchStatus = "succeeded";

        const updated = action.payload;

        if (!updated) return;

        const index = state.branches.findIndex(
          (branch) => Number(branch.id) === Number(updated.id)
        );

        if (index !== -1) {
          state.branches[index] = updated;
        }

        if (
          state.currentBranch &&
          Number(state.currentBranch.id) === Number(updated.id)
        ) {
          state.currentBranch = updated;
        }
      })

      .addCase(updateBranch.rejected, (state, action) => {
        state.updBranchStatus = "failed";
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteBranch.pending, (state) => {
        state.deleteBranchStatus = "loading";
        state.error = null;
      })

      .addCase(deleteBranch.fulfilled, (state, action) => {
        state.deleteBranchStatus = "succeeded";

        const id = action.payload;

        state.branches = state.branches.filter(
          (branch) => Number(branch.id) !== id
        );

        if (
          state.currentBranch &&
          Number(state.currentBranch.id) === id
        ) {
          state.currentBranch = null;
        }
      })

      .addCase(deleteBranch.rejected, (state, action) => {
        state.deleteBranchStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearCurrentBranch } = branchSlice.actions;

export default branchSlice.reducer;
