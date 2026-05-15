import React from 'react'
import logo from '../../Assets/Images/logowhite.svg';

const Footer = () => {
    return (
        <div>
            <footer dir="rtl" style={{ direction: "rtl", textAlign: "right" }}>
                <div className="container">
                    <div className="row">

                        {/* Logo & Address */}
                        <div className="col-12 col-lg-4 text-right">
                            <div className="logo-foot">
                                <div className="w-[124.15px] pb-[3.18px] left-[68.57px] top-[16.40px] absolute border-b-[0.80px] border-white/60 inline-flex flex-col justify-start items-start">
                                    <img src={logo.src} alt="Footer Logo" style={{ width: '215px' }} />
                                </div>
                                <p>
                                    رضوی دار الافتاء، درگاہ اعلیٰ حضرت <br />
                                    سوداگران، بریلی، انڈیا، 243001
                                </p>
                            </div>
                        </div>

                        {/* Sitemap */}
                        <div className="col-6 col-lg-2 text-right">
                            <div className="foot-nav">
                                <h2>سائٹ میپ</h2>
                                <ul>
                                    <li><a href="/">ھوم</a></li>
                                    <li><a href="/Fatawa">فتاوی</a></li>
                                    <li><a href="/Book">کتب</a></li>
                                    <li><a href="/Articals">مضامین</a></li>
                                    <li><a href="/About">ہمارا تعارف</a></li>
                                </ul>
                            </div>
                        </div>

                        {/* Home links */}
                        <div className="col-6 col-lg-2 text-right">
                            <div className="foot-nav">
                                <h2>ھوم</h2>
                                <ul>
                                    <li><a href="/Fatawa">ہمارے فتاوی</a></li>
                                    <li><a href="/Book">ہماری کتب</a></li>
                                    <li><a href="#">ہمارے مضامین</a></li>
                                </ul>
                            </div>
                        </div>

                        {/* Head Office + Socials */}
                        <div className="col-12 col-lg-4 text-right">
                            <div className="foot-address">
                                <h2>صدر دفتر</h2>
                                <address>
                                    رضوی دار الافتاء، درگاہ اعلیٰ حضرت<br />
                                    سوداگران، بریلی، انڈیا، 243001
                                </address>

                                <a
                                    href="mailto:razvidarulifta@gmail.com"
                                    style={{
                                        textDecoration: 'none',
                                        color: '#d8d7d7',
                                        display: 'inline-flex',
                                        alignItems: 'center'
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        fill="white"
                                        viewBox="0 0 24 24"
                                        style={{ marginLeft: '8px' }} // since RTL, space on left
                                    >
                                        <path d="M12 13.065L0 6.532v10.935h24V6.532L12 13.065zM12 11.047L24 4H0l12 7.047z" />
                                    </svg>
                                    razvidarulifta@gmail.com
                                </a>
                            </div>

                            <div className="social-icons mt-3">
                                <h3>سوشل روابط</h3>
                                <ul style={{ display: "flex", gap: "10px", padding: 0 }}>
                                    <li><a target="_blank" href="#"><i className="fa fa-google"></i></a></li>
                                    <li><a target="_blank" href="#"><i className="fa fa-facebook"></i></a></li>
                                    <li><a target="_blank" href="#"><i className="fa fa-whatsapp"></i></a></li>
                                    <li><a target="_blank" href="#"><i className="fa fa-instagram"></i></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="row mt-3">
                        <div className="col-12 text-center">
                            <div className="copyright">
                                <p>&copy;2025-26 رضویہ دار الافتاء۔ جملہ حقوق محفوظ ہیں۔</p>
                                <p>نقل کی اجازت نہیں۔ دستبرداری: مواد صرف معلوماتی مقاصد کے لیے ہے۔</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Footer
