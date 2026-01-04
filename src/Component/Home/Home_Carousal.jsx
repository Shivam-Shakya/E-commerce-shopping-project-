import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const Home_Carousal = () => {
  return (
    <>
      <div>
        <Swiper
          spaceBetween={50}
          slidesPerView={1}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          <SwiperSlide>
            <img src="https://www.ethnicplus.in/cdn/shop/files/7_1_0f577066-48af-4ce3-93c8-df26e75ad945.jpg?v=1758176156&width=1370" alt="Loading...." />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://www.ethnicplus.in/cdn/shop/files/6_1_153186f2-c424-4c75-b3c5-9e32b90fdaa9.jpg?v=1758176156&width=1370" alt="Loading...." />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://www.ethnicplus.in/cdn/shop/files/4_4b861929-b1f1-4dc4-9e75-2d45af5e7b28.jpg?v=1758046724&width=1370" alt="Loading...." />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://www.ethnicplus.in/cdn/shop/files/5_1_1fa8829a-909e-4c8c-8091-d8315ec377c7.jpg?v=1758176156&width=1370" alt="Loading...." />
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  )
}

export default Home_Carousal;