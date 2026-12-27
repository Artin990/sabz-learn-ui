import React from "react";
import useToggle from "../../../../Hooks/UseToggle";

export default function FilterBox({
  setPopularCourses,
  setNewCourses,
  serFreeCourses,
  searchValue,
  setSearchValue,
}) {
  const { isAction: isCategoryOpen, toggle: toggleCategory } = useToggle();
  const { isAction: isSortOpen, toggle: toggleSort } = useToggle();
  const { isAction: isFreeCourses, toggle: toggleFreeCourses } = useToggle();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-1 w-full lg:w-[25%] 2xl:w-[20%] gap-4 lg:gap-8 lg:pb-0 pb-16">
      <form className="w-full col-span-2 relative  ">
        <input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="rounded-xl shadow-xs text-[14px] fontRe bg-white py-5.5 px-6 w-full focus:text-black outline-none"
          placeholder="دنبال چه دوره ای میگردی؟"
          type="text"
        />
        <button
          className="absolute top-[10px] left-[5%] lg:top-[50%] lg:left-[4%] lg:translate-y-[-50%]
         ring-[#e3ffee] ring-1 bg-[#e3ffee] py-2.5 px-2.5 rounded-md hover:ring-[#1eb35b] duration-150"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsSearch copy.png`}
            alt=""
            className="w-6"
          />
        </button>
      </form>
      <div className="gap-2 col-span-2 rounded-xl flex flex-col bg-white py-6 px-4 lg:px-6 ">
        <div className="flex justify-between w-full">
          <div className="flex items-center gap-4 justify-start">
            <img
              className="w-5 lg:w-7"
              src={`${import.meta.env.BASE_URL}assets/Image/QlementineIconsItemsGrid16 copy.png`}
              alt=""
            />
            <h2 className="text-[17px] lg:text-[20px] fontBo">دسته بندی ها</h2>
          </div>
          <img
            className={`opacity-70 ${!isCategoryOpen ? "" : "rotate-180"} block lg:hidden duration-300`}
            src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsKeyboardArrowDownRounded.svg`}
            onClick={toggleCategory}
            alt=""
          />
        </div>
        <div className="hidden lg:block mt-2.5 h-px bg-gray-300 w-full"></div>
        <form
          className={`lg:flex flex-col  ${isCategoryOpen ? "flex" : "hidden"} h-[270px] lg:h-[350px] overflow-y-scroll scrollbar-thumb-gray-300 gap-3 py-5 px-1`}
        >
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">HTML & Css</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">ارتقای مهارت ها</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">امنیت</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">برنامه نویسی</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">بک اند</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">پایتون</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">پی اچ پی</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">جاوااسکریپت</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">دسکتتاپ</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">ریکت جی اس</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">سیستم عامل</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">شبکه</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">فرانت اند</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">فلاتر</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">مهارت های نرم</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">موبایل و آی او اس</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">نود جی اس</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">هوش مصنوعی</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">وردپرس</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">ویو جی اس </p>
          </label>
        </form>
      </div>
      <div className="gap-2 col-span-2 rounded-xl flex flex-col bg-white py-6 px-4 lg:px-6 ">
        <div className="flex justify-between w-full">
          <div className="flex items-center gap-4 justify-start">
            <img
              className="w-5 lg:w-7"
              src={`${import.meta.env.BASE_URL}assets/Image/QlementineIconsItemsGrid16 copy.png`}
              alt=""
            />
            <h2 className="text-[17px] lg:text-[20px] fontBo">مرتب سازی</h2>
          </div>
          <img
            className={`opacity-70 ${!isSortOpen ? "" : "rotate-180"} block lg:hidden duration-300`}
            src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsKeyboardArrowDownRounded.svg`}
            onClick={toggleSort}
            alt=""
          />
        </div>
        <div className="hidden lg:block mt-2.5 h-px bg-gray-300 w-full"></div>
        <form
          className={`lg:flex flex-col  ${isSortOpen ? "flex" : "hidden"} h-[120px] gap-3 py-5 px-1`}
        >
          <label className="flex gap-5">
            <input
              type="checkbox"
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">پیشفرض</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              onChange={(e) => setPopularCourses(e.target.checked)}
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">پرطرفدار ترین</p>
          </label>
          <label className="flex gap-5">
            <input
              type="checkbox"
              onChange={(e) => setNewCourses(e.target.checked)}
              className="appearance-none w-5 h-5 border-2 border-gray-300 rounded-md cursor-pointer
               checked:border-[#1eb35b] checked:bg-[#1eb35b] 
               transition-all duration-200 focus:outline-none"
            />
            <p className="fontRe">جدید ترین</p>
          </label>
        </form>
      </div>
      <div className="gap-2 rounded-xl col-span-2 flex flex-col bg-white py-6 px-6">
        <label className="flex gap-5 items-center justify-between cursor-pointer">
          <p className="fontRe">فقط دوره های رایگان</p>
          <div
            onClick={() => {
              toggleFreeCourses();
              serFreeCourses(!isFreeCourses);
            }}
            className={`relative w-12 h-6 rounded-full transition-all duration-150 ${isFreeCourses ? "bg-[#1eb35b]" : "bg-gray-200"}`}
          >
            <div
              className={`absolute top-[2px] w-5 h-5 bg-white border border-gray-300 rounded-full transition-all duration-150 ${isFreeCourses ? "left-[26px]" : "left-[2px]"}`}
            ></div>
          </div>
        </label>
      </div>
    </div>
  );
}
