import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import '../EmailVerify.css'
import { toast } from 'react-toastify'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { useEffect } from 'react'

const EmailVerify = () => {
      const context = useContext(AppContent);
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();
  const inputRefs = React.useRef([]);
  const { backendUrl, isLoggedin, userData, getUserData } = useContext(AppContent);
  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === ' ' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split(' ');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }

    })

  }
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputRefs.current.map(e => e.value)
      const otp = otpArray.join('')
      const { data } = await axios.post(backendUrl + '/api/users/verify-account', { otp })
      if (data.success) {
        toast.success(data.message);
        getUserData();
        navigate('/')
      } else {
        toast.error(data.message)
      }

    } catch (err) {
      toast.error(err.message)

    }
  }
  useEffect(() => {
    isLoggedin && userData && userData.isAccountVerified && navigate('/')

  }, [isLoggedin, userData])

  return (
    <div>
      <div className="verify-container">
        <img
          src={assets.logo}
          alt="Logo"
          className="verify-logo"
          onClick={() => navigate("/")}
        />

        <form className="verify-form" onSubmit={onSubmitHandler}>
          <h1>Email Verify OTP</h1>

          <p>
            Enter the 6-digit code sent to your email id.
          </p>

          <div className="otp-container">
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

          <button type="submit" className="verify-btn" onClick={onSubmitHandler}>
            Verify Email
          </button>
        </form>
      </div>

    </div>
  )
}

export default EmailVerify
