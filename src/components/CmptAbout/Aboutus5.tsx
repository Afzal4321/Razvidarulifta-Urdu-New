import React, { Suspense } from 'react'
import AboutUS5 from '../../Assets/images/AboutUS5.jpeg';

const Aboutus5 = () => {
  return (
    <div>
      <div className="d-lg-flex justify-content-center align-items-start gap-4">

        {/* Text Section */}
        <div className="col-12 col-lg-9 d-flex flex-column justify-content-center" style={{ minHeight: "400px" }}>
          <p className="mt-4 text-gray-700 text-right" style={{ lineHeight: "1.8" }}>
            اعلی حضرت قدس سرہٗ نے پہلا فتوی ۱۲۸۶ ھ میں ۱۳ ؍ سال ۱۰ ؍ ماہ کی عمر میں تحریرفرمایا تھا ۔ اور فتوی نویسی کا یہ سلسلہ اعلی حضرت کی عمر کے آخری ایام تک جاری رہا جو تقریباً ۵۵ ؍ سال کے طویل عرصہ پر محیط ہے ۔ اس دوران آپ نے ملک و بیرونی ملک سے آنے والے ہزاروں سوالات کے تقریراً و تحریراً محققانہ جوابات ارشاد فرماے اور سینکڑوں مسائل شرعیہ کی وہ اعلی و معیاری تحقیق و تدقیق فرمائی جس کی نظیر جدید کتب فتاوی میں توکجا قدیم فتاوی میں بھی نہیں ملتی ۔ اعلی حضرت قدس سرہ فتوی نویسی کا یہ عظیم کام اپنے گھر ہی پر انجام دیتے تھے اور گھر ہی کا ایک حصہ آپ کا دار الافتا تھا مگر پھر آپ نے اپنی عمر کے اواخر میں اس دار الافتا کے نظم و نسق کی تجدید فرمائی اور اس جدید نظم و نسق کی رو سے ایک مستقل دار الافتا کا قیام فرمایا اور اس کا نام ’’ رضوی دار الافتا ‘‘ تجویز فرماکر اس کا اہتمام و انتظام اپنے ولد اصغر تاجدار اہل سنت حضور مفتی اعظم ہند قدس سرہ کے سپرد فرمایا ۔
          </p>
        </div>

        {/* Image Section */}
        <div className="col-12 col-lg-3">
          <Suspense fallback={<div>Loading image...</div>}>
            <img
              src={AboutUS5.src}
              alt="About Us"
              width={400}
              height={400}
              className="rounded img-fluid"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          </Suspense>
        </div>

      </div>
    </div>
  );
};

export default Aboutus5;
