import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const VITE_API_URL = import.meta.env.VITE_API_URL;

  const access = localStorage.getItem("access");
  const refresh = localStorage.getItem("refresh");
  // Derived state
  const isLoggedIn = authUser !== null;
  const [authTrigger, setAuthTrigger] = useState(false);
  async function loadUser() {
    // 1. Early exit if no tokens exist
    if (!access && !refresh) {
      setAuthUser(null);
      setLoading(false);
      return;
    }

    // Helper function to fetch user data
    const fetchUserData = async (token) => {
      return axios.get(`${VITE_API_URL}/user/data/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    };

    try {
      // 2. Try with existing access token first
      if (access) {
        try {
          const response = await fetchUserData(access);

          setAuthUser(response.data);
          return; // Success, exit function
        } catch (error) {
          // If the error is not a 401 (Unauthorized), it might be a network/server issue.
          // Throw to outer catch to handle cleanup.
          if (error.response?.status !== 401) throw error;
        }
      }

      // 3. If access token is missing or expired (401), attempt to refresh
      if (refresh) {
        const refreshResponse = await axios.post(
          `${VITE_API_URL}/user/requestaccesstoken`,
          { refresh },
        );

        const newAccess = refreshResponse.data.access;
        localStorage.setItem("access", newAccess);

        // Retry fetching user with the new access token
        const response = await fetchUserData(newAccess);
        await loadUser();
        setAuthUser(response.data);
        setAuthTrigger((prev) => !prev);
      } else {
        // No valid access or refresh token
        throw new Error("Authentication failed");
      }
    } catch (error) {
      // 4. Global fallback: wipe invalid tokens and reset state
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      setAuthUser(null);
      console.error("Auth cycle failed:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUser();
  }, [authTrigger]);

  // Memoize the context value to prevent unnecessary re-renders of consumer components
  const value = useMemo(
    () => ({
      authUser,
      setAuthUser,
      VITE_API_URL,
      loading,
      access,
      loadUser,
      isLoggedIn,
    }),
    [authUser, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
