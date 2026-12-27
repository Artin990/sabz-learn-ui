import { fetchStatic } from "../../Utils/staticFetch";
import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import CourseCard from "./CourseCard";
import { useParams } from "react-router-dom";

export default function CoursesDetails() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        const res = await fetchStatic("data/");
        const data = await res.json();
        const thisCourse = data.items.find((item) => item.slug == slug);
        setCourse(thisCourse);
      } catch (error) {
        console.log(error.message);
      }
    })();
  }, [slug]);
  return (
    <section className="page">
      <Navbar />
      <CourseCard course={course} />
      <Footer />
    </section>
  );
}
