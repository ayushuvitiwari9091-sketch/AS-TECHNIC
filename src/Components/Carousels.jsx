import './CSS/Carousels.css'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import Slider1 from '../Images/Salider1.jpeg'
import Slider2 from '../Images/Salider2.jpeg'
import Slider3 from '../Images/Salider3.jpeg'

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          reverseDirection: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        loop={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide><img src={Slider1} alt="" /></SwiperSlide>
        <SwiperSlide><img src={Slider2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={Slider3} alt="" /></SwiperSlide>
      </Swiper>
    </>
  );
}
