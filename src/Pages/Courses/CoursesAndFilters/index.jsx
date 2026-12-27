import React, { useState } from "react";
import FilterBox from "./FilterBox";
import CoursesBox from "./CoursesBox";

export default function CoursesAndFilters() {
  const [popularCourses, setPopularCourses] = useState(false);
  const [newCourses, setNewCourses] = useState(false);
  const [freeCourses, serFreeCourses] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  return (
    <section className="flex flex-col lg:flex-row mx-auto width w-[90%] lg:w-[90%] items-start justify-between mb-24 ">
      <FilterBox
        setPopularCourses={setPopularCourses}
        setNewCourses={setNewCourses}
        serFreeCourses={serFreeCourses}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />
      <CoursesBox
        popularCourses={popularCourses}
        newCourses={newCourses}
        freeCourses={freeCourses}
        searchValue={searchValue}
      />
    </section>
  );
}
