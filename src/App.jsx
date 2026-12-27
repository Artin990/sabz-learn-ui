import React from "react";
import { Navigate, Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Courses from "./Pages/Courses";
import NotFound from "./Pages/NotFound";
import CoursesDetails from "./Pages/CoursesDetails";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import { getAuth } from "./Context/AuthContext";
import { Toaster } from "react-hot-toast";

export default function App() {
  const { token } = getAuth();
  return (
    <>
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route
          path="/courses/:slug"
          element={token ? <CoursesDetails /> : <Navigate to="/login" />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </>
  );
}
