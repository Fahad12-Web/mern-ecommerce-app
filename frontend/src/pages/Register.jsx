import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; // 👈 Toast import kiya

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!form.name || !form.email || !form.password) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);
    const regToast = toast.loading("Creating your account...");

    try {
      await axios.post("http://localhost:5000/api/users/register", form);
      
      toast.success("Registered Successfully! ✅", {
        id: regToast,
        style: { borderRadius: '12px', background: '#080a14', color: '#fff', border: '1px solid #6366f1' }
      });
      
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed ❌", {
        id: regToast,
        style: { borderRadius: '12px', background: '#080a14', color: '#fff', border: '1px solid #ef4444' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .register-page {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #080a14;
          font-family: 'DM Sans', sans-serif;
          padding: 20px;
        }

        .register-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 40px;
          border-radius: 24px;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .register-card:hover {
          border-color: rgba(99, 102, 241, 0.3);
          transform: translateY(-5px);
        }

        .register-header {
          margin-bottom: 30px;
          text-align: center;
        }

        .register-header h2 {
          font-family: 'Syne', sans-serif;
          color: #fff;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .register-header p {
          color: rgba(255, 255, 255, 0.5);
          font-size: 14px;
          margin-top: 8px;
        }

        .input-group {
          margin-bottom: 18px;
        }

        .styled-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 14px 18px;
          border-radius: 12px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          outline: none;
          transition: all 0.3s ease;
        }

        .styled-input:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: #6366f1;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.15);
        }

        .register-btn {
          width: 100%;
          padding: 14px;
          margin-top: 10px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #fff;
          font-weight: 600;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }

        .register-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
          filter: brightness(1.1);
        }

        .register-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-text {
          text-align: center;
          margin-top: 24px;
          color: rgba(255, 255, 255, 0.6);
          font-size: 14.5px;
        }

        .login-link {
          color: #818cf8;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .login-link:hover {
          color: #a5b4fc;
        }
      `}</style>

      <div className="register-page">
        <div className="register-card">
          <div className="register-header">
            <h2>Create Account</h2>
            <p>Join us and start shopping today</p>
          </div>

          <div className="input-group">
            <input 
              className="styled-input"
              placeholder="Full Name" 
              onChange={e => setForm({...form, name: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <input 
              className="styled-input"
              type="email"
              placeholder="Email address" 
              onChange={e => setForm({...form, email: e.target.value})} 
            />
          </div>

          <div className="input-group">
            <input 
              className="styled-input"
              type="password" 
              placeholder="Create Password" 
              onChange={e => setForm({...form, password: e.target.value})} 
            />
          </div>

          <button onClick={register} className="register-btn" disabled={loading}>
            {loading ? "Processing..." : "Create Account"}
          </button>

          <p className="login-text">
            Already have an account? <Link to="/login" className="login-link">Login here</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;