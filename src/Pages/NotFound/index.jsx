import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page w-full h-[100vh] flex items-center justify-center px-4">
      <div className="relative bg-white rounded-2xl p-10 lg:p-16 max-w-lg w-full shadow-sm ring-[0.5px] ring-gray-200">
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-[#1eb35b] rounded-xl z-[-1]"></div>
        <div className="flex items-center justify-center gap-1 mb-8 select-none">
          <p className="text-[110px] lg:text-[130px]  leading-none text-black">
            4
          </p>
          <p className="text-[110px] lg:text-[130px]  leading-none text-[#1eb35b]">
            0
          </p>
          <p className="text-[110px] lg:text-[130px]  leading-none text-black">
            4
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 mb-8 text-center">
          <h2 className="text-[18px] lg:text-[22px] fontBo">
            صفحه‌ای که دنبالش بودی{" "}
            <p className="relative inline-block bg-[#e8fff3] fontBo text-[#1eb35b] ring-1 ring-gray-300 px-4 py-1 mx-1">
              پیدا نشد!
              <span className="absolute animate-pulse w-1.5 h-1.5 bg-gray-300 top-[-3px] right-[-3px]"></span>
              <span className="absolute animate-pulse w-1.5 h-1.5 bg-gray-300 top-[-3px] left-[-3px]"></span>
              <span className="absolute animate-pulse w-1.5 h-1.5 bg-gray-300 bottom-[-3px] right-[-3px]"></span>
              <span className="absolute animate-pulse w-1.5 h-1.5 bg-gray-300 bottom-[-3px] left-[-3px]"></span>
            </p>
          </h2>
          <p className="fontRe text-[14px] text-[#575757] leading-7">
            ممکنه آدرس اشتباه باشه یا صفحه حذف شده باشه.
            <br />
            می‌تونی به صفحه اصلی برگردی یا دوره‌های ما رو ببینی.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 flex-wrap mb-8">
          <Link
            to="/"
            className="fontRe text-[15px] bg-[#1eb35b] text-white py-3 px-7 rounded-xl duration-200"
          >
            بازگشت به خانه
          </Link>
          <Link
            to="/courses"
            className="fontRe text-[15px] bg-white text-[#1eb35b] ring-[1.5px] ring-[#1eb35b] py-3 px-7 rounded-xl duration-200"
          >
            مشاهده دوره‌ها
          </Link>
        </div>
      </div>
    </section>
  );
}
