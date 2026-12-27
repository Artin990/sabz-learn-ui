import React from "react";
import { Link } from "react-router-dom";
import "./style.css";
import { getAuth } from "../../Context/AuthContext";
import notify from "../Utils/index";
import useToggle from "../../Hooks/UseToggle";
import { useEffect } from "react";

export default function Navbar() {
  const { token, handleToken } = getAuth();
  const { isAction: activeMobileMenu, toggle: setActiveMobileMenu } =
    useToggle();

  useEffect(() => {
    if (activeMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeMobileMenu]);

  return (
    <header className="flex items-center justify-center w-[100%] py-3 px-3 border-b border-gray-300  ">
      <nav className="width lg:flex items-center justify-between 2xl:w-[55%] py-4 2xl:px-6 text-[#242424] font-bold text-[14px] duration-75 xl:w-[82%] 2xl:px-2 hidden">
        <ul className="flex items-center justify-between w-full ">
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe" to={"/"}>
              <img
                src={`${import.meta.env.BASE_URL}assets/Image/sabzlearn-logo.svg`}
                className="w-[180px] ml-8 xl:ml-4"
                alt=""
              />
            </Link>
          </li>
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe" to={"/"}>
              خانه
            </Link>
          </li>
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe" to={"/courses"}>
              دوره های آموزشی
            </Link>
          </li>
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe">مقالات</Link>
          </li>
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe">درباره ما</Link>
          </li>
          <li className="hover:text-[#1eb35b] duration-100">
            <Link className="fontRe">شروع برنامه نویسی</Link>
          </li>
        </ul>
        <ul className="flex items-center justify-end gap-12 w-full">
          <li className="cursor-pointer">
            <img
              className="hover:opacity-70 duration-150 "
              src={`${import.meta.env.BASE_URL}assets/Image/MaterialSymbolsShoppingCartOutlineSharp.svg`}
              alt=""
            />
          </li>
          {token ? (
            <li>
              <button
                className="ring-1 cursor-pointer fontRe rounded-md ring-[#1eb35b] py-2 px-4 text-[12px] text-[#1eb35b] hover:bg-green-200 duration-200"
                onClick={() => {
                  notify("error", "شما از حساب کاربری خود خارج شدید!");
                  handleToken(null);
                }}
              >
                خروج
              </button>
            </li>
          ) : (
            <li>
              <Link to={"/login"}>
                <button className="ring-1 cursor-pointer fontRe rounded-md ring-[#1eb35b] py-2 px-4 text-[12px] text-[#1eb35b] hover:bg-green-200 duration-200">
                  ورود / ثبت نام
                </button>
              </Link>
            </li>
          )}
        </ul>
      </nav>
      <nav className="flex w-[95%] list-style-noen lg:hidden items-center justify-between py-4 text-[#242424] font-bold text-[14px] ">
        <ul>
          <li
            onClick={setActiveMobileMenu}
            className="flex items-center flex-col justify-center gap-2"
          >
            <span className="w-[30px] h-[3px] bg-black "></span>
            <span className="w-[30px] h-[3px] bg-black "></span>
            <span className="w-[30px] h-[3px] bg-black "></span>
          </li>
        </ul>
        <ul>
          <li>
            <Link to={"/"}>
              <img
                className="w-[140px]"
                src={`${import.meta.env.BASE_URL}assets/Image/sabzlearn-logo.svg`}
                alt=""
              />
            </Link>
          </li>
        </ul>
        <ul>
          {token ? (
            <li>
              <button
                className="ring-1 cursor-pointer fontRe rounded-md ring-[#1eb35b] py-2 px-4 text-[12px] text-[#1eb35b] hover:bg-green-200 duration-200"
                onClick={() => {
                  notify("success", "شما از حساب کاربری خود خارج شدید!");
                  handleToken(null);
                }}
              >
                خروج
              </button>
            </li>
          ) : (
            <li>
              <Link to={"/login"}>
                <button className="ring-1 cursor-pointer fontRe rounded-md ring-[#1eb35b] py-2 px-4 text-[12px] text-[#1eb35b] hover:bg-green-200 duration-200">
                  ورود / ثبت نام
                </button>
              </Link>
            </li>
          )}
        </ul>
        <div
          className={`bg-white ${activeMobileMenu ? "left-[0%]" : "left-[120%]"}  duration-500 top-0 w-full absolute h-[100vh] z-50 
          flex flex-col items-start lg:hidden p-6`}
        >
          <div className="flex justify-end w-full mb-6">
            <img
              src={`${import.meta.env.BASE_URL}assets/Image/GridiconsCross.svg`}
              alt="close"
              className="w-[28px] cursor-pointer hover:opacity-60 duration-300"
              onClick={setActiveMobileMenu}
            />
          </div>
          <ul className="flex flex-col gap-6 w-full text-[16px]">
            <li className="hover:text-[#1eb35b] py-2.5 duration-100 border-b border-gray-300">
              <Link className="fontRe" to={"/"}>
                خانه
              </Link>
            </li>
            <li className="hover:text-[#1eb35b] py-2.5 duration-100 border-b border-gray-300">
              <Link className="fontRe" to={"/courses"}>
                دوره های آموزشی
              </Link>
            </li>
            <li className="hover:text-[#1eb35b] py-2.5 duration-100 border-b border-gray-300">
              <Link className="fontRe">مقالات</Link>
            </li>
            <li className="hover:text-[#1eb35b] py-2.5 duration-100 border-b border-gray-300">
              <Link className="fontRe">درباره ما</Link>
            </li>
            <li className="hover:text-[#1eb35b] py-2.5 duration-100 border-b border-gray-300">
              <Link className="fontRe">شروع برنامه نویسی</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
