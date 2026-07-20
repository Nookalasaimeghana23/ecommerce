import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";



const HomeHero = () => {
  return (
    <div className="w-full ">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          pauseOnMouseEnter: true,
        }}
        loop={true}
      >

        <SwiperSlide >
          <img src="https://img.freepik.com/free-vector/black-friday-sale-price-tag-wide-banner-with-text-space_1017-34784.jpg?semt=ais_incoming&w=740&q=80" alt="Black Friday Sale" className="w-full h-[350px]" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="https://img.magnific.com/free-vector/flat-horizontal-sale-banner-template-with-photo_23-2149000923.jpg" alt="sale" className="w-full h-[350px]" />
        </SwiperSlide>

        <SwiperSlide>
          <img src="https://t3.ftcdn.net/jpg/04/65/46/52/360_F_465465254_1pN9MGrA831idD6zIBL7q8rnZZpUCQTy.jpg" alt="sale" className="w-full h-[350px]" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeHero;