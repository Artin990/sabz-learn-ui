import React from "react";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";
import InformationCourses from "./InformationCourses";
import CoursesAndFilters from "./CoursesAndFilters";

export default function Courses() {
  return (
    <section className="page">
      <Navbar />
      <InformationCourses />
      <CoursesAndFilters />
      <Footer />
    </section>
  );
}
