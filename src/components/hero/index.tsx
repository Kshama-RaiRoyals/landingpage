import React from "react";
import heroImg from "../../assets/hero.jpg"; // <-- your image path

const Hero: React.FC = () => {
  return (
    <section className="w-full min-h-[80vh] flex items-center px-[6vw]">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-[5vh]">

        {/* Left Image */}
        <div className="w-[45vw] flex justify-center">
          <img
            src={heroImg}
            alt="Hero"
            className="w-[40vw] max-w-[600vw] object-contain"
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-[45vw]">
          {/* Title */}
          <h1 className="text-[3vw] leading-[3.6vw] font-bold text-gray-900">
            Best{" "}
            <span className="text-sky-500">Software Development</span>{" "}
            Company For Next Generation.
          </h1>

          {/* Paragraph */}
          <p className="mt-[2vh] text-[1.2vw] leading-[1.8vw] text-gray-600 w-[38vw]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Veritatis voluptatibus optio repudiandae assumenda doloremque.
          </p>

          {/* Button */}
          <button className="mt-[4vh] bg-sky-500 text-white px-[3vw] py-[1.2vh] rounded-full text-[1.2vw] font-semibold shadow hover:bg-sky-600 transition">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
