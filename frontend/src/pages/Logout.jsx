import React, { useEffect } from "react";
import { useUserContext } from "../context";
import { useNavigate } from "react-router";
import axiosInstance from "../lib/axiosInstance";

const Logout = () => {
  const { setUser } = useUserContext();
  const navigate = useNavigate();
  async function logoutUser() {
    try {
      const response = await axiosInstance.get("/users/logout", {
        withCredentials: true,
      });
      const data = await response.data;
      console.log(data);
    } catch (error) {
      console.log(error.response.data.message);
    }
  }
  useEffect(() => {
    logoutUser();
    setUser(null);
    navigate("/login");
  }, []);
  return <></>;
};

export default Logout;
