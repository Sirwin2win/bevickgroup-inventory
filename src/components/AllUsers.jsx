
import React, { useEffect, useState } from "react";

import {
  fetchUsers,
  updateUserStatus,
  fetchRoles,
  updateRole
} from "../features/auth/authSlice";

import { useDispatch, useSelector } from "react-redux";

const AllUsers = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const [updatingId, setUpdatingId] = useState(null);
  const [updatingRoleId, setUpdatingRoleId] = useState(null);

  const [updateError, setUpdateError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    users = [],
    usersStatus,
    error,
    roles = [],
    rolesStatus,
    token
  } = useSelector(state => state.auth);

  useEffect(() => {
    if (token && (usersStatus === "idle" || usersStatus === "failed")) {
      dispatch(fetchUsers());
    }
  }, [dispatch, token, usersStatus]);

  useEffect(() => {
    if (token && (rolesStatus === "idle" || rolesStatus === "failed")) {
      dispatch(fetchRoles());
    }
  }, [dispatch, token, rolesStatus]);

  // SEARCH USERS
  const filteredUsers = users.filter(user => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    const roleName =
      user.roles?.map(role => role.name).join(" ") ||
      user.role?.name ||
      "";

    return [
      user.name,
      user.email,
      user.status,
      roleName
    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );
  });

  // UPDATE USER STATUS
  const handleStatusChange = async (user) => {
    setUpdateError("");
    setSuccessMessage("");

    const newStatus =
      user.status?.toLowerCase() === "active"
        ? "inactive"
        : "active";

    try {
      setUpdatingId(user.id);

      await dispatch(updateUserStatus({
        id: user.id,
        status: newStatus
      })).unwrap();

      setSuccessMessage(
        `${user.name}'s status updated to ${newStatus}.`
      );

      await dispatch(fetchUsers());

    } catch (err) {
      setUpdateError(
        err?.message || err || "Unable to update user status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // UPDATE USER ROLE
  const handleRoleChange = async (user, newRoleId) => {
    if (
      !newRoleId ||
      String(newRoleId) === String(user.role?.id || user.role)
    ) {
      return;
    }

    setUpdateError("");
    setSuccessMessage("");

    try {
      setUpdatingRoleId(user.id);

      await dispatch(updateRole({
        id: user.id,
        role: newRoleId
      })).unwrap();

      setSuccessMessage(
        `${user.name}'s role updated successfully.`
      );

      await dispatch(fetchUsers());

    } catch (err) {
      setUpdateError(
        err?.message || err || "Unable to update user role."
      );
    } finally {
      setUpdatingRoleId(null);
    }
  };

  // LOADING
  if (usersStatus === "loading") {
    return <p>Loading Users...</p>;
  }

  // ERROR
  if (usersStatus === "failed" && users.length === 0) {
    return (
      <div className="role-error">
        {error?.message || error || "Unable to load users."}

        <button onClick={() => dispatch(fetchUsers())}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Users Management</h2>
          <p>Manage users, permissions and account status.</p>
        </div>

        <span className="table-count">
          {filteredUsers.length} of {users.length} Users
        </span>
      </div>

      {successMessage && (
        <div className="table-success-message">
          {successMessage}
        </div>
      )}

      {updateError && (
        <div className="table-error-message">
          {updateError}
        </div>
      )}

      {rolesStatus === "failed" && (
        <div className="table-error-message">
          Unable to load available roles.

          <button onClick={() => dispatch(fetchRoles())}>
            Retry
          </button>
        </div>
      )}

      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Email Address</th>
              <th>Assigned Role</th>
              <th>Account Status</th>
              <th>Change Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.length > 0 ? (

              filteredUsers.map((user, index) => {

                const isActive =
                  user.status?.toLowerCase() === "active";

                const isUpdating =
                  updatingId === user.id;

                const isUpdatingRole =
                  updatingRoleId === user.id;

                const currentRoleId =
                  user.role?.id || user.role || "";

                return (
                  <tr key={user.id}>

                    <td>{index + 1}</td>

                    <td>
                      <div className="table-user">

                        <div className="user-avatar">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>

                        <span>{user.name}</span>

                      </div>
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span className="role-badge">
                        {user.roles?.[0]?.name || "No Role"}
                      </span>
                    </td>

                    <td>
                      <span className={
                        isActive
                          ? "user-status active-status"
                          : "user-status inactive-status"
                      }>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="role-select"
                        value={currentRoleId}
                        disabled={
                          isUpdatingRole ||
                          rolesStatus !== "succeeded"
                        }
                        onChange={(e) =>
                          handleRoleChange(user, e.target.value)
                        }
                      >

                        <option value="" disabled>
                          Select Role
                        </option>

                        {roles.map(role => (
                          <option
                            key={role.id}
                            value={role.id}
                          >
                            {role.name}
                          </option>
                        ))}

                      </select>

                      {isUpdatingRole && (
                        <small className="role-updating">
                          Updating...
                        </small>
                      )}
                    </td>

                    <td>
                      <button
                        type="button"
                        className={
                          isActive
                            ? "table-action deactivate-action"
                            : "table-action activate-action"
                        }
                        onClick={() => handleStatusChange(user)}
                        disabled={
                          updatingId !== null ||
                          updatingRoleId !== null
                        }
                      >
                        {isUpdating
                          ? "Updating..."
                          : isActive
                            ? "Deactivate"
                            : "Activate"}
                      </button>
                    </td>

                  </tr>
                );
              })

            ) : (

              <tr>
                <td colSpan="7" className="empty-table">
                  {searchTerm
                    ? `No users found matching "${searchTerm}".`
                    : "No users found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AllUsers;
