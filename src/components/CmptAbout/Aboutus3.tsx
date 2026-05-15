import React from 'react';
import Image from 'next/image';
import AboutUS33 from '../../Assets/images/AboutUS3.jpeg';

const Aboutus3 = () => {
  return (
    <div>
      <div className="d-lg-flex justify-content-center align-items-stretch gap-4">

        {/* Text Section */}
        <div className="col-12 col-lg-9 d-flex flex-column justify-content-center">
          <p className="mt-4 text-gray-700 text-right" style={{ lineHeight: '1.8' }}>
            ہند ستان کے صوبہ اتر پردیش کے ممتاز اور نمایاں ضلع بریلی شریف میں موجود خانقاہ عالیہ قادریہ رضویہ خدمات دین کے حوالے سے قطعاً محتاج تعارف نہیں ۔ یہ خانقاہ ایک عرصۂ دراز سے مسلمانان اہل سنت کے عقائد و اعمال کی اصلاح کے حوالے سے ہر گوشہ ، حلقہ اور طبقہ میں مرکزی حیثیت کی مالک ہے ۔ اس خانقاہ نے فتوی نویسی کے میدان میں نمایاں اور امتیازی کارنامہ انجام دیا ہے جس کی نظیر ہند و پاک بلکہ جمیع بلاد اسلام میں شاید ہی کہیں موجود ہو ۔ امت مسلمہ کو پیش آنے والے عام و خاص ، قدیم و جدید اور نوپید مسائل و احکام شرعیہ کے حل کے لیے خانوادئہ اعلی حضرت قدس سرہٗ سے تحریراً اور تقدیراً فتاوی صادر ہوتے ہوئے پوری دو صدیاں مکمل ہونے کے قریب ہیں ۔
          </p>
        </div>

        {/* Image Section */}
        <div className="col-12 col-lg-3 d-flex align-items-stretch">
          <img
            src={AboutUS33.src}
            alt="About Us"
            className="rounded img-fluid w-100 h-100"
            style={{ objectFit: "cover" }}
            loading="lazy"
          />
        </div>

      </div>
    </div>
  );
};



export default React.memo(Aboutus3);
