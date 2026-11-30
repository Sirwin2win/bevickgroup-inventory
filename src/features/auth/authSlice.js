
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_URL = "https://api2.buywaterh2o.com/api/inAuth";


// ==========================================
// INITIAL USER FROM LOCAL STORAGE
// ==========================================
const getInitialUser = () => {
  if (typeof localStorage === "undefined") return null;

  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return null;
    }

    return {
      id: decoded.id,
      email: decoded.email,
      roles: decoded.roles || (decoded.role ? [decoded.role] : []),
      token,
    };
  } catch (err) {
    console.error("Invalid token:", err);
    localStorage.removeItem("token");
    return null;
  }
};
// ==========================================
// FETCH ALL USERS (ADMIN ONLY)
// ==========================================
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.users;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);


// ==========================================
// FETCH ALL USERS (ADMIN ONLY)
// ==========================================
export const fetchPermissions = createAsyncThunk(
  "auth/fetchPermissions",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      // Check if token exists
      if (!token) {
        return thunkAPI.rejectWithValue({
          message: "Authentication required. Please log in again."
        });
      }

      const response = await axios.get(
        `${API_URL}/permissions`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data.permissions;

    } catch (err) {
      console.error(
        "Fetch permissions error:",
        err.response?.data || err.message
      );

      return thunkAPI.rejectWithValue({
        message:
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch permissions"
      });
    }
  }
);



// ==========================================
// FETCH ALL ROLES (ADMIN ONLY)
// ==========================================
export const fetchRoles = createAsyncThunk(
  "auth/fetchRoles",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/roles`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.roles;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);



// ==========================================
// FETCH ALL ROLE PERMISSIONS (ADMIN ONLY)
// ==========================================
export const fetchRolePermissions = createAsyncThunk(
  "auth/fetchRolePermissions",
  async (roleId, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/roles/${roleId}/permissions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.permissions;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);



// ==========================================
// ASSIGN PERMISSIONS TO ROLE
// ==========================================

export const assignRolePermissions = createAsyncThunk(
    "auth/assignRolePermissions",
    async ({ roleId, permissionIds }, thunkAPI) => {

        try {
            const token = localStorage.getItem("token");

            const response = await axios.put(
                `${API_URL}/roles/${roleId}/permissions`,
                { permissionIds },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            return response.data;

        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);


// ==========================================
// DELETE USER ACCOUNT
// ==========================================
export const deleteMe = createAsyncThunk(
  "users/deleteMe",
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);

export const updateRole = createAsyncThunk(
    'auth/updateRole',
    async ({ id, role }, thunkAPI) => {

        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(
                `${API_URL}/users/${id}/role`,
                { role },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);


export const updateUserStatus = createAsyncThunk(
    'auth/updateUserStatus',
    async ({ id, status }, thunkAPI) => {

        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(
                `${API_URL}/users/${id}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data || err.message
            );
        }
    }
);


// ==========================================
// REGISTER
// ==========================================
export const register = createAsyncThunk(
  "auth/register",
  async ({ name, email, password, phone }, thunkAPI) => {
    try {
      const response = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password,
        phone,
      });

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Something went wrong",
        }
      );
    }
  }
);


// ==========================================
// LOGIN
// ==========================================
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);

      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || {
          message: "Something went wrong. Please try again.",
        }
      );
    }
  }
);


// ==========================================
// LOGOUT
// ==========================================
export const logout = createAsyncThunk(
  "auth/logout",
  async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
);


// ==========================================
// AUTH SLICE
// ==========================================
const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: getInitialUser(),

    token:
        typeof localStorage !== "undefined"
            ? localStorage.getItem("token")
            : null,

    // User records
    users: [],
    usersStatus: "idle",
    usersError: null,

    // Authentication
    loginStatus: "idle",
    loginError: null,
    initialized: true,

    // Other existing states
    RegStatus: "idle",
    PermStatus: "idle",
    error: null,
    permissions: [],
    rolesPerm: [],
    roles: [],
    rolesStatus: "idle",
    assignStatus: "idle",
    rolesPermStatus: "idle",
    assignSuccess: false,
    updateStatus: "idle",

    // Other operation statuses
    updateRoleStatus: "idle",
    deleteStatus: "idle",
},

  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.initialized = true;
    },
  },

  
