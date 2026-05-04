import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          font-family: 'DM Sans', sans-serif;
transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          background: ${scrolled
            ? "rgba(8, 10, 20, 10.95)"
            : "rgba(8, 10, 20, 0.7)"};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid ${scrolled
            ? "rgba(259,102,241,0.25)"
            : "rgba(255,255,255,0.05)"};
          box-shadow: ${scrolled
            ? "0 8px 40px rgba(0.9,0.9,0.9,0.4)"
            : "none"};
        }

        .navbar-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 32px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* ---- LOGO ---- */
        .logo-link {
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(99,102,241,0.5);
          flex-shrink: 0;
        }

        .logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.5px;
        }

        .logo-text span {
          color: #818cf8;
        }

        /* ---- DESKTOP LINKS ---- */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
        }

        .nav-link {
          position: relative;
          text-decoration: none;
          color: rgba(255,255,255,0.65);
          font-size: 14.5px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.25s ease;
          letter-spacing: 0.2px;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
          border-radius: 2px;
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: #fff;
          background: rgba(255,255,255,0.06);
        }

        .nav-link:hover::after {
          width: 60%;
        }

        .nav-link.active {
          color: #fff;
          background: rgba(99,102,241,0.15);
        }

        .nav-link.active::after {
          width: 60%;
        }

        /* ---- CART BADGE ---- */
        .cart-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          color: rgba(255,255,255,0.65);
          font-size: 14.5px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.25s ease;
        }

        .cart-link:hover {
          color: #fff;
          background: rgba(255,255,255,0.06);
        }

        .cart-badge {
          position: absolute;
          top: 3px;
          right: 8px;
          width: 16px;
          height: 16px;
          background: #6366f1;
          border-radius: 50%;
          font-size: 10px;
          font-weight: 700;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 8px rgba(99,102,241,0.8);
        }

        /* ---- LOGOUT BUTTON ---- */
        .logout-btn {
          text-decoration: none;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          padding: 9px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(99,102,241,0.35);
          letter-spacing: 0.3px;
          margin-left: 8px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .logout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(99,102,241,0.55);
          background: linear-gradient(135deg, #7c7ff5, #9d70f7);
        }

        .logout-btn:active {
          transform: translateY(0);
        }

        /* ---- DIVIDER ---- */
        .nav-divider {
          width: 1px;
          height: 22px;
          background: rgba(255,255,255,0.1);
          margin: 0 8px;
        }

        /* ---- HAMBURGER ---- */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .hamburger:hover {
          background: rgba(255,255,255,0.08);
        }

        .ham-line {
          display: block;
          width: 24px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }

        .hamburger.open .ham-line:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger.open .ham-line:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .hamburger.open .ham-line:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* ---- MOBILE MENU ---- */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 68px;
          left: 0;
          right: 0;
          background: rgba(8, 10, 20, 0.98);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(99,102,241,0.2);
          padding: 16px 24px 24px;
          flex-direction: column;
          gap: 6px;
          z-index: 999;
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .mobile-menu.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }

        .mobile-link {
          text-decoration: none;
          color: rgba(255,255,255,0.7);
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 500;
          padding: 13px 18px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }

        .mobile-link:hover, .mobile-link.active {
          background: rgba(99,102,241,0.12);
          border-color: rgba(99,102,241,0.25);
          color: #fff;
        }

        .mobile-logout {
          text-decoration: none;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          padding: 14px 18px;
          border-radius: 10px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 8px;
          box-shadow: 0 4px 20px rgba(99,102,241,0.4);
          transition: all 0.3s ease;
        }

        .mobile-logout:hover {
          box-shadow: 0 6px 28px rgba(99,102,241,0.6);
          opacity: 0.92;
        }

        .mobile-divider {
          height: 1px;
          background: rgba(255,255,255,0.07);
          margin: 8px 0;
        }

        /* ---- RESPONSIVE ---- */
        @media (max-width: 768px) {
          .navbar-inner {
            padding: 0 20px;
          }

          .desktop-nav {
            display: none;
          }

          .hamburger {
            display: flex;
          }

          .mobile-menu {
            display: flex;
          }
        }

        @media (max-width: 380px) {
          .logo-text {
            font-size: 19px;
          }
        }

        /* ---- SPACER so content doesn't go under fixed navbar ---- */
        .navbar-spacer {
          height: 68px;
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-inner">

          {/* LOGO */}
          <Link to="/home" className="logo-link">
            <div className="logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 10a4 4 0 01-8 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="logo-text">E<span>-</span>Shop</span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center" }}>
            <ul className="nav-links">
              <li>
                <Link
                  to="/home"
                  className={`nav-link ${isActive("/home") ? "active" : ""}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className={`cart-link ${isActive("/cart") ? "active" : ""}`}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <circle cx="9" cy="21" r="1" fill="currentColor"/>
                    <circle cx="20" cy="21" r="1" fill="currentColor"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61h9.72a2 2 0 001.98-1.61L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Cart
                </Link>
              </li>
            </ul>

            <div className="nav-divider" />

            <Link to="/login" className="logout-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="16 17 21 12 16 7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="12" x2="9" y2="12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
              Logout
            </Link>
          </div>

          {/* HAMBURGER */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="ham-line" />
            <span className="ham-line" />
            <span className="ham-line" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/home" className={`mobile-link ${isActive("/home") ? "active" : ""}`}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Home
        </Link>

        <Link to="/cart" className={`mobile-link ${isActive("/cart") ? "active" : ""}`}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <circle cx="9" cy="21" r="1" fill="currentColor"/>
            <circle cx="20" cy="21" r="1" fill="currentColor"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61h9.72a2 2 0 001.98-1.61L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Cart
        </Link>

        <div className="mobile-divider" />

        <Link to="/login" className="mobile-logout">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="16 17 21 12 16 7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="21" y1="12" x2="9" y2="12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
          Logout
        </Link>
      </div>

      <div className="navbar-spacer" />
    </>
  );
}

export default Navbar;