import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import '../ResetPassword.css'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AppContent } from '../context/AppContext'

const ResetPassword = () => {
  const navigate = useNavigate();
  axios.defaults.withCredentials = true;
  const inputRefs = React.useRef([]);
  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }

    })

  }
  const { backendUrl, isLoggedin, userData } = useContext(AppContent);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassowrd] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const onSubmitEmail = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post(backendUrl + '/api/users/send-reset-otp', { email });
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && setIsEmailSent(true)

    } catch (err) {
      toast.error(err.message)

    }
  }
  const onSubmitOtp = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputRefs.current.map(e => e.value);
      setOtp(otpArray.join(''));
      setIsOtpSubmitted(true);

    } catch (err) {
      toast.error(err.message)
    }

  }

  const onSubmitNewPassword = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post(backendUrl + '/api/users/reset-password', { email, otp, password: newPassword });
      data.success ? toast.success(data.message) : toast.error(data.message)
      if (data.success) {
        navigate("/login");
      }
    } catch (err) {
      toast.error(err.message);
    }
  }
  return (
    <div className='reset-container'>

      <img
        src={assets.logo}
        alt="Logo"
        className="verify-logo"
        onClick={() => navigate("/")}
      />
      {!isEmailSent && (
        <form className="reset-otp-form" onSubmit={onSubmitEmail}>
          <h1>Reset Password</h1>

          <p>
            Enter your registered email address
          </p>

          <div className="reset-otp-input-box">
            <img src={assets.mail_icon} alt="" />

            <input
              type="email"
              placeholder="Email id"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="reset-otp-btn">
            Submit
          </button>
        </form>
      )}

      {/*  otp input form */}
      {!isOtpSubmitted && isEmailSent && (
        <form className="reset-verify-form" onSubmit={onSubmitOtp}>
          <h1>Reset Password OTP</h1>

          <p>
            Enter the 6-digit code sent to your email id.
          </p>

          <div className="rest-otp-container">
            {Array(6)
              .fill("")
              .map((_, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  required
                  className="otp-input"
                  ref={e => inputRefs.current[index] = e}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={(e) => handlePaste(e)}
                />
              ))}
          </div>
          <button type="submit" className="reset-verify-btn">
            Submit
          </button>
        </form>
      )}


      {isOtpSubmitted && isEmailSent && (
        <form className="reset-password-form" onSubmit={onSubmitNewPassword}>
          <h1>New Password</h1>

          <p>
            Enter the New Password Below
          </p>

          <div className="reset-password-input-box">
            <img src={assets.mail_icon} alt="" />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={e => setNewPassowrd(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="reset-password-btn">
            Submit
          </button>
        </form>
      )}


    </div>
  )
}

export default ResetPassword
