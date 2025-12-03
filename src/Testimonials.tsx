import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Aditi Sharma",
      role: "MCA student",
      quote: "Found my perfect career path in weeks. NxtRole.ai made everything clear.",
      imageSrc: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rahul Varma",
      role: "B.Tech graduate",
      quote: "Loved how it pinpointed my skill gaps and gave real project ideas.",
      imageSrc: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Sneha Patel",
      role: "Design intern",
      quote: "The portfolio feature helped me land my first internship confidently.",
      imageSrc: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <section className="w-full bg-white py-[6vh] px-[4vw] mb-10">
      <div className="max-w-[90vw] 2xl:max-w-[75vw] mx-auto">

        {/* Section Header */}
        <div className="text-center mb-[6vh]">
          <h2 className="text-center font-bold text-black
      text-[clamp(26px,3vw,78px)] leading-tight">
            <span className="text-orange-500">• </span>
            What learners say about nxtRole.ai
          </h2>
          <p className="text-center text-gray-600 mt-4 mx-auto
      max-w-[70ch] text-[clamp(14px,1.4vw,32px)]">
            Hear from students who discovered their ideal roles and built real-world projects.
          </p>
        </div>

        {/* Cards */}
        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-y-[6vh] gap-x-[2.5vw] justify-items-center
        ">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="
                bg-white border border-gray-200 rounded-2xl shadow-md
                p-[4vh] w-full max-w-[360px]
                flex flex-col items-center text-center
                transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
              "
            >
              <img
                src={t.imageSrc}
                alt={t.name}
                className="
                  rounded-full object-cover shadow-md border-4 border-white
                  w-[22vw] h-[22vw] max-w-[140px] max-h-[140px] min-w-[75px] min-h-[75px] mb-6
                "
              />

              <p className="italic text-gray-700 text-[clamp(14px,1.2vw,26px)] leading-snug mb-4">
                "{t.quote}"
              </p>
              <p className="font-semibold text-gray-900 text-[clamp(16px,1.6vw,30px)]">
                {t.name}
              </p>
              <p className="text-gray-500 text-[clamp(13px,1vw,22px)]">
                {t.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
