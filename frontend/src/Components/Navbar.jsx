  import React, { useState, useContext } from "react";
  import { assets } from "../assets/assets";
  import { Icons } from "../assets/icon";
  import { Link, useNavigate } from "react-router-dom";
  import { StoreContext } from "../context/StoreContext";
  import { HashLink } from "react-router-hash-link";


  export default function Navbar({ onSignIn, onSignUp }) {


    const [open, setOpen] = useState(false);
    const { cart } = useContext(StoreContext);
    const navigate = useNavigate();

    // Calculate total items in cart
    const getTotalCartItems = () => {
      return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
    };

    const cartCount = getTotalCartItems();

    const handleCartClick = () => {
      navigate("/cart");
    };

    return (
      <>
        <div
          className="shadow-md px-2 
        md:px-5 md:py-5
        lg:px-5"
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/">
            <img
              src={assets.logo}
              alt="logo"
              className=" w-30 h-30 scale-100 md:w-35 md:h-35 md:scale-130 
            lg:w-30 lg:h-30 lg:scale-130"
            /></Link>
            <p className="text-4xl text-orange-500 font-medium md:hidden lg:hidden">
              Food-Dash
            </p>

            {/* Desktop Menu */}
            <ul
              className="hidden font-medium
            md:flex gap-6 md:text-lg 
            lg:gap-14 lg:text-xl
            "
            >
              <HashLink
                href=""
                to="/"
                className=" hover:text-orange-500 cursor-pointer hover:underline"
              >
                Home
              </HashLink>
              <HashLink
                to="/#explore-menu"
                className="hover:text-orange-500 cursor-pointer hover:underline"
              >
                Menu
              </HashLink>
              <HashLink
                to="/#App-download"
                className="hover:text-orange-500 cursor-pointer hover:underline"
              >
                Mobile-App
              </HashLink>
              <HashLink
                to="#Footer"
                className="hover:text-orange-500 cursor-pointer hover:underline"
              >
                Contact us
              </HashLink>
            </ul>

            {/* Right Section (Desktop only) */}
            <div className="hidden md:flex items-center gap-5 lg:gap-10">
              <Icons.Search className="text-2xl lg:text-3xl cursor-pointer hover:text-orange-500" />
              <div onClick={handleCartClick} className="relative cursor-pointer">
                <Icons.Bag className="text-2xl lg:text-3xl hover:text-orange-500 transition-all" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>

              <button
                className="px-2 py-1 border rounded-full md:py-2 lg:px-5 lg:py-2 lg:text-2xl hover:bg-orange-500 hover:text-white transition-all"
                onClick={onSignIn}
              >
                Sign-in
              </button>
              <button
                className="px-2 py-1 border rounded-full hover:bg-orange-500 hover:text-white
              md:py-2
              lg:px-5 lg:py-2 lg:text-2xl transition-all"
                onClick={onSignUp}
              >
                Sign-up
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div
              className="px-5 text-2xl md:hidden cursor-pointer"
              onClick={() => setOpen(!open)}
            >
              ☰
            </div>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="md:hidden mt-4 flex flex-col gap-4 text-center font-medium">
              <Link to="/" className="active:text-orange-500 ">Home</Link>
              <HashLink to="/#explore-menu" className="active:text-orange-500">Menu</HashLink>
              <HashLink to="/#App-download" className="active:text-orange-500 ">Mobile-App</HashLink>
              <HashLink to="#Footer" className="active:text-orange-500 ">Contact us</HashLink>

              <div className="flex justify-center gap-5 mt-2">
                <Icons.Search className="text-xl" />
                <div
                    onClick={handleCartClick}
                  className="relative cursor-pointer"
                >
                  <Icons.Bag className="text-xl hover:text-orange-500" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex justify-center gap-4 my-4">
                <button
                  onClick={onSignIn}
                  className="px-4 py-1 border rounded-full bg-orange-500 text-white transition-all hover:scale-105"
                >
                  Sign-in
                </button>
                <button
                  onClick={onSignUp}
                  className="px-4 py-1 bg-orange-500 text-white rounded-full transition-all hover:scale-105"
                >
                  Sign-up
                </button>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }
