import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"About"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16 text-justify">
        <img
          src={assets.about_img}
          className="w-full md:max-w-[450px]"
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi
            tenetur natus delectus architecto sit doloribus eum animi ipsum ad
            labore?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            est quas tempore odio reiciendis numquam? Dolorem distinctio illum
            repellendus harum doloribus expedita soluta obcaecati eum aspernatur
            numquam.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi
            laudantium dicta ipsam adipisci maiores expedita at eos voluptatum
            voluptatibus repudiandae, dolor velit labore atque consequuntur sit
            facere dolorem porro quam exercitationem totam vel nisi corporis!
          </p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text1={"Why"} text2={"Choose Us"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
            quod doloribus modi deleniti, a corporis odit? Doloremque illum
            aliquam debitis?
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
            quod doloribus modi deleniti, a corporis odit? Doloremque illum
            aliquam debitis?
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
            quod doloribus modi deleniti, a corporis odit? Doloremque illum
            aliquam debitis?
          </p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  );
};

export default About;