extraReducers: (builder) => {
    builder

        // ==========================================
        // FETCH USERS
        // ==========================================
        .addCase(fetchUsers.pending, (state) => {
            state.usersStatus = "loading";
            state.usersError = null;
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.usersStatus = "succeeded";
            state.users = action.payload || [];
            state.usersError = null;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.usersStatus = "failed";
            state.usersError =
                action.payload || action.error.message || "Unable to fetch users";
        })


        // ==========================================
        // FETCH PERMISSIONS
        // ==========================================
        .addCase(fetchPermissions.pending, (state) => {
            state.PermStatus = "loading";
            state.error = null;
        })
        .addCase(fetchPermissions.fulfilled, (state, action) => {
            state.PermStatus = "succeeded";
            state.permissions = action.payload || [];
        })
        .addCase(fetchPermissions.rejected, (state, action) => {
            state.PermStatus = "failed";
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // FETCH ROLE PERMISSIONS
        // ==========================================
        .addCase(fetchRolePermissions.pending, (state) => {
            state.rolesPermStatus = "loading";
            state.error = null;
        })
        .addCase(fetchRolePermissions.fulfilled, (state, action) => {
            state.rolesPermStatus = "succeeded";
            state.rolesPerm = action.payload || [];
        })
        .addCase(fetchRolePermissions.rejected, (state, action) => {
            state.rolesPermStatus = "failed";
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // FETCH ROLES
        // ==========================================
        .addCase(fetchRoles.pending, (state) => {
            state.rolesStatus = "loading";
            state.error = null;
        })
        .addCase(fetchRoles.fulfilled, (state, action) => {
            state.rolesStatus = "succeeded";
            state.roles = action.payload || [];
        })
        .addCase(fetchRoles.rejected, (state, action) => {
            state.rolesStatus = "failed";
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // ASSIGN PERMISSIONS TO ROLE
        // ==========================================
        .addCase(assignRolePermissions.pending, (state) => {
            state.assignStatus = "loading";
            state.assignSuccess = false;
            state.error = null;
        })
        .addCase(assignRolePermissions.fulfilled, (state, action) => {
            state.assignStatus = "succeeded";
            state.assignSuccess = action.payload ?? true;
        })
        .addCase(assignRolePermissions.rejected, (state, action) => {
            state.assignStatus = "failed";
            state.assignSuccess = false;
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // UPDATE USER ROLE
        // ==========================================
        .addCase(updateRole.pending, (state) => {
            state.updateRoleStatus = "loading";
            state.error = null;
        })
        .addCase(updateRole.fulfilled, (state, action) => {
            state.updateRoleStatus = "succeeded";

            const updatedUser = action.payload?.user || action.payload;

            if (updatedUser?.id != null) {
                const index = state.users.findIndex(
                    user => String(user.id) === String(updatedUser.id)
                );

                if (index !== -1) {
                    state.users[index] = {
                        ...state.users[index],
                        ...updatedUser,
                    };
                }
            }
        })
        .addCase(updateRole.rejected, (state, action) => {
            state.updateRoleStatus = "failed";
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // UPDATE USER ACCOUNT STATUS
        // ==========================================
        .addCase(updateUserStatus.pending, (state) => {
            state.updateStatus = "loading";
            state.error = null;
        })
        .addCase(updateUserStatus.fulfilled, (state, action) => {
            state.updateStatus = "succeeded";

            const updatedUser = action.payload?.user || action.payload;

            if (updatedUser?.id != null) {
                const index = state.users.findIndex(
                    user => String(user.id) === String(updatedUser.id)
                );

                if (index !== -1) {
                    state.users[index] = {
                        ...state.users[index],
                        ...updatedUser,
                    };
                }
            }
        })
        .addCase(updateUserStatus.rejected, (state, action) => {
            state.updateStatus = "failed";
            state.error = action.payload || action.error.message;
        })


        // ==========================================
        // REGISTER
        // ==========================================
        .addCase(register.pending, (state) => {
            state.RegStatus = "loading";
            state.error = null;
        })
        .addCase(register.fulfilled, (state) => {
            state.RegStatus = "succeeded";
        })
        .addCase(register.rejected, (state, action) => {
            state.RegStatus = "failed";
            state.error =
                action.payload?.message ||
                action.payload ||
                action.error.message ||
                "Registration failed";
        })


        // ==========================================
        // LOGIN
        // ==========================================
        .addCase(login.pending, (state) => {
            state.loginStatus = "loading";
            state.loginError = null;
        })
        .addCase(login.fulfilled, (state, action) => {
            const { token, user } = action.payload;

            state.token = token;

            try {
                const decoded = jwtDecode(token);

                state.user = {
                    ...(user || {}),
                    id: user?.id ?? decoded.id,
                    email: user?.email ?? decoded.email,
                    roles:
                        user?.roles ||
                        decoded.roles ||
                        (decoded.role ? [decoded.role] : []),
                    token,
                };

                state.loginStatus = "succeeded";
                state.loginError = null;
                state.initialized = true;

                // Reset previous session data
                state.users = [];
                state.usersStatus = "idle";
                state.usersError = null;

                state.roles = [];
                state.rolesStatus = "idle";

                state.permissions = [];
                state.PermStatus = "idle";

                state.rolesPerm = [];
                state.rolesPermStatus = "idle";

            } catch (err) {
                console.error("Token decode failed:", err);

                state.loginStatus = "failed";
                state.loginError = "Unable to decode login token";
                state.user = null;
                state.token = null;
            }
        })
        .addCase(login.rejected, (state, action) => {
            state.loginStatus = "failed";
            state.loginError =
                action.payload?.message ||
                action.payload ||
                action.error.message ||
                "Login failed";
        })


        // ==========================================
        // LOGOUT
        // ==========================================
        .addCase(logout.fulfilled, (state) => {
            state.user = null;
            state.token = null;

            state.users = [];
            state.usersStatus = "idle";
            state.usersError = null;

            state.roles = [];
            state.rolesStatus = "idle";

            state.permissions = [];
            state.PermStatus = "idle";

            state.rolesPerm = [];
            state.rolesPermStatus = "idle";

            state.loginStatus = "idle";
            state.loginError = null;

            state.RegStatus = "idle";
            state.assignStatus = "idle";
            state.assignSuccess = false;
            state.updateStatus = "idle";
            state.updateRoleStatus = "idle";
            state.deleteStatus = "idle";

            state.error = null;
        })


        // ==========================================
        // DELETE USER ACCOUNT
        // ==========================================
        .addCase(deleteMe.pending, (state) => {
            state.deleteStatus = "loading";
            state.error = null;
        })
        .addCase(deleteMe.fulfilled, (state, action) => {
            state.deleteStatus = "succeeded";

            state.users = state.users.filter(
                user => String(user.id) !== String(action.payload)
            );

            if (
                state.user &&
                String(state.user.id) === String(action.payload)
            ) {
                state.user = null;
                state.token = null;

                localStorage.removeItem("token");
                localStorage.removeItem("user");
            }
        })
        .addCase(deleteMe.rejected, (state, action) => {
            state.deleteStatus = "failed";
            state.error =
                action.payload?.message ||
                action.payload ||
                action.error.message ||
                "Unable to delete user";
        });
},

});

export const { setCredentials } = authSlice.actions;

export default authSlice.reducer;
