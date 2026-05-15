'use client';

import Layout from '@/components/layouts/Layout';
import { useEffect, useState } from 'react';
import Group287 from '../Assets/Images/Icons/Group 2287.svg';
import Group288 from '../Assets/Images/Icons/Group 2288.svg';
import { AskfatawasendMails, PageGetfatawah_master, postCreateAskFatawa } from '@/services/Manage_services';
import { toast } from 'react-toastify';
import Login from '@/components/Auth/Login';
import { useAuth } from '@/context/AuthContext'; // 👈 Import Auth Context

interface FatawaMaster {
  fatawah_master_MID: number;
  title: string;
}

export default function AskFatwa() {
  const [message, setMessage] = useState('');
  const [fatawahMaster, setFatawahMaster] = useState<FatawaMaster[]>([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const { isLoggedIn, login } = useAuth(); // 👈 Use global auth state

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    madahab: '',
    occupation: '',
    gender: '',
    country: '',
    state: '',
    category: '',
    title: '',
    question: '',
    fatawah_master_MID: '',
    terms: false,
  });

  useEffect(() => {
    const userSession = sessionStorage.getItem('user');
    if (userSession !== 'true') {
      setIsLoginModalOpen(true);
    }

    fetchFatawahMaster();
  }, []);

  const fetchFatawahMaster = async () => {
    try {
      const response = await PageGetfatawah_master();
      if (response?.statusCode === 200) {
        setFatawahMaster(response.data);
      } else {
        toast.error('Failed to fetch fatawah master.');
      }
    } catch (error) {
      console.error('Error fetching fatawah master:', error);
      toast.error('Error fetching fatawah master.');
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    const userSession = sessionStorage.getItem('user');
    if (userSession !== 'true') {
      setIsLoginModalOpen(true);
    }

  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }

    const {
      name,
      email,
      mobile,
      madahab,
      occupation,
      gender,
      country,
      state,
      title,
      question,
      fatawah_master_MID
    } = formData;

    if (
      !name || !email || !mobile || !madahab || !occupation || !gender || !country || !state ||
      !title || !question || !fatawah_master_MID
    ) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const requestData = {
      fatawah_master_MID: Number(fatawah_master_MID),
      fatawah_title: title,
      fatawah_description: question,
      type: formData.category || 'Islamic Finance',
      Status: true,
      Question: question,
      Answer: '',
      FullName: name,
      EmailID: email,
      MobileNo: mobile,
      Madahab: madahab,
      Occupation: occupation,
      Gender: gender,
      Country: country,
      state: state,
      Created_By: 'Website',
    };

    try {

      const response = await postCreateAskFatawa(requestData);
      console.log("response", response);
      // ✅ Send email only after successful fatawa submission
      const emailResponse = await AskfatawasendMails({
        name: requestData.FullName,
        email: requestData.EmailID,
        question: requestData.Question,
      });
      console.log("emailResponse", emailResponse);
      if (emailResponse?.isSuccess) {
        console.log('Email sent successfully.');
      } else {
        console.warn('Email failed to send.');
      }

      if (response?.statusCode === 200 || response?.isSuccess) {
        toast.success('Fatawa submitted successfully.');
        setMessage('Fatawa submitted successfully.');
        setFormData({
          fatawah_master_MID: '',
          name: '',
          email: '',
          mobile: '',
          madahab: '',
          occupation: '',
          gender: '',
          country: '',
          state: '',
          category: '',
          title: '',
          question: '',
          terms: false,
        });
      } else {
        toast.error(response?.message || 'Failed to submit fatawa.');
      }
    } catch (error) {
      console.error('Error submitting fatawa:', error);
      toast.error('Error submitting fatawa.');
    }
  };

  const handleLoginSuccess = () => {
    login(); // ✅ Global login state
    sessionStorage.setItem('user', 'true'); // optional
    setIsLoginModalOpen(false);
    toast.success('Login successful!');
  };

  const getTranslatedTitle = (ftwId: string): string => {
    switch (ftwId) {
      case "2":
        return "عقیدہ / ایمان";
      case "3":
        return "اوراد و وظائف";
      case "4":
        return "سیرت، فضائل و مناقب";
      case "5":
        return "آداب";
      case "6":
        return "طہارت کے مسائل";
      case "7":
        return "خواتین کے مسائل";
      case "8":
        return "نماز کے مسائل";
      case "9":
        return "تلاوت کے احکام";
      case "10":
        return "جنازے کے مسائل";
      case "11":
        return "روزہ، تراویح اور اعتکاف";
      case "13":
        return "قربانی کے مسائل";
      case "14":
        return "حج و عمرہ";
      case "15":
        return "نکاح کے مسائل";
      case "16":
        return "طلاق کے مسائل";
      case "17":
        return "ازدواجی زندگی";
      case "18":
        return "تجارت و خرید و فروخت";
      case "19":
        return "جائز و ناجائز";
      case "20":
        return "وراثت کے مسائل";
      case "21":
        return "متفرق مسائل";
      case "29":
        return "ٹیسٹ";
      default:
        return ftwId;
    }
  };

  return (
    <Layout>
      <div className="ask-fatwa-form">
        <div className="ask-fatawa-title">
          <img src={Group287.src} alt="Group 287" />
          <h3 className="form-title"><strong>فتوی معلوم کریں</strong></h3>
          <img src={Group288.src} alt="Group 288" />
        </div>

        <div
          className="instructions"
          dir="rtl"
          lang="ur"
          style={{ textAlign: "right" }}
        >
          <p className="pheadline">استفتاء فارم</p>
          <ol
            className="askphead"
            style={{ listStyleType: 'none', padding: 0, margin: 0 }}
          >
            <li>١. سوال پوچھنے سے پہلے فتاویٰ سیکشن میں اپنے سوال کا جواب تلاش کرلیں۔</li>
            <li>٢. فتویٰ کے لئے تقریباً دس دن انتظار کریں، سوالات کی کثرت کی وجہ سے جواب میں تاخیر ہوجاتی ہے۔</li>
            <li>٣. سوال مختصر ہونا چاہئے ورنہ جواب میں تاخیر ہوسکتی ہے۔</li>
            <li>٤. جواب آپ کے دئے گئے ای میل ایڈریس پر ارسال کیا جائے گا، اس لئے درست ای میل ایڈریس درج کریں۔</li>
            <li>٥. ہر سوال کے لئے ایک 'سوال' باکس میں پوچھیں، متعلقہ سوالات کو مختلف باکسوں میں علیحدہ کریں۔</li>
          </ol>
        </div>


        <form style={{ padding: '10px' }} onSubmit={handleSubmit}>
          <div className="form-group row text-right">
            <div className="col-md-6 order-2 order-md-1">
              <label htmlFor="email" className='text-success'>
                <strong> <span style={{color:'red'}}> * </span>&nbsp;ای میل</strong>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 order-1 order-md-2">
              <label htmlFor="name" className='text-success'>
                <strong><span style={{color:'red'}}> * </span>&nbsp;نام</strong>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          <div className="form-group row text-right">
            <div className="col-md-6 order-2 order-md-1">
              <label htmlFor="madahab" className='text-success'><strong><span style={{color:'red'}}> * </span>&nbsp;پیشہ</strong></label>
              <select id="madahab" className="text-right" style={{ fontSize: '9px' }} name="madahab" value={formData.madahab} onChange={handleChange}>
                <option value="">مذہب کا انتخاب کریں</option>
                <option value="حنفی">حنفی</option>
                <option value="شافعی">شافعی</option>
                <option value="مالکی">مالکی</option>
                <option value="حنبلی">حنبلی</option>
              </select>
            </div>
            <div className="col-md-6 order-1 order-md-2">
              <label htmlFor="mobile" className='text-success'><strong><span style={{color:'red'}}> * </span>&nbsp;موبائل</strong></label>
              <input
                type="tel"
                id="mobile"
                className="text-right"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                //   placeholder="...اپنا موبائل نمبر درج کریں"
                required
              />
            </div>
          </div>

          <div className="form-group row text-right">
            <div className="col-md-6 order-2 order-md-1">
              <label htmlFor="gender" className='text-success'><strong><span style={{color:'red'}}> * </span> &nbsp;جنس</strong></label>
              <select id="gender" className="text-right" style={{ fontSize: '9px' }} name="gender" value={formData.gender} onChange={handleChange}>
                <option value="">جنس منتخب کریں</option>
                <option value="مرد">مرد</option>
                <option value="عورت">عورت</option>
                <option value="کہنا پسند نہیں">کہنا پسند نہیں</option>
              </select>
            </div>
            <div className="col-md-6 order-1 order-md-2">
              <label htmlFor="occupation" className='text-success'><strong> <span style={{color:'red'}}> * </span> &nbsp;مذہب</strong></label>
              <input
                type="text"
                id="occupation"
                className="text-right"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
              //  placeholder="...اپنی پیشہ ورانہ حیثیت درج کریں"
              />
            </div>
          </div>

          <div className="form-group row text-right">
            <div className="col-md-6 order-2 order-md-1">
              <label htmlFor="state" className='text-success'><strong><span style={{color:'red'}}> * </span> &nbsp;صوبہ</strong></label>
              <input
                type="text"
                id="state"
                className="text-right"
                name="state"
                value={formData.state}
                onChange={handleChange}
              //  placeholder="...اپنے صوبے کا نام درج کریں"
              />
            </div>
            <div className="col-md-6 order-1 order-md-2">
              <label htmlFor="country" className='text-success'><strong> <span style={{color:'red'}}> * </span> &nbsp; ملک</strong></label>
              <input
                type="text"
                id="country"
                className="text-right"
                name="country"
                value={formData.country}
                onChange={handleChange}
              //  placeholder="...اپنے ملک کا نام درج کریں"
              />
            </div>
          </div>

          <div className="form-group row text-right">
            <div className="col-md-6 order-2 order-md-1">
              <label htmlFor="title" className='text-success'><strong> <span style={{color:'red'}}> * </span> &nbsp; سوال کا عنوان</strong></label>
              <input
                type="text"
                id="title"
                className="text-right"
                name="title"
                value={formData.title}
                onChange={handleChange}
                //placeholder="...سوال کا عنوان درج کریں"
                required
              />
            </div>
            <div className="col-md-6 order-1 order-md-2">
              <label htmlFor="category" className='text-success'>
                <strong> <span style={{color:'red'}}> * </span> &nbsp; سوال کا زمرہ</strong>
              </label>
              <select
                id="fatawah_master_MID"
                className="text-right"
                name="fatawah_master_MID"
                value={formData.fatawah_master_MID}
                onChange={handleChange}
                style={{ fontSize: '9px' }}
                required
              >
                <option value="">زمرہ منتخب کریں</option>
                {fatawahMaster.map((fatawah) => (
                  <option
                    key={fatawah.fatawah_master_MID}
                    value={fatawah.fatawah_master_MID}
                  >
                    {getTranslatedTitle(fatawah.fatawah_master_MID.toString())}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="form-group text-right">
            <label htmlFor="question" className='text-success'><strong> <span style={{color:'red'}}> * </span> &nbsp; آپ کا سوال</strong></label>
            <textarea
              id="question"
              name="question"
              className="text-right"
              rows={4}
              value={formData.question}
              onChange={handleChange}
              //   placeholder="...اپنا سوال یہاں درج کریں"
              required
            ></textarea>
          </div>

          <div className="d-flex justify-content-center">
            <button type="submit" className="btn btn-success">
              <strong>سوال ارسال کریں</strong>
            </button>
          </div>

          {message && (
            <label className="submission-message" style={{ color: 'red', marginTop: '8px' }}>
              {message}
            </label>
          )}
        </form>
      </div>

      {/* ✅ Corrected Login Modal usage */}
      {isLoginModalOpen && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}
    </Layout>
  );
}