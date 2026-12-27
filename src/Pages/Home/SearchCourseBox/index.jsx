import React from "react";

export default function SearchCourseBox() {
  return (
    <section className="width flex flex-col lg:flex-row items-center justify-between mx-auto mt-24 2xl:w-[55%] 2xl:my-28 xl:w-[82%] 2xl:my-20">
      <div className="block lg:hidden mb-10">
        <img className="w-80" src={`${import.meta.env.BASE_URL}assets/Image/young-man.png`} alt="" />
      </div>
      <div className="flex flex-col gap-6 items-center lg:items-start w-[90%] lg:w-[40%] justify-center">
        <h2 className=" text-[26px] text-center lg:text-start lg:text-[32px] leading-14 lg:leading-17">
          <div className="bg-[#1eb35c15] py-2.5 text-[#1eb35b] ring-[1.5px] ring-gray-300 relative inline px-5 ml-2.5">
            برنامه‌نویسی
            <span className="absolute animate-pulse w-1.5 top-[-3px] left-[-3px] h-1.5 bg-gray-500"></span>
            <span className="absolute animate-pulse w-1.5 top-[calc(100%-3px)] left-[-3px] h-1.5 bg-gray-500"></span>
            <span className="absolute animate-pulse w-1.5 top-[-3px] left-[calc(100%-3px)] h-1.5 bg-gray-500"></span>
            <span className="absolute animate-pulse w-1.5 top-[calc(100%-3px)] left-[calc(100%-3px)] h-1.5 bg-gray-500"></span>
          </div>
          رو همین امروز <br />
          شروع کن و مسیر شغلی‌ات رو بساز!
        </h2>
        <p className="text-[#575757] text-[16px] fontRe lg:mb-8">
          با آموزش‌های پروژه‌محور و فارسی سبــزلرن، قدم‌به‌قدم تا بازار کار در
          کنار تو هستیم. بدون اتلاف وقت، یاد بگیر و وارد دنیای برنامه‌نویسی شو.
        </p>
        <form className="w-full relative mb-7 ">
          <input
            className="rounded-xl shadow-xs text-[14px] fontRe bg-white py-5.5 px-6 w-full focus:text-black outline-none"
            placeholder="دنبال چه دوره ای میگردی؟"
            type="text"
          />
          <button className="absolute top-[50%] left-[4%] translate-y-[-50%] ring-[#e3ffee] ring-1 bg-[#e3ffee] py-2.5 px-2.5 rounded-md hover:ring-[#1eb35b] duration-150">
            <img
              src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsSearch copy.png`}
              alt=""
              className="w-6 animate-wiggle-more animate-infinite animate-duration-[2000ms] animate-ease-in "
            />
          </button>
        </form>
        <ul className="flex flex-wrap items-center justify-center gap-8 lg:gap-0 lg:justify-between w-full lg:px-5">
          <li className="flex gap-1 items-center justify-center">
            <img
              className="w-5"
              src={`${import.meta.env.BASE_URL}assets/Image/QlementineIconsItemsGrid16 copy.png`}
              alt=""
            />
            <p className="fontRe text-[#242424] text-[14px]">۸۰ موضوع مختلف</p>
          </li>
          <li className="flex gap-1 items-center justify-center">
            <img
              className="w-5"
              src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsMenuBookOutlineRounded.png`}
              alt=""
            />
            <p className="fontRe text-[#242424] text-[14px]">
              آموزش ویژه بازار کار
            </p>
          </li>
          <li className="flex gap-1 items-center justify-center">
            <img
              className="w-5"
              src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsLightbulb2OutlineRounded .png`}
              alt=""
            />
            <p className="fontRe text-[#242424] text-[14px]">
              مجهز به هوش مصنوعی
            </p>
          </li>
        </ul>
      </div>
      <div className="hidden lg:block">
        <img src={`${import.meta.env.BASE_URL}assets/Image/young-man.png`} alt="" />
      </div>
    </section>
  );
}
