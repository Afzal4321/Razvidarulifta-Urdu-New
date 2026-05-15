import React, { useMemo } from 'react';
import { FaBook, FaHandsHelping, FaGlobe } from 'react-icons/fa';
import AboutImag from '../../Assets/Images/chair.png';

const AboutUs = React.memo(() => {
  const aboutContent = useMemo(() => ({
    heading: 'تعارف',
    subHeading: 'رضوی دار الافتا',
    description: `ھ ۱۲۴۶ میں مسند افتا کی بنیاد اعلی حضرت امام احمد رضا قدس سرہٗ کے جد امجد قطب الوقت حضرت مولانا مفتی رضا علی خان قدس سرہٗ نے رکھی تھی ۔ اس وقت سے امروز تک دین کا یہ اہم اور مشکل ترین کام پوری تحقیق و دیانت کے ساتھ مشائخ خانوادئہ رضویہ انجام دیتے آئے اور دے رہے ہیں ، جس کی جلی شہادت اور منہ بولتا ثبوت ان کے فتاواجات کے عظیم مجموعات: فتاوی رضویہ ، فتاوی مفتی اعظم ہند ، فتاوی حجۃ الاسلام ، فتاوی تاج الشریعہ وغیرہم ہیں ، جن کو دیکھ کر بخوبی اندازہ لگایا جا سکتا ہے`, 
  }), []);

  return (
    <section className="About">
      <div className="container">
        <div className="row">
        <div className="col-12 col-lg-6">

            <div className="about-img">
              <img src={AboutImag.src} className="img-fluid" alt="About Image" loading="lazy" />
            </div>
            
          </div>
          
          <div className="col-12 col-lg-6">
            <div className="about-content">
              <h3 className='text-right'>{aboutContent.heading}</h3>
              <h2 className='text-right'>{aboutContent.subHeading}</h2>
              <p className='text-right'>{aboutContent.description}</p>
             
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
});

export default AboutUs;
