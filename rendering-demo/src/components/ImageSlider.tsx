"use client";

import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const ImageSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="image-slider-container">
      <Slider {...settings}>
        <div>
          <img src="/test.jpg" alt="1" />
        </div>
        <div>
          <img src="https://cdn.pixabay.com/photo/2018/08/04/11/30/draw-3583548_1280.png" alt="2" />
        </div>
        <div>
          <img src="/test.jpg" alt="3" />
        </div>
      </Slider>
    </div>
  );
}
