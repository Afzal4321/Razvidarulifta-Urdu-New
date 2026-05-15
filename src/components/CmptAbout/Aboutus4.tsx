import React from 'react';
import Image from 'next/image';
import AboutUS4 from '../../Assets/images/AboutUS4.jpeg';

const Aboutus4 = () => {
  return (
    <div>
      <div className="d-lg-flex justify-content-center align-items-start gap-4">

        {/* Image Block */}
        <div className="col-12 col-lg-3">
          <img
            src={AboutUS4.src}
            alt="About Us"
            width={400}
            height={400}
            className="rounded img-fluid"
            style={{ objectFit: "cover" }}
            loading="lazy"
          />
        </div>

        {/* Text Block */}
        <div className="col-12 col-lg-9 d-flex flex-column justify-content-center" style={{ minHeight: "400px" }}>
          <p className="mt-4 text-gray-700 text-right" style={{ lineHeight: "1.8" }}>
            ۱۲۴۶ ھ میں مسند افتا کی بنیاد اعلی حضرت امام احمد رضا قدس سرہٗ کے جد امجد قطب الوقت حضرت مولانا مفتی رضا علی خان قدس سرہٗ نے رکھی تھی ۔ اس وقت سے امروز تک دین کا یہ اہم اور مشکل ترین کام پوری تحقیق و دیانت کے ساتھ مشائخ خانوادئہ رضویہ انجام دیتے آئے اور دے رہے ہیں ، جس کی جلی شہادت اور منہ بولتا ثبوت ان کے فتاواجات کے عظیم مجموعات: فتاوی رضویہ ، فتاوی مفتی اعظم ہند ، فتاوی حجۃ الاسلام ، فتاوی تاج الشریعہ وغیرہم ہیں ، جن کو دیکھ کر بخوبی اندازہ لگایا جا سکتا ہے کہ یہاں معیار تحقیق ، طلب حقائق ، احکام شرعیہ کی تفتیش میں درک و مہارت کس درجہ کا ہے ، فقہ و فتاوی سے شغل و شغف اور مطالعہ کتب فتاوی کے شائقین کو یہ اندازہ لگانا کچھ مشکل نہیں ، کیونکہ سب جانتے ہیں کہ اگر فتاوی رضویہ کی اعلی تحقیقات و ترجیحات نہ ہوتیں ، تو بعد کے مفتیان کرام کے لیے مذہب کے اقوال مختلفہ میں قول راجح کا اخذ اور مسائل جدیدہ میں استخراج حکم حد درجہ دشوار بلکہ اکثروں کے لیے ناقابل رسائی ہوتا ۔
          </p>
        </div>

      </div>
    </div>
  );
};


export default React.memo(Aboutus4);
