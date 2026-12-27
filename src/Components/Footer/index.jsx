import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

export default function Footer() {
  return (
    <footer className="width w-[90%] 2xl:w-[55%] xl:w-[82%] xl:px-10  py-14 px-10 flex items-center justify-center gap-24 flex-col relative text-white bg-[#242424] rounded-xl mx-auto mb-16">
      <div className="w-[170px] lg:w-[460px] h-36 lg:h-56 absolute top-[-2%] lg:top-[-4%] right-[-2%] z-[-10] rounded-xl bg-[#1eb35b]"></div>
      <nav className="w-full lg:flex-nowrap flex-wrap flex xl:gap-14 2xl:gap-28 items-start justify-between lg:justify-center">
        <ul className="lg:flex-2 w-full mb-6 lg:mb-0">
          <li>
            <h2 className="text-[16px]  lg:text-[20px] fontBo text-white mb-2 lg:mb-6">
              درباره ما
            </h2>
          </li>
          <li>
            <p className="text-[13px] lg:text-[16px] fontRe text-justify text-[#e3e3e3]">
              شروع هرچیزی سخته، ولی وقتی مسیر درستی رو انتخاب کنی،با خیال راحت و
              بدون استرس میتونی از مسیر لذت ببری. ما در سبزلرن، توی سفر به دنیای
              برنامه نویسی کنارت هستیم تا باهم رشد کنیم و از نتیجه زحمات مون لذت
              ببریم.
            </p>
          </li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>
            <h2 className="fontBo  text-[16px] lg:text-[20px]  text-white mb-2 lg:mb-6">لینک های مفید</h2>
          </li>
          <li className="list-style-type">
            <a
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              href=""
            >
              قوانین مقررات
            </a>
          </li>
          <li className="list-style-type">
            <a
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              href=""
            >
              تیکت پشتیبانی
            </a>
          </li>
          <li className="list-style-type">
            <a
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              href=""
            >
              درباره ما
            </a>
          </li>
          <li className="list-style-type">
            <a
              className="fontRe text-[13px] lg:text-[16px] text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              href=""
            >
              تماس با ما
            </a>
          </li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>
            <h2 className="fontBo text-[16px] lg:text-[20px]  text-white mb-2 lg:mb-6">
              دوره های پیشنهادی
            </h2>
          </li>
          <li className="list-style-type">
            <Link
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              to={"/"}
            >
              آموزش Css
            </Link>
          </li>
          <li className="list-style-type">
            <Link
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              to={"/"}
            >
              آموزش Html
            </Link>
          </li>
          <li className="list-style-type">
            <Link
              className="fontRe text-[13px] lg:text-[16px] text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              to={"/"}
            >
              آموزش جاوااسکریپت
            </Link>
          </li>
          <li className="list-style-type">
            <Link
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              to={"/"}
            >
              آموزش پایتون
            </Link>
          </li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>
            <h2 className="fontBo text-[16px] lg:text-[20px] mt-6 lg:mt-0 text-xl text-white mb-2 lg:mb-6">ارتباط با ما</h2>
          </li>
          <li className="list-style-type">
            <a className="fontRe text-[13px] lg:text-[16px] cursor-pointer hover:text-[#1eb35b] duration-200 text-[#e3e3e3]">
              پشتیبان تلگرام
            </a>
          </li>
          <li className="list-style-type">
            <a className="fontRe text-[13px] lg:text-[16px] cursor-pointer hover:text-[#1eb35b] duration-200 text-[#e3e3e3]">
              ایمیل
            </a>
          </li>
          <li className="list-style-type">
            <p className="fontRe text-[13px] lg:text-[16px] cursor-pointer hover:text-[#1eb35b] duration-200 text-[#e3e3e3]">
              شبکه های اجتماعی
            </p>
          </li>
        </ul>
        <ul className="lg:mt-16 mt-10 flex  gap-2 items-end justify-center flex-col">
          <li>
            <a
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200  text-[#e3e3e3]"
              href="https://t.me/sabzlearn_support"
            >
              @sabxlearn-Support
            </a>
          </li>
          <li>
            <a
              className="fontRe text-[13px] lg:text-[16px] hover:text-[#1eb35b] duration-200 text-[#e3e3e3]"
              href=""
            >
              info@sabzlearn.ir
            </a>
          </li>
          <li className="flex items-center justify-between w-[120%] lg:w-full lg:py-1 py-0 px-0 lg:px-1 mt-5">
            <img
              className="cursor-pointer wihte-filter bg-[#3e3e3e] p-1 rounded-md hover:bg-[#1eb35b] duration-300 w-9"
              src={`${import.meta.env.BASE_URL}assets/Image/BxBxlTelegram .png`}
              alt=""
            />
            <img
              className="cursor-pointer bg-[#3e3e3e] p-1 rounded-md hover:bg-[#1eb35b] duration-300 w-9"
              src={`${import.meta.env.BASE_URL}assets/Image/TdesignLogoInstagram.png`}
              alt=""
            />
            <img
              className="cursor-pointer bg-[#3e3e3e] p-1 rounded-md hover:bg-[#1eb35b] duration-300 w-9"
              src={`${import.meta.env.BASE_URL}assets/Image/RiLinkedinFill .png`}
              alt=""
            />
          </li>
        </ul>
      </nav>
      <div className="bg-[#3e3e3e] w-[100%] lg:w-[85%] rounded-md py-3  text-center ">
        <p className="fontBo text-[12px] lg:text-[14px] ">
          کلیه حقوق مادی و معنوی سایت برای{" "}
          <span className="text-[#1eb35b] ">سبزلــرن</span> محفوظ است.
        </p>
      </div>
    </footer>
  );
}
