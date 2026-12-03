// src/features/products/productSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as branchAPI from './branchApi';

// Thunks

export const fetchBranches = createAsyncThunk(
  'branches/fetchBranches',
  async (_, thunkAPI) => {
    try {
      const response = await branchAPI.fetchBranchesAPI();
      return response.data.data;  // assuming your API returns array of products
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchBranchById = createAsyncThunk(
  'branches/fetchBranchById',
  async (id, thunkAPI) => {
    try {
      const response = await branchAPI.fetchBranchByIdAPI(id);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const createBranch = createAsyncThunk(
  "branches/createBranch",
  async (branches, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await branchAPI.createBranchesAPI(branches, token);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const updateBranch = createAsyncThunk(
  'branches/updateBranch',
  async ({ id, updatedFields }, thunkAPI) => {
    try {

                  const token = localStorage.getItem('token');
            const response = await axios.put(
                `${API_URL}/${id}`,
                { updatedFields },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            return response.data;
      
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deleteBranch = createAsyncThunk(
  'branches/deleteBranch',
  async (id, thunkAPI) => {
    try {
      await branchAPI.deleteBranchAPI(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Slice

const branchSlice = createSlice({
  name: 'branches',
  initialState: {
    branches: [],
    currentBranch: null,  // for editing / viewing one
    branchStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    addBranchStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    updBranchStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    // optional non-async actions
    clearCurrentBranch(state) {
      state.currentBranch = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetch all products
      .addCase(fetchBranches.pending, (state) => {
        state.branchStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.branchStatus = 'succeeded';
        state.branches = action.payload;
      })
      .addCase(fetchBranches.rejected, (state, action) => {
        state.branchStatus = 'failed';
        state.error = action.payload;
      })

      // fetch one product
      
.addCase(fetchBranchById.pending, (state) => {
  state.fetchBranchStatus = "loading";
})

.addCase(fetchBranchById.fulfilled, (state, action) => {
  state.fetchBranchStatus = "succeeded";
  state.currentBranch = action.payload;
})

.addCase(fetchBranchById.rejected, (state, action) => {
  state.fetchBranchStatus = "failed";
  state.error = action.payload || action.error.message;
})


      // add branches
      .addCase(createBranch.pending, (state) => {
        state.addBranchStatus = 'loading';
        state.error = null;
      })
      .addCase(createBranch.fulfilled, (state, action) => {
        state.addBranchStatus = 'succeeded';
        state.branches.push(action.payload);
      })
      .addCase(createBranch.rejected, (state, action) => {
        state.addBranchStatus = 'failed';
        state.error = action.payload;
      })

      // update Category
      .addCase(updateBranch.pending, (state) => {
        state.updBranchStatus = 'loading';
        state.error = null;
      })
      .addCase(updateBranch.fulfilled, (state, action) => {
        state.updBranchStatus = 'succeeded';
        const updated = action.payload;
        const index = state.branches.findIndex(p => p.id === updated.id);
        if (index !== -1) {
          state.branches[index] = updated;
        }
        // if currentCategory is the one updated, update that too
        if (state.currentBranch && state.currentBranch.id === updated.id) {
          state.currentBranch = updated;
        }
      })
      .addCase(updateBranch.rejected, (state, action) => {
        state.updBranchStatus = 'failed';
        state.error = action.payload;
      })

      // delete Category
      .addCase(deleteBranch.pending, (state) => {
        state.branchStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteBranch.fulfilled, (state, action) => {
        state.branchStatus = 'succeeded';
        const id = action.payload;
        state.branches = state.branches.filter(p => p.id !== id);
        // clear currentCategory if it was deleted
        if (state.currentBranch && state.currentBranch.id === id) {
          state.currentBranch = null;
        }
      })
      .addCase(deleteBranch.rejected, (state, action) => {
        state.branchStatus = 'failed';
        state.error = action.payload;
      });
  }
});

export const { clearCurrentBranch } = branchSlice.actions;

export default branchSlice.reducer;
