export default function CourseCard({ course }) {
  if (!course) return null;

  return (
    <section className="w-full lg:max-w-[70%] mx-auto mt-28 mb-48 px-1 lg:px-4">
      <div className="relative bg-white rounded-3xl overflow-hidden  border border-gray-200">
        <div className="absolute animate-bounce animate-infinite animate-duration-[2000ms] animate-ease-in-out top-[20px] right-[20px] z-10 bg-red-500 text-white text-[14px] fontBo px-4 py-1.5 rounded-[10px]">
          {course.discount_percentage}% تخفیف ویژه
        </div>

        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-[50%] w-full">
            <img src={course.thumbnail.url} alt="" className="w-full" />
          </div>

          <div className="lg:w-[50%] w-full flex flex-col justify-between p-8 gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl text-black leading-snug">
                {course.title}
              </h2>
              <p className="text-gray-500 text-[14px] fontBo leading-7">
                {course.description}
              </p>
            </div>
            <div className="flex items-center justify-between bg-gray-50 rounded-2xl px-3 lg:px-5 py-4 border border-gray-200">
              <div className="flex flex-col gap-1">
                <s className="text-gray-400 text-[14px]">
                  {course.original_price} تومان
                </s>
                <p className="text-[#1eb35b] text-xl font-bold">
                  {course.discounted_price}
                  <span className="text-sm font-normal mr-1">تومان</span>
                </p>
              </div>
              <button className="bg-[#1eb35b] animate-fade animate-once  text-white text-[14px] fontBo px-6 py-3 rounded-xl shadow-sm cursor-pointer">
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
        <div className="border-t-[1px] border-gray-100 mx-6" />
        <div className="flex flex-col items-center gap-4 p-6">
          <div className="flex gap-4 flex-1 w-full">
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3 flex-1">
              <img
                src={`${import.meta.env.BASE_URL}assets/Image/star.png`}
                alt=""
                className="w-5 h-5 animate-spin animate-infinite animate-duration-[5000ms] animate-ease-linear"
              />
              <div>
                <p className="text-[14px] fontBo text-gray-500">امتیاز دوره</p>
                <p className="text-[14px] fontBo text-black">
                  {course.rating_score} از ۵
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-5 py-3 flex-1">
              <img
                src={`${import.meta.env.BASE_URL}assets/Image/IconamoonProfileDuotone.svg`}
                alt=""
                className="w-5 h-5 animate-pulse animate-infinite animate-duration-[2500ms] animate-ease-linear"
              />
              <div>
                <p className="text-[14px] fontBo text-gray-500">دانشجو</p>
                <p className="text-[14px] fontBo text-gray-800">
                  {course.students_enrolled}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 border border-gray-300 rounded-2xl px-5 py-3 w-full">
            <img
              src={course.teacher.avatar.url}
              alt=""
              className="w-12 h-12 rounded-full"
            />
            <div className="flex flex-col gap-1.5 justify-center items-start">
              <p className="text-[14px] fontBo text-gray-500">مدرس دوره</p>
              <p className="text-[14px] fontBo text-gray-800">
                {course.teacher.name}
              </p>
              <p className="text-[14px] fontBo text-gray-600">
                {course.teacher.stack}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
