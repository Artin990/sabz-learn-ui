import { fetchStatic } from "../../../Utils/staticFetch";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import notify from "../../../Components/Utils";
import { getAuth } from "../../../Context/AuthContext";
import SvgSpinnersBlocksShuffle3 from "../../../Components/Loading";

export default function CouesesBox() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = getAuth();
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

  const handleClickOnCourse = (e) => {
    if (!token) {
      e.preventDefault();
      notify("error", "برای دسترسی ابتدا وارد شوید");
    }
  };

  const sortCourses = courses.sort((a, b) => {
    return b.students_enrolled - a.students_enrolled;
  });

  return (
    <section className="width w-[90%] flex flex-col items-center justify-center gap-10 mt-24 2xl:w-[55%] mx-auto xl:w-[82%]">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-[18px] lg:text-[22px]">
          پرفروش ترین <span className="text-[#1eb35b]">دوره های سبزلرن</span>
        </h2>
        <div className="hidden lg:block 2xl:w-[70%] h-px bg-gray-300 xl:w-[65%]"></div>
        <Link
          className="fontRe text-[14px] lg:text-[16px] flex gap-1 items-center justify-center"
          to={"/courses"}
        >
          همه دوره ها{" "}
          <img
            className="w-6 animate-slide-in-left animate-infinite animate-duration-[2000ms]"
            src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsArrowLeftAlt.svg`}
            alt=""
          />
        </Link>
      </div>
      <div
        className="w-full overflow-hidden xl:w-[100%] grid-cols-2 grid 2xl:grid-cols-4 gap-y-8 
      items-center justify-center justify-items-center lg:justify-between xl:mr-0 xl:mb-5 mb-18 xl:grid-cols-3 "
      >
        {loading ? (
          <SvgSpinnersBlocksShuffle3 />
        ) : (
          sortCourses.slice(0, 8).map((course) => (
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
    </section>
  );
}
