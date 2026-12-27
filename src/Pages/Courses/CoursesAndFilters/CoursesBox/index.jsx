import { fetchStatic } from "../../../../Utils/staticFetch";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import notify from "../../../../Components/Utils";
import { getAuth } from "../../../../Context/AuthContext";
import SvgSpinnersBlocksShuffle3 from "../../../../Components/Loading";

export default function CoursesBox({
  popularCourses,
  newCourses,
  freeCourses,
  searchValue,
}) {
  const [courses, setCourses] = useState([]);
  const [preViewCourses, setPreViewCurses] = useState(9);
  const [loading, setLoading] = useState(true);
  const { token } = getAuth();
  const handleClick = () => {
    setPreViewCurses(preViewCourses + 9);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchStatic("data");
        const data = await res.json();
        setCourses(data.items);
        if (res.ok) {
          setLoading(false);
        }
      } catch (error) {
        console.log(error.message);
      }
    })();
  }, []);

  let filtered = [...courses];

  if (searchValue) {
    filtered = filtered.filter((course) =>
      course.title.toLowerCase().includes(searchValue.toLowerCase()),
    );
  }

  if (freeCourses) {
    filtered = filtered.filter((course) => course.discounted_price === 0);
  }

  if (popularCourses) {
    filtered = [...filtered].sort(
      (a, b) => b.students_enrolled - a.students_enrolled,
    );
  }

  if (newCourses) {
    filtered = [...filtered].sort((a, b) => b.id - a.id);
  }

  const handleClickOnCourse = (e) => {
    if (!token) {
      e.preventDefault();
      notify("error", "برای دسترسی ابتدا وارد شوید");
    }
  };

  return (
    <section className="w-full mb-28 flex flex-col gap-7">
      <div
        className="w-full overflow-hidden xl:w-[90%] grid-cols-2 grid  gap-y-8 
      items-center justify-items-center xl:mr-12 xl:mb-5 mb-18 xl:grid-cols-3 "
      >
        {loading ? (
          <SvgSpinnersBlocksShuffle3 />
        ) : (
          filtered.slice(0, preViewCourses).map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.slug}`}
              onClick={handleClickOnCourse}
            >
              <div
                className="card-width h-[350px] lg:h-[520px] cursor-pointer flex flex-col items-center
             justify-start gap-2 lg:gap-6 w-[190px] lg:w-[320px] bg-white rounded-2xl overflow-hidden"
              >
                <img
                  className="rounded-[10px] mb-1"
                  src={course.thumbnail.url}
                  alt=""
                />
                <div className="flex gap-1.5 flex-col justify-center mb-3 items-start px-2.5 lg:px-6 ">
                  <h3 className="text-[13px] fontBo lg:text-[16px]">
                    {course.title}
                  </h3>
                  <p className="text-[11px] lg:text-[14px] fontRe text-justify">
                    {course.description.split(" ").splice(0, 19).join(" ")}...
                  </p>
                </div>
                <div className="flex items-center justify-between w-full px-2 lg:px-6.5">
                  <div className="flex gap-2 ">
                    <img
                      className="w-7 "
                      src={`${import.meta.env.BASE_URL}assets/Image/Avatar.jpeg`}
                      alt=""
                    />
                    <p className="text-[11px] lg:text-[14px] fontRe">
                      {course.teacher.name}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <p className="fontRe text-[12px] lg:text-[16px] pt-1">
                      {course.rating_score}
                    </p>
                    <img
                      src={`${import.meta.env.BASE_URL}assets/Image/star.png`}
                      className="w-3"
                      alt=""
                    />
                  </div>
                </div>
                <div className="hidden lg:block w-[80%] h-px mt-2.5 lg:mt-0  bg-gray-300"></div>
                <div className="flex w-full items-center justify-between px-6">
                  <div className="flex gap-1 items-center justify-center">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/Image/IconamoonProfileDuotone.svg`}
                      className="w-5 lg:w-7"
                      alt=""
                    />
                    <p className="fontRe text-[11px] lg:text-[16px] ">
                      {course.students_enrolled}
                    </p>
                  </div>
                  <div className="flex gap flex-col justify-center items-center">
                    <div className="flex mb-3 gap-4">
                      <s className="fontRe text-[12px] lg:text-[16px] text-[#454545]">
                        {course.original_price}
                      </s>
                      <p className="text-white text-[12px] lg:text-[16px] px-1.5 py-1 rounded-md bg-[#1eb35b]">
                        {course.discount_percentage}
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-center justify-center">
                      <p className="text-[#1eb35b] text-[12px] lg:text-[16px] fontRe">
                        {course.discounted_price == 0
                          ? "رایگان"
                          : course.discounted_price}
                      </p>
                      <img
                        className="w-[30px] h-[10px] lg:w-[40px] lg:h-[13px]"
                        src={`${import.meta.env.BASE_URL}assets/Image/offer.png`}
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
      <button
        onClick={() => handleClick()}
        disabled={preViewCourses >= courses.length}
        className="fontBo py-3 animate-bounce cursor-pointer px-5 disabled:hidden text-white rounded-md bg-[#1eb35b] w-fit mx-auto"
      >
        مشاهده بقیه دوره ها
      </button>
    </section>
  );
}
