import Layout from '@/components/layouts/Layout';
import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import AboutUS1 from '../Assets/images/AboutUS4.png';
import dynamic from 'next/dynamic';

// Dynamically load tab content components with memoization
const AboutRazviDarulifta = dynamic(() => import('@/components/CmptAbout/AboutRazviDarulifta'), {
  loading: () => <p>Loading About Info...</p>,
  ssr: false,
});

const OurPersonalities = dynamic(() => import('@/components/CmptAbout/OurPersonalities'), {
  loading: () => <p>Loading Personalities...</p>,
  ssr: false,
});

const About = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'personalities'>('about');

  // Use useMemo for tab button rendering to avoid recalculating on every render
  const tabButtons = useMemo(() => {
    return (
      <div className="d-lg-flex justify-content-between gap-4 bg-white p-4 rounded-lg shadow-md mt-4" style={{ display: 'flex' }}>

<button
          onClick={() => setActiveTab('personalities')}
          className={`btnabout flex items-center justify-center gap-2 text-lg font-semibold px-6 py-3 rounded-lg transition-all duration-300 ${activeTab === 'personalities'
            ? 'bg-green-600 text-white'
            : 'border border-gray-400 bg-white text-black'
            }`}
        >
        <span className="text-xl"></span> <strong style={{fontSize:'17px'}}> ہمارے مشائخ و علماءs </strong>  <svg xmlns="http://www.w3.org/2000/svg" width="54" height="50" viewBox="0 0 54 54" fill={activeTab === 'personalities' ? 'white' : 'black'}>
              <path d="M28.0057 4.73632C27.6934 4.58027 27.3491 4.49902 27 4.49902C26.6509 4.49902 26.3066 4.58027 25.9943 4.73632L13.2863 11.0903L14.1345 11.3378L14.211 11.3626L27 15.6263L39.78 11.3648L40.6642 11.0656L28.0057 4.73632ZM11.25 22.4978V15.1808L12.825 15.6443L15.75 16.6186V22.4978C15.75 23.0946 15.5129 23.6669 15.091 24.0888C14.669 24.5108 14.0967 24.7478 13.5 24.7478C12.9033 24.7478 12.331 24.5108 11.909 24.0888C11.4871 23.6669 11.25 23.0946 11.25 22.4978ZM18 20.2478C18 19.2938 18.1485 18.3736 18.423 17.5118L26.289 20.1331C26.7505 20.2868 27.2495 20.2868 27.711 20.1331L35.577 17.5118C35.9703 18.749 36.0913 20.0566 35.9317 21.3449C35.7722 22.6332 35.3358 23.8718 34.6525 24.9756C33.9692 26.0794 33.0552 27.0223 31.9733 27.7396C30.8913 28.457 29.667 28.9318 28.3842 29.1314C27.1015 29.3311 25.7908 29.2509 24.542 28.8964C23.2932 28.5418 22.1358 27.9213 21.1494 27.0774C20.1629 26.2335 19.3707 25.1862 18.8271 24.0074C18.2835 22.8285 18.0013 21.546 18 20.2478Z" />
              <path d="M32.175 29.8711C32.4332 29.6172 32.7488 29.4295 33.0951 29.3237C33.4414 29.218 33.808 29.1973 34.164 29.2636C39.105 30.1928 42.75 34.8481 42.75 39.7103V44.5478C42.75 47.3153 40.4302 49.3696 37.8 49.3696H16.2C13.572 49.3696 11.25 47.3131 11.25 44.5478V39.7103C11.25 34.8931 14.8275 30.2828 19.692 29.2951C20.0489 29.2229 20.418 29.2384 20.7676 29.3403C21.1171 29.4422 21.4368 29.6274 21.699 29.8801L26.9865 34.9651L32.175 29.8711Z" />
            </svg>
      </button>

      <button
          onClick={() => setActiveTab('about')}
          className={`btnabout flex items-center justify-center gap-2 text-lg font-semibold px-6 py-3 rounded-lg transition-all duration-300 ${activeTab === 'about'
            ? 'bg-green-600 text-white'
            : 'border border-gray-400 bg-white text-black'
            }`}
        >
      
        <span className="text-xl"></span> <strong style={{fontSize:'17px'}}>رضوی دارالافتاء کے بارے میں</strong>  <svg xmlns="http://www.w3.org/2000/svg" width="57" height="50" viewBox="0 0 57 56" fill="none">
              <path
                d="M18.0427 7C19.0092 7 19.7927 7.7835 19.7927 8.75V10.3293C20.6054 10.5478 21.3327 10.8961 21.9746 11.3741C23.0994 12.208 23.8124 13.3225 24.2549 14.435C24.761 15.695 24.9597 17.0513 25.0007 18.2683H27.9878V22.3659H24.9146V27.9146H49.5V49H42.3293V36.7073H27.9878V49H10.5732V22.3659H7.5V18.2683H10.4871C10.5281 17.0513 10.7268 15.695 11.2308 14.435C11.6754 13.3225 12.3884 12.208 13.5132 11.3741C14.1551 10.8961 14.8824 10.5478 15.6951 10.3293V8.75C15.6951 7.7835 16.4786 7 17.4451 7H18.0427ZM14.5888 18.2683H20.899C20.8621 17.4713 20.729 16.6518 20.4503 15.9552C20.2127 15.3611 19.9013 14.937 19.5304 14.6645C19.1801 14.4002 18.6392 14.1707 17.7439 14.1707C16.8486 14.1707 16.3098 14.4022 15.9553 14.6624C15.5865 14.937 15.2751 15.359 15.0354 15.9552C14.7588 16.6518 14.6277 17.4713 14.5888 18.2683ZM14.6707 22.3659V44.9024H20.8171V22.3659H14.6707Z"
                fill={activeTab === 'about' ? 'white' : 'black'}
              />
              <path
                d="M38.2284 48.992H32.082V40.7969H38.2284V48.992Z"
                fill={activeTab === 'about' ? 'white' : 'black'}
              />
            </svg>
      </button>

    </div>
    );
  }, [activeTab]);

  return (
    <Layout>
      <section className="Aboutus">

        <div  style={{ textAlign: 'justify' }}>

          <Image
            src={AboutUS1}
            alt="About Us"
            width={1920}
            height={550}
            layout="responsive"
            priority
            className="rounded"
          />
          <div className="container">
            <div className="col-12">
              {/* Tab Navigation */}
              {tabButtons}

              {/* Tab Content */}
              <div className="mt-6">
                {activeTab === 'about' ? <AboutRazviDarulifta /> : <OurPersonalities />}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default React.memo(About);