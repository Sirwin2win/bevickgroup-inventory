
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, Trash } from "lucide-react";

import {
  deleteCustomer,
  fetchCustomers,
} from "../features/customer/customerSlice";

import EditCustomerForm from "../forms/EditCustomerForm";

const CustomerTable = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const {
    customers = [],
    getStatus,
    status: deleteStatus,
    error,
  } = useSelector(state => state.customers);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  useEffect(() => {
    if (getStatus === "idle") {
      dispatch(fetchCustomers());
    }
  }, [dispatch, getStatus]);

  // SEARCH CUSTOMERS
  const filteredCustomers = customers.filter(customer => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return [
      customer.name,
      customer.phone
    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );
  });

  // EDIT CUSTOMER
  const handleEdit = (id) => {
    setSelectedCustomerId(id);
    setShowEditModal(true);
  };

  // CLOSE EDIT MODAL
  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedCustomerId(null);
  };

  // DELETE CUSTOMER
  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to delete this customer?")
    ) {
      try {
        await dispatch(deleteCustomer(id)).unwrap();
      } catch (err) {
        alert(
          typeof err === "string"
            ? err
            : "Failed to delete customer."
        );
      }
    }
  };

  // LOADING STATE
  if (getStatus === "loading") {
    return <p>Loading Customers...</p>;
  }

  // ERROR STATE
  if (getStatus === "failed") {
    return (
      <p>
        Error: {typeof error === "string" ? error : error?.message}
      </p>
    );
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Customer Management</h2>
          <p>Manage customers.</p>
        </div>

        <span className="table-count">
          {filteredCustomers.length} of {customers.length} Customers
        </span>
      </div>

      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Customer Name</th>
              <th>Phone Number</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredCustomers.length > 0 ? (

              filteredCustomers.map((customer, index) => (
                <tr key={customer.id}>

                  <td>{index + 1}</td>

                  <td>
                    <div className="table-user">

                      <div className="user-avatar">
                        {customer.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{customer.name}</span>

                    </div>
                  </td>

                  <td>
                    {customer.phone || "No phone number"}
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(customer.id)}
                      title="Edit Customer"
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    {" | "}

                    <button
                      type="button"
                      onClick={() => handleDelete(customer.id)}
                      disabled={deleteStatus === "loading"}
                      title="Delete Customer"
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>

                </tr>
              ))

            ) : (

              <tr>
                <td colSpan="4" className="empty-table">
                  {searchTerm
                    ? `No customers found matching "${searchTerm}".`
                    : "No customers found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* EDIT CUSTOMER MODAL */}
      {showEditModal && (
        <EditCustomerForm
          id={selectedCustomerId}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
};

export default CustomerTable;
