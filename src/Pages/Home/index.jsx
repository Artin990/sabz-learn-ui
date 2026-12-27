import React from "react";
import SearchCourseBox from "./SearchCourseBox";
import CouesesBox from "./CoursesBox";
import InfinitySlider from "./infinitySlider";
import TopCourses from "./TopCourses";
import Comments from "./Comments";
import InformationBox from "./InformationBox";
import "./style.css";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function Home() {
  return (
    <section className="page">
      <Navbar />
      <SearchCourseBox />
      <CouesesBox />
      <InfinitySlider />
      <TopCourses />
      <Comments />
      <InformationBox />
      <Footer />
    </section>
  );
}
