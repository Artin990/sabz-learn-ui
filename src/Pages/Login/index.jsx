import { fetchStatic } from "../../Utils/staticFetch";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth } from "../../Context/AuthContext";
import notify from "../../Components/Utils";

export default function Login() {
  const [allUser, setAllUser] = useState([]);
  const [phoneNumberIsOk, setPhoneNumberIsOk] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [matchedUser, setMatchedUser] = useState(null);
  const navigate = useNavigate();
  const { handleToken } = getAuth();
  const [phoneNumberError, setPhoneNumberError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchStatic("users");
        const data = await res.json();
        setAllUser(data);
      } catch (error) {
        console.log(error.message);
      }
    })();
  }, []);

  const handlePhoneNumber = async (e) => {
    e.preventDefault();
    const found = allUser.find((user) => user.phoneNumber == phoneNumber);
    if (found) {
      setMatchedUser(found);
      setPhoneNumberIsOk(true);
    } else {
      setPhoneNumberError(true);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (matchedUser && matchedUser.password == password) {
      navigate("/");
      const token = crypto.randomUUID();
      handleToken(token);
      notify("success", "ورود شما موفقیت آمیز بود!");
    } else {
      setPasswordError(true);
    }
  };

  return (
    <section className="w-full relative h-[100vh] page">
      <div className="absolute w-full top-[50%] left-[50%] translate-[-50%]">
        <div className="relative w-full flex flex-col justify-center items-center gap-10">
          <img src={`${import.meta.env.BASE_URL}assets/Image/sabzlearn-logo.svg`} alt="" />
          <div className="flex w-72 lg:w-80 relative items-center justify-center">
            <div className="z-[-10] absolute top-[-10px] rounded-xl bg-[#1eb35b] w-[110%] h-24"></div>
            <form
              onSubmit={handlePhoneNumber}
              className={`${!phoneNumberIsOk ? "flex" : "hidden"} bg-white gap-10 rounded-xl items-center justify-center flex-col w-full py-6 px-6`}
            >
              <div className="w-full justify-center items-center flex flex-col gap-2">
                <h2 className="fontBo">ورود به حساب کاربری</h2>
                <p className="fontRe text-[15px] text-[#2a2a2a]">
                  هنوز ثبت نام نکرده اید؟{" "}
                  <Link
                    className="fontRe text-[15px] text-[#1eb35b]"
                    to={"/register"}
                  >
                    ثبت نام
                  </Link>
                </p>
              </div>
              <label className="w-full gap-2.5 text-black flex flex-col fontRe text-[15px]">
                شماره موبایل خود را وارد کنید
                <input
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="fontRe rounded-[6px] ring-gray-400 [&::-webkit-inner-spin-button]:appearance-none
                   focus:ring-1 focus:ring-[#1eb35b]
                   duration-200 transition-all ring-1 py-1.5 px-4 outline-none"
                  type="number"
                  placeholder="شماره موبایل"
                  maxLength={125}
                />
                <p className="text-[12px] text-red-500 fontRe ">
                  {phoneNumberError
                    ? "    حساب کاربری با این شماره تماس وجود ندارد"
                    : ""}
                </p>
              </label>
              <button
                className="bg-black py-3 text-[15px] cursor-pointer ring-1 ring-white hover:text-black
                 hover:ring-black hover:bg-white duration-300 rounded-lg text-white w-full fontRe"
                type="submit"
              >
                ادامه
              </button>
            </form>
            <form
              onSubmit={handlePassword}
              className={`${phoneNumberIsOk ? "flex" : "hidden"} bg-white gap-10 rounded-xl items-center justify-center flex-col w-full py-6 px-6`}
            >
              <div className="w-full justify-center items-center flex flex-col gap-2"></div>
              <label className="relative w-full gap-2.5 text-black flex flex-col fontRe text-[15px]">
                رمز عبور خود را وارد کنید
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  className="fontRe rounded-[6px] ring-gray-400 [&::-webkit-inner-spin-button]:appearance-none
                   focus:ring-1 focus:ring-[#1eb35b]
                   duration-200 transition-all ring-1 py-1.5 px-4 outline-none"
                  type={showPassword ? "text" : "password"}
                  placeholder="رمز عبور"
                />
                <p className="text-[12px] text-red-500 fontRe ">
                  {passwordError ? "رمز عبور وارد شده اشتباه است" : ""}
                </p>
                <img
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute w-7 opacity-55 top-[50%] translate-y-[-10%] duration-200 left-[3%] cursor-pointer rounded-sm hover:bg-gray-300 py-1 px-1"
                  src={`${import.meta.env.BASE_URL}assets/Image/BxHide.svg`}
                  alt=""
                />
              </label>
              <button
                className="bg-black py-3 text-[15px] cursor-pointer ring-1 ring-white hover:text-black
                 hover:ring-black hover:bg-white duration-300 rounded-lg text-white w-full fontRe"
                type="submit"
              >
                ادامه و ورود به حساب
              </button>
            </form>
          </div>
          <p className="text-[#2d2d2d] fontRe text-[14px]">
            با عضویت در سایت
            <a className="text-[#1eb35b] underline fontRe text-[14px]" href="">
              {" "}
              قوانین{" "}
            </a>{" "}
            و شرایط سبزلرن را پذیرفته اید
          </p>
        </div>
      </div>
    </section>
  );
}
