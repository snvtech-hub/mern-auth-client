import React from 'react'
import { useState, useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import '../Login.css'
import { AppContent } from '../context/AppContext'
import axios from 'axios';
import { toast } from 'react-toastify'

const Login = () => {
  const [state, setState] = useState('Login');
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate();
  const {backendUrl, setIsLoggedin,getUserData} = useContext(AppContent)
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      axios.defaults.withCredentials = true;
      if (state === "Sign Up") {
        const { data } = await axios.post(
          backendUrl + "/api/users/register",
          {
            name,
            email,
            password,
          }
        );

        if (data.success) {
          setIsLoggedin(true);
          await getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          backendUrl + "/api/users/login",
          {
            email,
            password,
          }
        );

        if (data.success) {
          setIsLoggedin(true);
          await getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong"
      );
    }
  };
  return (
    <div className="login-container">

      <img src={assets.logo} className="logo" alt="" />

      <div className="login-card">

        <h2>
          {state === "Sign Up" ? "Create Account" : "Login"}
        </h2>

        <p>
          {state === "Sign Up"
            ? "Create your account"
            : "Login to your account"}
        </p>

        <form onSubmit={onSubmitHandler}>
          {state === 'Sign Up' && (<div className="input-box">
            <img src={assets.person_icon} alt="" />
            <input onChange={e => setName(e.target.value)}
              type="text"
              placeholder="Full Name"
              required
            />
          </div>)}


          <div className="input-box">
            <img src={assets.mail_icon} alt="" />
            <input onChange={e => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              required
            />
          </div>

          <div className="input-box">
            <img src={assets.lock_icon} alt="" />
            <input
              onChange={e => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              required
            />
          </div>
          <p onClick={() => (navigate('/reset-password'))} className="forgot-password">
            Forgot password?
          </p>

          <button className="login-btn">
            {state}
          </button>

        </form>
        {state === 'Sign Up' ? (
          <p onClick={() => navigate('/login')}
            className="account-text">
            Already have an account?{" "}
            <span className="account-link"
              onClick={() => setState("Login")}>Login here</span>
          </p>
        ) : (
          <p onClick={() => navigate('/')}
            className="account-text">
            Don't have an account?{" "}
            <span
              className="account-link"
              onClick={() => setState("Sign Up")}
            >
              Sign up
            </span>
          </p>
        )}

      </div>

    </div>
  )
}

export default Login
