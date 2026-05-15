// src/app/components/Login.tsx
'use client';
import { signIn } from "next-auth/react";
import React, { useState, useEffect } from 'react';
import { UserLoginCheck, Userlogincreate, ForgotPasswordRequest } from '@/services/Manage_services';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Mail, Lock, User, X } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';

type FormData = {
  FullName?: string;
  Email: string;
  Password: string;
};

type LoginProps = {
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
};

const Login: React.FC<LoginProps> = ({ onClose, onLoginSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({ FullName: '', Email: '', Password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    const { FullName, Email, Password } = formData;

    try {
      if (isForgotPassword) {
        if (!Email) {
          setErrorMessage('براہ کرم ای میل درج کریں۔');
          setLoading(false);
          return;
        }
        const response = await ForgotPasswordRequest(Email);
        if (response?.isSuccess) {
          toast.success('پاس ورڈ ری سیٹ ہدایات آپ کے ای میل پر بھیجی گئیں۔');
          setIsForgotPassword(false);
        } else {
          toast.error(response?.message || 'ری سیٹ لنک بھیجنے میں ناکامی۔');
        }
        setLoading(false);
        return;
      }

      if (isSignup) {
        if (!FullName || !Email || !Password) {
          setErrorMessage('تمام خانے لازمی ہیں۔');
          setLoading(false);
          return;
        }

        const signupResponse = await Userlogincreate({ FullName, Email, Password });
        if (signupResponse?.isSuccess) {
          toast.success('رجسٹریشن کامیاب! براہ کرم لاگ ان کریں۔');
          setIsSignup(false);
          setFormData({ FullName: '', Email, Password });
        } else {
          toast.error(signupResponse?.data?.message || 'رجسٹریشن ناکام۔');
        }
        setLoading(false);
      } else {
        if (!Email || !Password) {
          setErrorMessage('ای میل اور پاس ورڈ لازمی ہیں۔');
          setLoading(false);
          return;
        }

        const loginResponse = await UserLoginCheck({ Email, Password });
        if (!loginResponse?.userDetails || !loginResponse.isSuccess) {
          toast.error('غلط لاگ ان تفصیلات۔');
          setLoading(false);
          return;
        }

        const userData = loginResponse.userDetails;
        sessionStorage.setItem('user', 'true');
        localStorage.setItem('userData', JSON.stringify(userData));

        toast.success('لاگ ان کامیاب!');
        onLoginSuccess(userData);
        onClose();
      }
    } catch (err: any) {
      console.error('Auth Error:', err);
      toast.error(err?.response?.data?.message || 'کچھ غلط ہوگیا۔');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal d-block" tabIndex={-1} role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} dir="rtl">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content border-0 shadow-lg rounded-3">
          
          {/* Header */}
          <div className="modal-header border-0">
            <h5 className="modal-title w-100 text-end" style={{textAlign:'right'}}>
              {isSignup ? (
                'رجسٹر کریں'
              ) : isForgotPassword ? (
                'پاس ورڈ بھول گئے؟'
              ) : (
                <>
                  <span className="fw-bold">واپس میں خوش آمدید</span><br />
                  <span className="fw-normal text-muted">رضویہ دارالافتاء بریلی</span>
                </>
              )}
            </h5>
            <button
              type="button"
              className="btn btn-light rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: '36px', height: '36px' }}
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="modal-body">
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            
            <form onSubmit={handleSubmit}>
              {isSignup && (
                <div className="mb-3">
                  <label  style={{textAlign:'right'}} className="form-label text-success"><span className="text-danger">*</span> پورا نام</label>
                  <div className="input-group flex-row-reverse">
                    <input
                      type="text"
                      className="form-control text-end"
                      name="FullName"
                      value={formData.FullName}
                      onChange={handleChange}
                      required
                    />
                    <span className="input-group-text bg-light"><User size={18} /></span>
                  </div>
                </div>
              )}

              <div className="mb-3">
                <label  style={{textAlign:'right'}} className="form-label text-success"><span className="text-danger">*</span> ای میل</label>
                <div className="input-group flex-row-reverse">
                  <input
                    type="email"
                    className="form-control text-end"
                    name="Email"
                    value={formData.Email}
                    onChange={handleChange}
                    required
                  />
                  <span className="input-group-text bg-light"><Mail size={18} /></span>
                </div>
              </div>

              {!isForgotPassword && (
                <div className="mb-3">
                  <label  style={{textAlign:'right'}} className="form-label text-success"><span className="text-danger">*</span> پاس ورڈ</label>
                  <div className="input-group flex-row-reverse">
                    
                  <button
              
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control text-end"
                      name="Password"
                      value={formData.Password}
                      onChange={handleChange}
                      required
                    />
                  
                    <span className="input-group-text bg-light"><Lock size={18} /></span>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-success w-100" disabled={loading}>
                {loading
                  ? 'برائے مہربانی انتظار کریں...'
                  : isForgotPassword
                  ? 'ری سیٹ لنک بھیجیں'
                  : isSignup
                  ? 'رجسٹر کریں'
                  : 'لاگ ان کریں'}
              </button>

              {!isSignup && !isForgotPassword && (
                <div className="mt-2 text-start">
                  <button type="button" className="btn btn-link p-0" onClick={() => setIsForgotPassword(true)}>
                    پاس ورڈ بھول گئے؟
                  </button>
                </div>
              )}

              {!isForgotPassword && (
                <>
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <hr className="w-50" />
                    <span className="mx-2 text-muted">یا</span>
                    <hr className="w-50" />
                  </div>

                  <button
                    type="button"
                    className="btn btn-light w-100 mt-3 d-flex align-items-center justify-content-center border"
                    style={{ borderRadius: '8px' }}
                    onClick={() => signIn("google")}
                  >
                    <FcGoogle className="ms-2" size={22} /> 
                    گوگل کے ساتھ جاری رکھیں
                  </button>
                </>
              )}

              <p className="mt-3 text-center" style={{justifyContent:'space-between',display:'flex'}}>
                {isSignup ? (
                  <>کیا آپ کا پہلے سے اکاؤنٹ ہے؟{' '}
                    <button type="button" className="btn btn-link p-0" onClick={() => setIsSignup(false)}>
                      یہاں لاگ ان کریں
                    </button>
                  </>
                ) : isForgotPassword ? (
                  <>کیا آپ کو پاس ورڈ یاد ہے؟{' '}
                    <button type="button" className="btn btn-link p-0" onClick={() => setIsForgotPassword(false)}>
                      یہاں لاگ ان کریں
                    </button>
                  </>
                ) : (
                  <>نیا صارف؟{' '}
                    <button type="button" className="btn btn-link p-0" onClick={() => setIsSignup(true)}>
                      یہاں سائن اپ کریں
                    </button>
                  </>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
