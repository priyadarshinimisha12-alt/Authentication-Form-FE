import React from "react";
import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaPhone } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import icone from "../assets/icone.jpg";
import handleSubmit from "../components/handleSubmitFunction";

const Dashboard = () => {
  const [formData, setFormData] = useState({
      username: "",
      password: "",
      email: "",
      phone: "",
      dob: ""
    });

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };
  return (
    
    <div className="registration-form">
      <div className="shooting-star star1"></div>
      <div className="shooting-star star2"></div>
      <div className="shooting-star star3"></div>
      <div className="twinkle star-dot1"></div>
      <div className="twinkle star-dot2"></div>
      <div className="twinkle star-dot3"></div>
      <div className="twinkle star-dot4"></div>
      <div className="twinkle star-dot5"></div>
      <div className="twinkle star-dot6"></div>
      <div className="twinkle star-dot7"></div>
      <div className="twinkle star-dot8"></div>
      <div className="twinkle star-dot9"></div>
      <div className="twinkle star-dot10"></div>
      <form onSubmit={(e)=>handleSubmit(e,formData,setFormData)}>
        <div className="top-section">
          <div className="text-center mb-4">
            <img
              src={icone}
              alt="icone"
              className="icone"
            />
            <div className="welcome-badge">
              <h1>✨Welcome to MY APP✨</h1>
                <p>Register • Explore • Start Your Journey</p>
            </div>
          </div>
        </div>
        
        <div className="scroll-content">
          <div className="input-box">
            <FaUser className="icon"/>
            <input
              type="text"
              name="username"
              placeholder="Username"
               value={formData.username}
               onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaLock className="icon"/>
            <input
              type="password"
              name="password"
             placeholder="Password"
             value={formData.password}
             onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaEnvelope className="icon"/>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaPhone className="icon"/>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <FaCalendarAlt className="icon"/>
            <input
              type="date"
              name="dob"
              placeholder="Date of Birth"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div className="form-group text-center">
            <button
              type="submit"
              className="create-account"
            >
              Create Account
            </button>
          </div>
          <div className="social-media">
            <h5>Sign up with social media</h5>

          <div className="social-icons">
            <a href="#">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#">
              <i className="bi bi-google"></i>
            </a>
            <a href="#">
              <i className="bi bi-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      </form>

      

    </div>
  );
};

export default Dashboard;