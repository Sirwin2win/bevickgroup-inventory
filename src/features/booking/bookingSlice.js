
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as bookingAPI from "./bookingApi";

const getToken = () => localStorage.getItem("token");


// ==========================================
// FETCH ALL BOOKINGS
// ==========================================
export const fetchBookings = createAsyncThunk(
  "bookings/fetchBookings",
  async (_, thunkAPI) => {
    try {
      const response = await bookingAPI.fetchBookingsAPI(getToken());
      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// FETCH SINGLE BOOKING
// ==========================================
export const fetchBooking = createAsyncThunk(
  "bookings/fetchBooking",
  async (id, thunkAPI) => {
    try {
      const response = await bookingAPI.fetchBookingByIdAPI(
        id,
        getToken()
      );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// CREATE BOOKING
// ==========================================
export const addBooking = createAsyncThunk(
  "bookings/addBooking",
  async (booking, thunkAPI) => {
    try {
      const response = await bookingAPI.createBookingAPI(
        booking,
        getToken()
      );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// UPDATE BOOKING
// ==========================================
export const updateBooking = createAsyncThunk(
  "bookings/updateBooking",
  async ({ id, updatedFields }, thunkAPI) => {
    try {
      const response = await bookingAPI.updateBookingAPI(
        id,
        updatedFields,
        getToken()
      );

      return response.data.data;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// DELETE BOOKING
// ==========================================
export const deleteBooking = createAsyncThunk(
  "bookings/deleteBooking",
  async (id, thunkAPI) => {
    try {
      await bookingAPI.deleteBookingAPI(id, getToken());

      return id;

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// SUPPLY BOOKED ITEM
// ==========================================
export const supplyBookedItem = createAsyncThunk(
  "bookings/supplyBookedItem",
  async (itemId, thunkAPI) => {
    try {
      const response = await bookingAPI.supplyBookedItemAPI(
        itemId,
        getToken()
      );

      return {
        itemId,
        data: response.data.data,
      };

    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);


// ==========================================
// BOOKING SLICE
// ==========================================
const bookingSlice = createSlice({

  name: "bookings",

  initialState: {
    bookings: [],
    currentBooking: null,

    addStatus: "idle",
    getStatus: "idle",
    getBookingStatus: "idle",
    updateBookingStatus: "idle",
    deleteStatus: "idle",
    supplyStatus: "idle",

    error: null,
  },

  reducers: {

    clearCurrentBooking(state) {
      state.currentBooking = null;
    },

    resetBookingStatus(state) {
      state.addStatus = "idle";
      state.updateBookingStatus = "idle";
      state.supplyStatus = "idle";
      state.error = null;
    },

  },

  extraReducers: (builder) => {

    builder

      // FETCH ALL BOOKINGS
      .addCase(fetchBookings.pending, (state) => {
        state.getStatus = "loading";
        state.error = null;
      })

      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.getStatus = "succeeded";
        state.bookings = action.payload;
      })

      .addCase(fetchBookings.rejected, (state, action) => {
        state.getStatus = "failed";
        state.error = action.payload;
      })


      // FETCH SINGLE BOOKING
      .addCase(fetchBooking.pending, (state) => {
        state.getBookingStatus = "loading";
        state.error = null;
      })

      .addCase(fetchBooking.fulfilled, (state, action) => {
        state.getBookingStatus = "succeeded";
        state.currentBooking = action.payload;
      })

      .addCase(fetchBooking.rejected, (state, action) => {
        state.getBookingStatus = "failed";
        state.error = action.payload;
      })


      // CREATE BOOKING
      .addCase(addBooking.pending, (state) => {
        state.addStatus = "loading";
        state.error = null;
      })

      .addCase(addBooking.fulfilled, (state, action) => {
        state.addStatus = "succeeded";
        state.bookings.unshift(action.payload);
      })

      .addCase(addBooking.rejected, (state, action) => {
        state.addStatus = "failed";
        state.error = action.payload;
      })


      // UPDATE BOOKING
      .addCase(updateBooking.pending, (state) => {
        state.updateBookingStatus = "loading";
        state.error = null;
      })

      .addCase(updateBooking.fulfilled, (state, action) => {
        state.updateBookingStatus = "succeeded";

        const index = state.bookings.findIndex(
          booking => String(booking.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.bookings[index] = action.payload;
        }

        state.currentBooking = action.payload;
      })

      .addCase(updateBooking.rejected, (state, action) => {
        state.updateBookingStatus = "failed";
        state.error = action.payload;
      })


      // DELETE BOOKING
      .addCase(deleteBooking.pending, (state) => {
        state.deleteStatus = "loading";
        state.error = null;
      })

      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.deleteStatus = "succeeded";

        state.bookings = state.bookings.filter(
          booking => String(booking.id) !== String(action.payload)
        );

        if (
          state.currentBooking &&
          String(state.currentBooking.id) === String(action.payload)
        ) {
          state.currentBooking = null;
        }
      })

      .addCase(deleteBooking.rejected, (state, action) => {
        state.deleteStatus = "failed";
        state.error = action.payload;
      })


      // SUPPLY BOOKED ITEM
      .addCase(supplyBookedItem.pending, (state) => {
        state.supplyStatus = "loading";
        state.error = null;
      })

      .addCase(supplyBookedItem.fulfilled, (state, action) => {
        state.supplyStatus = "succeeded";
      })

      .addCase(supplyBookedItem.rejected, (state, action) => {
        state.supplyStatus = "failed";
        state.error = action.payload;
      });

  },

});

export const {
  clearCurrentBooking,
  resetBookingStatus,
} = bookingSlice.actions;

export default bookingSlice.reducer;
