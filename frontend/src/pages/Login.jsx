import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; 

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      return toast.error("Email and password are required!");
    }

    setLoading(true);
    const loginToast = toast.loading("Verifying credentials...");

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });
      
      localStorage.setItem("user", JSON.stringify(res.data));
      
      toast.success("Login Success! ✅", {
        id: loginToast,
        style: { borderRadius: '12px', background: '#080a14', color: '#fff', border: '1px solid #4ade80' }
      });

      setTimeout(() => navigate("/home"), 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials ❌", {
        id: loginToast,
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

        .login-page {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #080a14;
          font-family: 'DM Sans', sans-serif;
          padding: 20px;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 40px;
          border-radius: 24px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .login-card:hover {
          border-color: rgba(99, 102, 241, 0.3);
          transform: translateY(-5px);
        }

        .login-header {
          margin-bottom: 32px;
          text-align: center;
        }

        .login-header h2 {
          font-family: 'Syne', sans-serif;
          color: #fff;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .login-header p {
          color: rgba(255, 255, 255, 0.5);
          font-size: 14px;
          margin-top: 8px;
        }

        .input-group {
          margin-bottom: 20px;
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

        .login-btn {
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

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
          filter: brightness(1.1);
        }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .register-text {
          text-align: center;
          margin-top: 24px;
          color: rgba(255, 255, 255, 0.6);
          font-size: 14.5px;
        }

        .register-link {
          color: #818cf8;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .register-link:hover {
          color: #a5b4fc;
          text-decoration: underline;
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Please enter your details to login</p>
          </div>

          <div className="input-group">
            <input 
              className="styled-input"
              type="email" 
              placeholder="Email address" 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div className="input-group">
            <input 
              className="styled-input"
              type="password" 
              placeholder="Password" 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          <button onClick={login} className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="register-text">
            Don't have an account? <Link to="/register" className="register-link">Create one</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;