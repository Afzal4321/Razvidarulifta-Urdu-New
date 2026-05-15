import React, { useMemo } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';

// Import images from the public/Images folder
import SliderImage1 from '../../Assets//Images/slider1.jpg';
import SliderImage2 from '../../Assets//Images/slider2.jpg';
import SliderImage3 from '../../Assets//Images/slider3.jpg';
import SliderImage4 from '../../Assets//Images/slider4.jpg';
import SliderImage5 from '../../Assets//Images/slider5.jpg';

const slidesData = [
  {
    image: SliderImage1,
    title: 'روزمرہ کی <span class="green-clr">اسلامی</span> رہنمائی',
    desc: 'روزمرہ کے اسلامی معاملات پر مستند جوابات حاصل کریں اور ذہنی سکون پائیں۔',
    className: 'slide-1', // Add a class name
  },
  {
    image: SliderImage2,
    title: 'شادی اور خاندان سے متعلق <span class="green-clr1">بصیرتیں</span>',
    desc: 'رشتہ داریوں اور خاندانی کرداروں پر ماہرین کی رائے حاصل کریں، جو سنی روایت پر مبنی ہو۔',
    className: 'slide-2', // Add a class name
  },
  {
    image: SliderImage3,
    title: '<span class="green-clr">اخلاقی</span> زندگی اور مالیات',
    desc: 'ذاتی کردار، مالیات، اور کاروبار کے بارے میں اسلامی اصولوں کے مطابق اخلاقی نقطہ نظر دریافت کریں۔',
    className: 'slide-3', // Add a class name
  },
  {
    image: SliderImage4,
    title: '<span class="green-clr">علماء</span> سے رابطہ کریں',
    desc: 'قرآن و سنت کی روشنی میں اسلامی احکام کو سمجھنے کے لیے باعلم علماء سے رابطہ کریں۔',
    className: 'slide-4', // Add a class name
  },
  {
    image: SliderImage5,
    title: 'روزمرہ زندگی میں <span class="green-clr">ایمان</span>',
    desc: 'روحانی طور پر بلند کرنے والے مواد اور رہنمائی کے ساتھ ایمان کو اپنی روزمرہ زندگی کا حصہ بنائیں۔',
    className: 'slide-5', // Add a class name
  },
];


const MySwiperComponent = () => {
  const slides = useMemo(() => {
    return slidesData.map((slide, index) => (
      <SwiperSlide key={index}>

        <div className="caption-wrapper">
          <div className="caption-bg"></div>
          <div className="caption-txt">
            <div className="caption-area">
              <h2 dangerouslySetInnerHTML={{ __html: slide.title }} />
              <p className="d-none d-lg-block">{slide.desc}</p>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <a className="btn-explore" href="#">
                  ابھی دریافت کریں۔
                </a>
              </div>

            
            </div>
          </div>
        </div>


        <div
          className={`slide-image-wrapper ${slide.className}`} // Use the class name here
        >
          <Image
            src={slide.image}
            alt={`Slide ${index + 1}`}
            layout="fill"
            objectFit="cover"
            priority={index === 0}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      </SwiperSlide>
    ));
  }, []);

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}

      //autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{
        clickable: true,
        renderBullet: (index, className) => {
          return `<div class="owl-dot ${className}"><span></span></div>`; // Note: backticks for template literal
        },
      }}
      style={{ width: '100%', height: '550px' }} // Swiper overall height, adjust as needed
    >
      {slides}
    </Swiper>

  );
};

export default MySwiperComponent;