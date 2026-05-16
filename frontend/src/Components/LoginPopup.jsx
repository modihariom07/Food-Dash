import { useState, useEffect, useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import axios from "axios";


const LoginPopup = ({ onClose, isSignupMode = false }) => {

  const [isSignup, setIsSignup] = useState(isSignupMode);
  
  const { url, setToken } = useContext(StoreContext);

  const [data, setData] = useState({
    fullname: "",
    username: "",
    email: "",
    mobile: "",
    password: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (isSignup) {
      newUrl += "/api/user/register";
    } else {
      newUrl += "/api/user/login";
    }

    try {
      const response = await axios.post(newUrl, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        onClose();
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  // to off background scrooling
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* ── HEADER ── */}
        <div className="px-8 pt-6 pb-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          {/* Top row - logo + close */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Food <span className="text-orange-500">Dash</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-orange-500 text-sm font-bold transition-all duration-200"
            >
              ✕
            </button>
          </div>

          {/* Title & subtitle */}
          <h2 className="text-lg font-bold text-gray-900">
            {isSignup ? "Create your account" : "Sign in to your account"}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {isSignup
              ? "Fill in the details below to get started"
              : "Enter your credentials to continue"}
          </p>
        </div>

        {/* ── BODY ── */}
        <div className="px-8 pt-6 pb-8">
          {/* Tab switcher */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setIsSignup(false)}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${!isSignup
                  ? "text-orange-500 border-orange-500"
                  : "text-gray-500 border-transparent hover:text-gray-700"
                }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 border-b-2 -mb-px ${isSignup
                  ? "text-orange-500 border-orange-500"
                  : "text-gray-500 border-transparent hover:text-gray-700"
                }`}
            >
              Sign Up
            </button>
          </div>

          <form
            onSubmit={onLogin}
            className="flex flex-col gap-5"
          >
            {/* ── SIGNUP FIELDS ── */}
            {isSignup && (
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullname"
                    value={data.fullname}
                    onChange={onChangeHandler}
                    placeholder="John Doe"
                    required
                    className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={data.username}
                    onChange={onChangeHandler}
                    placeholder="johndoe123"
                    required
                    className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mobile
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      value={data.mobile}
                      onChange={onChangeHandler}
                      placeholder="+91 98765..."
                      required
                      className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={data.email}
                      onChange={onChangeHandler}
                      placeholder="john@mail.com"
                      required
                      className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── LOGIN FIELD ── */}
            {!isSignup && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={data.username}
                  onChange={onChangeHandler}
                  placeholder="Enter your username"
                  required
                  className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
                />
              </div>
            )}

            {/* ── PASSWORD ── */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>
                {!isSignup && (
                  <span className="text-xs font-semibold text-orange-500 hover:text-orange-600 cursor-pointer hover:underline transition-colors duration-200">
                    Forgot password?
                  </span>
                )}
              </div>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={onChangeHandler}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 bg-white rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-200"
              />
            </div>

            {/* Terms - signup only */}
            {isSignup && (
              <label className="flex items-start gap-3 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 w-4 h-4 accent-orange-500 cursor-pointer"
                />
                <span className="text-xs text-gray-600 leading-relaxed">
                  I agree to the{" "}
                  <span className="text-orange-500 font-semibold cursor-pointer hover:underline">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-orange-500 font-semibold cursor-pointer hover:underline">
                    Privacy Policy
                  </span>
                </span>
              </label>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold text-sm py-2.5 rounded-lg transition-all duration-200 shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300 mt-2"
            >
              {isSignup ? "Create Account" : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs font-semibold text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Toggle */}
          <p className="text-center mt-6 text-sm text-gray-600">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <span
              onClick={() => setIsSignup(!isSignup)}
              className="ml-2 text-orange-500 font-bold cursor-pointer hover:text-orange-600 hover:underline transition-colors duration-200"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
