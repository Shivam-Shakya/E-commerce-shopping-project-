import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import './Feature_Products.css';
const GetData = ({ Slider }) => {
  return (
    <>
      <div className='Swiper'>
        <Swiper
          spaceBetween={10}
          slidesPerView={4}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          {
            Slider.map((item) => (
              <SwiperSlide>
                <div key={item.id}>
                  <img src={item.image} alt="Loading...." className='slider-img' />
                  <div className='name-discount'>
                    <span className='name'>{item.discount}</span>
                  </div>
                  <p>{item.about}</p>
                  <div className='price-mrp'>
                    <p className='price'>{item.price}</p>
                    <p className='mrp'>{item.mrp}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>
      </div>
    </>
  )
}

export default GetData