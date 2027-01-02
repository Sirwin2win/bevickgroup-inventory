
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, CheckCircle } from "lucide-react";

import {
  fetchBooking,
  supplyBookedItem,
  fetchBookings,
} from "../features/booking/bookingSlice";

const BookingDetails = ({ id, onClose }) => {

  const dispatch = useDispatch();

  const {
    currentBooking,
    getBookingStatus,
    supplyStatus,
    error,
  } = useSelector(state => state.bookings);


  // FETCH BOOKING DETAILS
  useEffect(() => {

    if (id) {
      dispatch(fetchBooking(id));
    }

  }, [dispatch, id]);


  // MARK ITEM AS SUPPLIED
  const handleSupply = async (itemId) => {

    if (!window.confirm(
      "Are you sure this product has been supplied to the customer?"
    )) {
      return;
    }

    try {

      await dispatch(
        supplyBookedItem(itemId)
      ).unwrap();

      await dispatch(fetchBooking(id)).unwrap();

      await dispatch(fetchBookings()).unwrap();

      alert("Item supplied successfully. Order created!");

    } catch (err) {

      alert(
        typeof err === "string"
          ? err
          : "Failed to supply item."
      );

    }

  };


  if (getBookingStatus === "loading") {
    return (
      <div className="branch-modal-overlay">
        <div className="branch-modal">
          <p>Loading booking details...</p>
        </div>
      </div>
    );
  }


  if (getBookingStatus === "failed" || !currentBooking) {
    return (
      <div className="branch-modal-overlay">
        <div className="branch-modal">

          <button
            type="button"
            className="branch-modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>

          <p className="branch-error">
            {error || "Unable to load booking."}
          </p>

        </div>
      </div>
    );
  }


  return (

    <div
      className="branch-modal-overlay"
      onClick={onClose}
    >

      <div
        className="branch-modal booking-details-modal"
        onClick={e => e.stopPropagation()}
      >

        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>


        <div className="branch-modal-header">

          <h2>Booking #{currentBooking.id}</h2>

          <p>Customer: {currentBooking.customerName}</p>

          <p>Phone: {currentBooking.customerPhone}</p>

          <p>
            Overall Status:{" "}
            <strong>{currentBooking.status}</strong>
          </p>

        </div>


        <h3>Booked Products</h3>

        <div className="responsive-table-wrapper">

          <table className="responsive-table">

            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {(currentBooking.items || []).map((item, index) => (

                <tr key={item.id}>

                  <td>{index + 1}</td>

                  <td>{item.productName}</td>

                  <td>{item.quantity}</td>

                  <td>

                    <span className={
                      item.status === "supplied"
                        ? "status-badge status-success"
                        : "status-badge status-warning"
                    }>

                      {item.status}

                    </span>

                  </td>

                  <td>

                    {item.status === "supplied" ? (

                      <span className="text-green-600">
                        <CheckCircle size={18} />
                      </span>

                    ) : (

                      <button
                        type="button"
                        className="primary-btn"
                        disabled={supplyStatus === "loading"}
                        onClick={() => handleSupply(item.id)}
                      >

                        {supplyStatus === "loading"
                          ? "Processing..."
                          : "Mark Supplied"}

                      </button>

                    )}

                  </td>

                </tr>

              ))}

              {(!currentBooking.items ||
                currentBooking.items.length === 0) && (

                <tr>
                  <td colSpan="5" className="empty-table">
                    No products found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="branch-form-actions">

          <button
            type="button"
            className="branch-cancel-btn"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );

};

export default BookingDetails;
