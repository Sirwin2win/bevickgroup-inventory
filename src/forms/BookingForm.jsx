
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Trash2 } from "lucide-react";

import {
  addBooking,
  updateBooking,
  fetchBooking,
  clearCurrentBooking,
} from "../features/booking/bookingSlice";

const API_URL = "https://api2.buywaterh2o.com/api";

const BookingForm = ({ bookingId = null, onClose }) => {

  const dispatch = useDispatch();

  const {
    currentBooking,
    addStatus,
    updateBookingStatus,
    getBookingStatus,
    error,
  } = useSelector(state => state.bookings);

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [customerId, setCustomerId] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [items, setItems] = useState([]);

  const [loadingData, setLoadingData] = useState(true);
  const [formError, setFormError] = useState("");

  const isEditing = Boolean(bookingId);

  const submitting =
    addStatus === "loading" ||
    updateBookingStatus === "loading";


  // ==========================================
  // FETCH CUSTOMERS AND PRODUCTS
  // ==========================================
  useEffect(() => {

    const fetchFormData = async () => {

      try {

        setLoadingData(true);

        const token = localStorage.getItem("token");

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [customerResponse, productResponse] =
          await Promise.all([

            axios.get(`${API_URL}/inCustomers`, { headers }),

            axios.get(`${API_URL}/inProducts`, { headers }),

          ]);

        setCustomers(customerResponse.data.data || []);
        setProducts(productResponse.data.data || []);

      } catch (err) {

        console.error("Booking form data error:", err);

        setFormError(
          "Unable to load customers and products."
        );

      } finally {

        setLoadingData(false);

      }
    };

    fetchFormData();

  }, []);


  // ==========================================
  // FETCH EXISTING BOOKING
  // ==========================================
  useEffect(() => {

    if (bookingId) {
      dispatch(fetchBooking(bookingId));
    } else {
      dispatch(clearCurrentBooking());
    }

    return () => {
      dispatch(clearCurrentBooking());
    };

  }, [dispatch, bookingId]);


  // ==========================================
  // POPULATE EDIT FORM
  // ==========================================
  useEffect(() => {

    if (
      bookingId &&
      currentBooking &&
      String(currentBooking.id) === String(bookingId)
    ) {

      setCustomerId(String(currentBooking.customerId));

      setItems(
        (currentBooking.items || []).map(item => ({
          productId: Number(item.productId),
          productName: item.productName,
          quantity: Number(item.quantity),
        }))
      );

    }

  }, [currentBooking, bookingId]);


  // ==========================================
  // SEARCH PRODUCTS
  // ==========================================
  const filteredProducts = products.filter(product => {

    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return String(product.name || "")
      .toLowerCase()
      .includes(search);

  });


  // ==========================================
  // ADD PRODUCT
  // ==========================================
  const handleAddProduct = () => {

    setFormError("");

    if (!selectedProduct) {
      setFormError("Please select a product.");
      return;
    }

    const product = products.find(
      p => String(p.id) === String(selectedProduct)
    );

    if (!product) return;

    const qty = Number(quantity);

    if (!Number.isSafeInteger(qty) || qty <= 0) {
      setFormError("Enter a valid quantity.");
      return;
    }

    const alreadyAdded = items.some(
      item => String(item.productId) === String(product.id)
    );

    if (alreadyAdded) {
      setFormError("This product has already been added.");
      return;
    }

    setItems(prev => [
      ...prev,
      {
        productId: Number(product.id),
        productName: product.name,
        quantity: qty,
      },
    ]);

    setSelectedProduct("");
    setSearchTerm("");
    setQuantity(1);

  };


  // ==========================================
  // REMOVE PRODUCT
  // ==========================================
  const handleRemoveProduct = (productId) => {

    setItems(prev =>
      prev.filter(
        item => String(item.productId) !== String(productId)
      )
    );

  };


  // ==========================================
  // UPDATE PRODUCT QUANTITY
  // ==========================================
  const handleQuantityChange = (productId, value) => {

    const qty = Number(value);

    setItems(prev =>
      prev.map(item =>
        String(item.productId) === String(productId)
          ? { ...item, quantity: value === "" ? "" : qty }
          : item
      )
    );

  };


  // ==========================================
  // SUBMIT BOOKING
  // ==========================================
  const handleSubmit = async (e) => {

    e.preventDefault();

    setFormError("");

    if (!customerId) {
      setFormError("Please select a customer.");
      return;
    }

    if (!items.length) {
      setFormError("Please add at least one product.");
      return;
    }

    const invalidItems = items.some(item =>
      !Number.isSafeInteger(Number(item.quantity)) ||
      Number(item.quantity) <= 0
    );

    if (invalidItems) {
      setFormError("All product quantities must be valid.");
      return;
    }

    const bookingData = {
      customerId: Number(customerId),

      items: items.map(item => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity),
      })),
    };

    try {

      if (isEditing) {

        await dispatch(
          updateBooking({
            id: bookingId,
            updatedFields: bookingData,
          })
        ).unwrap();

        alert("Booking updated successfully!");

      } else {

        await dispatch(
          addBooking(bookingData)
        ).unwrap();

        alert("Booking created successfully!");

      }

      onClose();

    } catch (err) {

      setFormError(
        typeof err === "string"
          ? err
          : "Unable to save booking."
      );

    }

  };


  // ==========================================
  // RENDER
  // ==========================================
  if (loadingData || (isEditing && getBookingStatus === "loading")) {
    return <p className="branch-loading">Loading booking information...</p>;
  }

  if (isEditing && getBookingStatus === "failed") {
    return <p className="branch-error">{error || "Unable to load booking."}</p>;
  }

  return (

    <div className="booking-form-container">

      <div className="branch-modal-header">

        <h2>
          {isEditing ? "Edit Booking" : "Create New Booking"}
        </h2>

        <p>
          Select a customer and add the products they booked.
        </p>

      </div>


      <form onSubmit={handleSubmit} className="branch-edit-form">

        {/* CUSTOMER */}
        <div className="branch-form-group">

          <label>Select Customer</label>

          <select
            value={customerId}
            onChange={e => setCustomerId(e.target.value)}
            required
          >

            <option value="">Choose customer</option>

            {customers.map(customer => (

              <option key={customer.id} value={customer.id}>
                {customer.name} - {customer.phone}
              </option>

            ))}

          </select>

        </div>


        {/* PRODUCT SEARCH */}
        <div className="branch-form-group">

          <label>Search Product</label>

          <input
            type="text"
            placeholder="Search product name..."
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setSelectedProduct("");
            }}
          />

        </div>


        {/* PRODUCT SELECT */}
        <div className="branch-form-group">

          <label>Select Product</label>

          <select
            value={selectedProduct}
            onChange={e => setSelectedProduct(e.target.value)}
          >

            <option value="">Choose product</option>

            {filteredProducts.map(product => (

              <option key={product.id} value={product.id}>
                {product.name}
              </option>

            ))}

          </select>

        </div>


        {/* QUANTITY */}
        <div className="branch-form-group">

          <label>Quantity</label>

          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />

        </div>


        {/* ADD PRODUCT BUTTON */}
        <button
          type="button"
          className="primary-btn"
          onClick={handleAddProduct}
        >
          <Plus size={18} />
          Add Product
        </button>


        {/* SELECTED PRODUCTS */}
        <div className="booking-selected-items">

          <h3>Selected Products ({items.length})</h3>

          {items.length === 0 ? (

            <p>No products added yet.</p>

          ) : (

            <div className="responsive-table-wrapper">

              <table className="responsive-table">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {items.map((item, index) => (

                    <tr key={item.productId}>

                      <td>{index + 1}</td>

                      <td>{item.productName}</td>

                      <td>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={item.quantity}
                          onChange={e =>
                            handleQuantityChange(
                              item.productId,
                              e.target.value
                            )
                          }
                          style={{ width: "80px" }}
                        />
                      </td>

                      <td>
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveProduct(item.productId)
                          }
                          title="Remove product"
                        >
                          <Trash2 className="text-red-500" size={18} />
                        </button>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>


        {/* ERROR */}
        {(formError || error) && (
          <p className="branch-error">
            {formError || error}
          </p>
        )}


        {/* ACTIONS */}
        <div className="branch-form-actions">

          <button
            type="button"
            className="branch-cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="branch-update-btn"
            disabled={submitting}
          >
            {submitting
              ? "Saving..."
              : isEditing
                ? "Update Booking"
                : "Create Booking"}
          </button>

        </div>

      </form>

    </div>
  );

};

export default BookingForm;
