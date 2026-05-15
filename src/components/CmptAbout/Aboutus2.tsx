import React from 'react';
import Image from 'next/image';
import AboutUS2 from '../../Assets/images/AboutUS2.jpeg';

const Aboutus2 = () => {
  return (
    <div className="d-lg-flex justify-content-center align-items-start gap-4">

      {/* Image Column */}
      <div className="col-12 col-lg-3 d-flex">
        <img
          src={AboutUS2.src}
          alt="About Us"
          className="rounded img-fluid w-100 h-auto align-self-start"
          loading="lazy"
          style={{ maxHeight: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Text Column */}
      <div className="col-12 col-lg-9 d-flex flex-column justify-content-between">
        <h3 className="text-2xl font-bold text-gray-950 text-right">
          رضوی دار الافتا
        </h3>

        <p className="mt-4 text-gray-700 text-right" style={{ lineHeight: '1.8' }}>
          اللہ عز و جل کا ارشاد ہے ’’ فاسئلوا اھل الذکر إن کنتم لا تعلمون ‘‘ جاننے وا لوں سے پوچھو اگر تم کو علم نہ ہو ۔ اس حکم ربانی کے سبب لا علموں پر لازم ہوا کہ وہ اپنے دینی امور ، عقائد و اعمال ، عبادات و معاملات اور ان کے اصول و فروع میں اہل علم کی طرف رجوع کریں ۔<br />
          دار الافتا کا قیام حقیقتاً اسی غرض کی تحصیل کے لیے ہوتا ہے کہ سائل سوال کر کے دینی رہنمائی حاصل کر لے ، دینی امور میں سوال اور اس کا تحقیقی جواب دینا کوئی معمولی کام نہیں جسے ہر کس و ناکس انجام دے سکے ، بلکہ یہ بڑا ہی پرپیچ ، مشکل و دشوار اور انتہائی پر خطر کام ہے جس کے لیے وسیع مطالعہ کے ساتھ ساتھ مدت مدیدہ کی مشق و تمرین لازم و ضروری ہے ۔ پھر یہ بھی صرف ظاہری اسباب ہیں در حقیقت توفیق الہی و تائید یزدی کے بغیر تفقہ و فہم دین کی دولت حاصل ہونا نا ممکن ہے ۔ دیگر ممالک کی طرح ہند و پاک کے جلیل علماے کرام و فقہاے عظام نے بھی فقہ و فتاوی کے میدان میں نمایاں خدمات انجام دیں اور مذہبی سوالات اور ان کے جوابات کے لیے مستقل ادارے قائم کئے جنہیں ہماری زبان میں دار الافتا کہا جاتا ہے ۔
        </p>
      </div>
    </div>
  );
};


export default React.memo(Aboutus2);
