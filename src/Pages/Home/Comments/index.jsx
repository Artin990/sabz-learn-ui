import { fetchStatic } from "../../../Utils/staticFetch";
import React, { useEffect, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "./style.css";
import SvgSpinnersBlocksShuffle3 from "../../../Components/Loading";

export default function Comments() {
  const [comments, setCommnets] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const res = await fetchStatic("comments");
        const data = await res.json();
        setCommnets(data);
        if (res.ok) {
          setLoading(false);
        }
      } catch (error) {
        console.log(error.message);
      }
    })();
  }, []);

  return (
    <section className="width w-[95%] 2xl:w-[55%] mx-auto xl:w-[82%]">
      <div className="w-full flex items-center justify-center lg:justify-between mx-auto mt-18 mb-9 px-3">
        <div className="hidden lg:block w-[42%] h-px bg-gray-300"></div>
        <h2 className="text-[18px] lg:text-[22px]">
          <span className="text-[#1eb35b]">نظرات</span> دانشجویان
        </h2>
        <div className=" hidden lg:block w-[42%] h-px bg-gray-300"></div>
      </div>
      <div className="w-full p-1 select-none h-80 overflow-hidden filter-on-box mx-auto  px-3">
        <Swiper
          modules={[Navigation]}
          navigation
          loop={false}
          spaceBetween={30}
          slidesPerView={3}
          speed={350}
          autoplay={false}
          breakpoints={{
            1200: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            300: {
              slidesPerView: 1,
              spaceBetween: 30,
            },
          }}
        >
          {loading ? (
            <SvgSpinnersBlocksShuffle3 />
          ) : (
            comments.map((comment, id) => (
              <SwiperSlide key={id}>
                <div
                  className="2xl:w-[450px] 2xl:h-[230px] xl:w-[400px] py-6 px-5 ring-2 ring-white bg-white flex items-start  justify-between 
              rounded-xl flex-col "
                >
                  <p className="fontRe min-h-[100px] text-justify text-[14px]">
                    {comment.content}
                  </p>
                  <div className="w-[100%] h-px bg-gray-300"></div>
                  <div className="flex items-center justify-between px-3 py-1 w-full">
                    <div className="flex xl:mt-5 gap-3 justify-center items-center">
                      <img
                        className="w-10"
                        src={`${import.meta.env.BASE_URL}assets/Image/Avatar.jpeg`}
                        alt=""
                      />
                      <p className="text-[16px] fontRe">{comment.user.name}</p>
                    </div>
                    <p className="fontRe text-[14px] py-2 group-hover:bg-[#1eb35b95]  px-4 bg-gray-200 rounded-md">
                      دانشجوی {comment.user.enrolled_courses_count} دوره
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))
          )}
        </Swiper>
      </div>
    </section>
  );
}
