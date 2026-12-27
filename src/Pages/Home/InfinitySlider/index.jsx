import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./style.css";

const coursesInformation = [
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (1).png`,
    title: "پایتون",
    numberOfCourses: 7,
    id: 1,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (2).png`,
    title: "فلاتر",
    numberOfCourses: 2,
    id: 2,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (3).png`,
    title: "جاوا اسکریپت",
    numberOfCourses: 8,
    id: 3,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (4).png`,
    title: "ویو جی اس",
    numberOfCourses: 2,
    id: 4,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (5).png`,
    title: "امنیت",
    numberOfCourses: 5,
    id: 5,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (6).png`,
    title: "ریکت جی اس",
    numberOfCourses: 4,
    id: 6,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (7).png`,
    title: "وردپرس",
    numberOfCourses: 2,
    id: 7,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (8).png`,
    title: "Html & Css",
    numberOfCourses: 9,
    id: 8,
  },
  {
    src: `${import.meta.env.BASE_URL}assets/Image/imgSlider (9).png`,
    title: "پی اچ پی",
    numberOfCourses: 6,
    id: 9,
  },
];

export default function InfinitySlider() {
  return (
    <>
      <div className="width 2xl:w-[55%] flex items-center justify-center lg:justify-between mx-auto  lg:mt-18 mb-4 lg:mb-9 px-3 xl:mt-14 xl:w-[82%] xl:mt-16">
        <div className="hidden lg:block w-[42%] h-px bg-gray-300"></div>
        <h2 className="text-[18px] lg:text-[22px]">
          <span className="text-[#1eb35b]">دسته بندی</span> دوره ها
        </h2>
        <div className="hidden lg:block w-[42%] h-px bg-gray-300"></div>
      </div>
      <div className="width 2xl:w-[55%] p-1 select-none h-[350px] overflow-hidden filter-on-box mx-auto px-3 xl:w-[82%]">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          loop={true}
          spaceBetween={30}
          slidesPerView={6}
          speed={350}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            stopOnLastSlide: false,
          }}
          breakpoints={{
            1800: {
              slidesPerView: 6,
              spaceBetween: 30,
            },
            1536: {
              slidesPerView: 6,
              spaceBetween: 30,
            },
            1280: {
              slidesPerView: 5,
              spaceBetween: 30,
            },
            820: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            420: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            350: {
              slidesPerView: 2.5,
              spaceBetween: 15,
            },
          }}
        >
          {coursesInformation.map((course, id) => (
            <SwiperSlide key={id}>
              <div
                className="w-32 lg:w-52 h-44 lg:h-60 group ring-2 ring-white bg-white flex items-center gap-6 justify-center 
              rounded-xl flex-col hover:ring-[#1eb35b] hover:bg-[#10d55f25] duration-200"
              >
                <img className="w-10 lg:w-17" src={course.src} alt="" />
                <h2 className="fontRe">{course.title}</h2>
                <p className="fontRe text-[12px] lg:text-[14px] py-2 group-hover:bg-[#1eb35b95]  px-4 bg-gray-200 rounded-md">
                  {course.numberOfCourses}دوره آموزشی
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
