
import React, { useState } from "react";

import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import { Plus, X } from "lucide-react";

import BookingForm from "../forms/BookingForm";
import BookingTable from "../components/BookingTable";


const TITLES = {
  all: "All Bookings",
  pending: "Pending Bookings",
  complete: "Completed Bookings",
};


const TAB_DESCRIPTIONS = {
  all: "Manage customer bookings and product supplies.",
  pending: "View bookings awaiting product supply.",
  complete: "View completed customer bookings.",
};


const Bookings = () => {

  const { pathname } = useLocation();

  const { searchTerm = "" } = useOutletContext();

  const segments = pathname.split("/").filter(Boolean);

  const currentTab = segments[segments.length - 1] || "all";

  const [showCreateModal, setShowCreateModal] = useState(false);

  const heading = TITLES[currentTab] ?? "Bookings";

  const description = TAB_DESCRIPTIONS[currentTab];


  return (

    <section className="panel page-panel">


      {/* PAGE HEADER */}
      <header className="page-heading">

        <div>

          <h2>{heading}</h2>

          <p>{description || "Manage customer bookings."}</p>

        </div>


        {currentTab === "all" && (

          <button
            type="button"
            className="primary-btn"
            onClick={() => setShowCreateModal(true)}
          >

            <Plus size={18} />

            Create New Booking

          </button>

        )}

      </header>


      {/* ALL BOOKINGS */}
      {currentTab === "all" && (

        <BookingTable searchTerm={searchTerm} />

      )}


      {/* PENDING BOOKINGS */}
      {currentTab === "pending" && (

        <BookingTable
          searchTerm={searchTerm}
          statusFilter="pending"
        />

      )}


      {/* COMPLETED BOOKINGS */}
      {currentTab === "complete" && (

        <BookingTable
          searchTerm={searchTerm}
          statusFilter="fully supplied"
        />

      )}


      {/* CREATE BOOKING MODAL */}
      {showCreateModal && (

        <div
          className="branch-modal-overlay"
          onClick={() => setShowCreateModal(false)}
        >

          <div
            className="branch-modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              type="button"
              className="branch-modal-close"
              onClick={() => setShowCreateModal(false)}
              aria-label="Close modal"
            >

              <X size={20} />

            </button>


            <BookingForm
              onClose={() => setShowCreateModal(false)}
            />

          </div>

        </div>

      )}

    </section>

  );

};

export default Bookings;
