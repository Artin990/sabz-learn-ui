import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const phoneRegex = /^09[0-9]{9}$/;
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phoneRegex.test(phoneNumber)) {
      setPhoneNumberError(true);
      return;
    }
    if (!passwordRegex.test(password)) {
      setPasswordError(true);
      return;
    }
    try {
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          phoneNumber: phoneNumber,
          password: password,
        }),
      });

      if (res.ok) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <section className="page w-full relative h-[100vh]">
      <div className="absolute w-full top-[50%] left-[50%] translate-[-50%]">
        <div className="relative w-full flex flex-col justify-center items-center gap-10">
          <img src={`${import.meta.env.BASE_URL}assets/Image/sabzlearn-logo.svg`} alt="" />
          <div className="flex w-72 lg:w-80 relative items-center justify-center">
            <div className="z-[-10] absolute top-[-10px] rounded-xl bg-[#1eb35b] w-[110%] h-24"></div>
            <form
              onSubmit={handleSubmit}
              className="bg-white gap-10 rounded-xl items-center justify-center flex flex-col w-full py-6 px-6"
            >
              <div className="w-full justify-center items-center flex flex-col gap-2">
                <h2 className="fontBo">ساخت حساب کاربری جدید</h2>
                <p className="fontRe text-[15px] text-[#2a2a2a]">
                  قبلا ثبت نام کرده اید؟{" "}
                  <Link
                    className="fontRe text-[15px] text-[#1eb35b]"
                    to={"/login"}
                  >
                    وارد شوید
                  </Link>
                </p>
              </div>
              <label className="w-full gap-2.5 text-black flex flex-col fontRe text-[15px]">
                <input
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="fontRe rounded-[6px] ring-gray-300 focus:ring-1  focus:ring-[#1eb35b]
                   duration-200 transition-all  ring-1 py-1.5 px-4 outline-none"
                  type="text"
                  placeholder="نام و نام خانوادگی"
                  maxLength={55}
                />
              </label>
              <label className="w-full gap-2.5 text-black flex flex-col fontRe text-[15px]">
                <input
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className="fontRe rounded-[6px] ring-gray-300  [&::-webkit-inner-spin-button]:appearance-none
                   focus:ring-1  focus:ring-[#1eb35b]
                   duration-200 transition-all  ring-1 py-1.5 px-4 outline-none"
                  type="number"
                  placeholder="شماره موبایل "
                  maxLength={10}
                />
                <p className="text-[12px] text-red-500 fontRe ">
                  {phoneNumberError
                    ? "فرمت شماره موبایل وارد شده اشتباه است"
                    : ""}
                </p>
              </label>

              <label className="w-full relative gap-2.5 text-black flex flex-col fontRe text-[15px]">
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="fontRe  rounded-[6px] ring-gray-300  [&::-webkit-inner-spin-button]:appearance-none
                   focus:ring-1  focus:ring-[#1eb35b]
                   duration-200 transition-all  ring-1 py-1.5 px-4 outline-none"
                  type={showPassword ? "text" : "password"}
                  placeholder="رمز عبور"
                  maxLength={12}
                />
                <p className="text-[12px] text-red-500 fontRe ">
                  {passwordError
                    ? "رمز عبور شما بسیار سست است لطفا برای رمز عبور از حروف (a-z) , (A-Z) , (@,#,...) , (0,9) استفاده کنید "
                    : ""}
                </p>
                <img
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute w-7 opacity-55 top-[50%] translate-y-[-65%] duration-200 left-[3%] cursor-pointer rounded-sm hover:bg-gray-300 py-1 px-1"
                  src={`${import.meta.env.BASE_URL}assets/Image/BxHide.svg`}
                  alt=""
                />
              </label>

              <button
                className="bg-black py-3 text-[15px] cursor-pointer ring-1 ring-white hover:text-black
                 hover:ring-black hover:bg-white duration-300 rounded-lg text-white w-full fontRe"
                type="submit"
              >
                تایید و عضویت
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
