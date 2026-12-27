import React from "react";
import "./style.css";

export default function InformationCourses() {
  return (
    <section className="width w-[90%] xl:w-[75%] relative flex w-[55%] mx-auto flex-col justify-center items-center my-16">
      <div className="z-[-10] absolute top-[50%] translate-y-[-50%] rounded-xl bg-[#1eb35b] mx-auto w-[105%] h-44"></div>
      <div className=" py-14 gap-10 lg:gap-16 flex flex-col w-full justify-center items-center bg-[#242424]  rounded-xl ">
        <h2 className="text-white text-[32px]">همه دوره های آموزشی</h2>
        <div className="flex flex-col gap-10 lg:gap-0 lg:w-[55%] 2xl:w-[35%] lg:flex-row items-center justify-between">
          <ul className="flex gap-4 items-center justify-between">
            <li>
              <img
                className="w-10 bg-[#3e3e3e] py-0.5 px-0.5 rounded-md"
                src={`${import.meta.env.BASE_URL}assets/Image/IconamoonProfileDuotone w.png`}
                alt=""
              />
            </li>
            <li className="text-center leading-8">
              <p className="text-[#e3e3e3] text-[16px] direction-ltr-item">
                + 1301785
              </p>
              <p className="text-[#e3e3e3] text-[16px]">دانشجو</p>
            </li>
          </ul>
          <ul className="flex gap-4 items-center justify-between">
            <li>
              <img
                className="w-10 bg-[#3e3e3e] py-0.5 px-0.5 rounded-md"
                src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsCalendarMonthOutlineRounded .png`}
                alt=""
              />
            </li>
            <li className="text-center leading-8">
              <p className="text-[#e3e3e3] text-[16px] direction-ltr-item">
                + 93
              </p>
              <p className="text-[#e3e3e3] text-[16px]">دوره تخصصی</p>
            </li>
          </ul>
          <ul className="flex gap-4 items-center justify-between">
            <li>
              <img
                className="w-10 bg-[#3e3e3e] py-0.5 px-0.5 rounded-md"
                src={`${import.meta.env.BASE_URL}assets/Image/IcRoundAccessTime .png`}
                alt=""
              />
            </li>
            <li className="text-center leading-8">
              <p className="text-[#e3e3e3] text-[16px] direction-ltr-item">
                + 2143
              </p>
              <p className="text-[#e3e3e3] text-[16px]">ساعت آموزش</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
