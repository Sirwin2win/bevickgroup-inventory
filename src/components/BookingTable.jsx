
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Eye,
  Pencil,
  Trash,
  RefreshCw
} from "lucide-react";

import {
  fetchBookings,
  deleteBooking,
} from "../features/booking/bookingSlice";

import BookingForm from "../forms/BookingForm";
import BookingDetails from "./BookingDetails";


const BookingTable = ({
  searchTerm = "",
  statusFilter = ""
}) => {

  const dispatch = useDispatch();

  const {
    bookings = [],
    getStatus,
    deleteStatus,
    error,
  } = useSelector(state => state.bookings);


  // MODAL STATES
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [selectedBookingId, setSelectedBookingId] = useState(null);


  // ==========================================
  // FETCH BOOKINGS
  // ==========================================
  useEffect(() => {

    if (getStatus === "idle") {
      dispatch(fetchBookings());
    }

  }, [dispatch, getStatus]);


  // ==========================================
  // SEARCH AND FILTER BOOKINGS
  // ==========================================
  const filteredBookings = bookings.filter(booking => {

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch = !search || [

      booking.customerName,
      booking.customerPhone,
      booking.status,
      String(booking.id),

    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );


    const matchesStatus =
      !statusFilter || booking.status === statusFilter;


    return matchesSearch && matchesStatus;

  });


  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================
  const handleEdit = (id) => {

    setSelectedBookingId(id);
    setShowEditModal(true);

  };


  // ==========================================
  // OPEN BOOKING DETAILS
  // ==========================================
  const handleView = (id) => {

    setSelectedBookingId(id);
    setShowDetailsModal(true);

  };


  // ==========================================
  // CLOSE MODALS
  // ==========================================
  const handleCloseModal = () => {

    setShowEditModal(false);
    setShowDetailsModal(false);

    setSelectedBookingId(null);

  };


  // ==========================================
  // DELETE BOOKING
  // ==========================================
  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmed) return;

    try {

      await dispatch(deleteBooking(id)).unwrap();

      alert("Booking deleted successfully!");

    } catch (err) {

      alert(
        typeof err === "string"
          ? err
          : err?.message || "Failed to delete booking."
      );

    }

  };


  // ==========================================
  // REFRESH BOOKINGS
  // ==========================================
  const handleRefresh = () => {

    dispatch(fetchBookings());

  };


  // ==========================================
  // LOADING STATE
  // ==========================================
  if (getStatus === "loading") {

    return (
      <div className="booking-loading">
        <p>Loading bookings...</p>
      </div>
    );

  }


  // ==========================================
  // ERROR STATE
  // ==========================================
  if (getStatus === "failed") {

    return (

      <div className="booking-error">

        <p>
          {typeof error === "string"
            ? error
            : error?.message || "Failed to load bookings."}
        </p>

        <button
          type="button"
          className="primary-btn"
          onClick={handleRefresh}
        >
          <RefreshCw size={16} />
          Retry
        </button>

      </div>

    );

  }


  // ==========================================
  // RENDER TABLE
  // ==========================================
  return (

    <div className="responsive-table-container">


      {/* TABLE HEADER */}
      <div className="table-heading">

        <div>

          <h2>Booking Management</h2>

          <p>
            Manage customer bookings and product supplies.
          </p>

        </div>


        <div className="flex items-center gap-3">

          <span className="table-count">

            {filteredBookings.length} of {bookings.length} Bookings

          </span>


          <button
            type="button"
            onClick={handleRefresh}
            title="Refresh bookings"
          >
            <RefreshCw size={18} />
          </button>

        </div>

      </div>


      {/* BOOKINGS TABLE */}
      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>

            <tr>

              <th>#</th>

              <th>Booking ID</th>

              <th>Customer</th>

              <th>Phone</th>

              <th>Total Products</th>

              <th>Supplied</th>

              <th>Status</th>

              <th>Date Created</th>

              <th>Action</th>

            </tr>

          </thead>


          <tbody>

            {filteredBookings.length > 0 ? (

              filteredBookings.map((booking, index) => {

                const totalItems = Number(booking.totalItems || 0);

                const suppliedItems = Number(
                  booking.suppliedItems || 0
                );


                return (

                  <tr key={booking.id}>

                    {/* SERIAL NUMBER */}
                    <td>{index + 1}</td>


                    {/* BOOKING ID */}
                    <td>
                      #{booking.id}
                    </td>


                    {/* CUSTOMER */}
                    <td>

                      <div className="table-user">

                        <div className="user-avatar">

                          {booking.customerName
                            ?.charAt(0)
                            .toUpperCase() || "C"}

                        </div>

                        <span>
                          {booking.customerName || "Unknown Customer"}
                        </span>

                      </div>

                    </td>


                    {/* PHONE */}
                    <td>
                      {booking.customerPhone || "N/A"}
                    </td>


                    {/* TOTAL PRODUCTS */}
                    <td>
                      {totalItems}
                    </td>


                    {/* SUPPLIED PRODUCTS */}
                    <td>

                      <span>
                        {suppliedItems} / {totalItems}
                      </span>

                    </td>


                    {/* BOOKING STATUS */}
                    <td>

                      <span
                        className={

                          booking.status === "fully supplied"
                            ? "status-badge status-success"

                            : booking.status === "partially supplied"
                              ? "status-badge status-info"

                              : "status-badge status-warning"

                        }
                      >

                        {booking.status || "pending"}

                      </span>

                    </td>


                    {/* DATE CREATED */}
                    <td>

                      {booking.created_at
                        ? new Date(
                            booking.created_at
                          ).toLocaleDateString()
                        : "N/A"}

                    </td>


                    {/* ACTIONS */}
                    <td>

                      <div className="flex items-center gap-2">

                        {/* VIEW */}
                        <button
                          type="button"
                          onClick={() => handleView(booking.id)}
                          title="View Booking"
                        >

                          <Eye className="inline-block size-5 text-blue-500" />

                        </button>


                        {/* EDIT */}
                        <button
                          type="button"
                          onClick={() => handleEdit(booking.id)}
                          disabled={booking.status !== "pending"}
                          title="Edit Booking"
                        >

                          <Pencil className="inline-block size-5 text-orange-300" />

                        </button>


                        {/* DELETE */}
                        <button
                          type="button"
                          onClick={() => handleDelete(booking.id)}
                          disabled={
                            deleteStatus === "loading" ||
                            booking.status !== "pending"
                          }
                          title="Delete Booking"
                        >

                          <Trash className="inline-block size-5 text-red-500" />

                        </button>

                      </div>

                    </td>

                  </tr>

                );

              })

            ) : (

              <tr>

                <td colSpan="9" className="empty-table">

                  {searchTerm

                    ? `No bookings found matching "${searchTerm}".`

                    : statusFilter
                      ? `No ${statusFilter} bookings found.`
                      : "No bookings found."

                  }

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      {/* ======================================
          EDIT BOOKING MODAL
      ====================================== */}
      {showEditModal && (

        <div
          className="branch-modal-overlay"
          onClick={handleCloseModal}
        >

          <div
            className="branch-modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              type="button"
              className="branch-modal-close"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              &times;
            </button>


            <BookingForm
              bookingId={selectedBookingId}
              onClose={handleCloseModal}
            />

          </div>

        </div>

      )}


      {/* ======================================
          BOOKING DETAILS MODAL
      ====================================== */}
      {showDetailsModal && (

        <BookingDetails
          id={selectedBookingId}
          onClose={handleCloseModal}
        />

      )}

    </div>

  );

};


export default BookingTable;
