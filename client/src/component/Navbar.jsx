import React from 'react'
import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
// import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About-us', href: '#' },
  { name: 'Details', href: '#' },
]

export default function Navbar({ onLoginClick = () => {}, user = null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 shadow-2xl">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
          }
        }

        .nav-link {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: -100%;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #fff, transparent);
          transition: left 0.3s ease;
        }

        .nav-link:hover::before {
          left: 100%;
        }

        .nav-link:hover {
          color: #fff;
          transform: translateY(-2px);
        }

        .login-btn {
          position: relative;
          overflow: hidden;
          animation: slideUp 0.6s ease;
        }

        .login-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.2);
          transition: left 0.3s ease;
        }

        .login-btn:hover::before {
          left: 100%;
        }

        .login-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
        }

        .brand-name {
          background: linear-gradient(135deg, #fff, #e0e7ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          font-size: 1.5rem;
          letter-spacing: -0.5px;
          animation: slideDown 0.6s ease;
        }

        .mobile-menu-enter {
          animation: slideDown 0.3s ease;
        }

        .nav-item-mobile {
          transition: all 0.2s ease;
        }

        .nav-item-mobile:hover {
          background-color: rgba(255, 255, 255, 0.1);
          padding-left: 1.5rem;
        }
      `}</style>
    
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Name */}
        <div className="flex lg:flex-1">
          <a href="#" className="flex items-center gap-2 font*:
          -bold text-xl text-white transition-transform duration-300 hover:scale-105 ">
            <span className="brand-name">Book Store</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2.5 text-white transition-transform duration-300 hover:scale-110"
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <XMarkIcon className="size-6 transition-transform duration-300 rotate-90" />
            ) : (
              <Bars3Icon className="size-6 transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link text-sm font-semibold text-gray-50 transition-colors duration-300"
              style={{
                animation: `slideDown 0.6s ease ${index * 0.1}s both`,
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Login Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <button
            onClick={onLoginClick}
            className="login-btn relative px-6 py-2.5 rounded-lg bg-white/95 text-blue-700 font-semibold text-sm transition-all duration-300 hover:bg-white"
            style={{
              animation: `slideUp 0.6s ease 0.3s both`,
            }}
          >
            {user ? `Hi, ${user.name || user.email}` : 'Login'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-enter lg:hidden bg-gradient-to-b from-blue-600 to-blue-800 border-t border-blue-500">
          <div className="space-y-2 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="nav-item-mobile block px-3 py-2.5 rounded-lg text-white font-semibold text-base transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onLoginClick}
              className="login-btn w-full mt-4 px-6 py-2.5 rounded-lg bg-white/95 text-blue-700 font-semibold text-sm transition-all duration-300 hover:bg-white"
            >
              {user ? `Hi, ${user.name || user.email}` : 'Login'}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}     
    
