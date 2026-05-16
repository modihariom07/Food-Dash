import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Icons } from "../assets/icon";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Cart() {
  const { cart, food_list, removeFromCart, addToCart } = useContext(StoreContext);
  const navigate = useNavigate();

  const getTotalPrice = () => {
    let total = 0;
    food_list.forEach((item) => {
      if (cart[item._id]) {
        total += item.price * cart[item._id];
      }
    });
    return total;
  };

  const getCartItems = () => {
    return food_list.filter((item) => cart[item._id] > 0);
  };

  const cartItems = getCartItems();
  const totalPrice = getTotalPrice();
  const deliveryFee = totalPrice === 0 ? 0 : (totalPrice > 50 ? 0 : 5);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-[#e9ecee] py-8 font-sans text-[#282c3f] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-[#282c3f] bg-white border border-gray-200 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:border-[#fc8019] transition-all mb-6 font-semibold group"
        >
          <svg className="w-4 h-4 text-gray-500 group-hover:text-[#fc8019] transform group-hover:-translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          <span className="group-hover:text-[#fc8019] transition-colors">Go Back</span>
        </motion.button>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-12 flex flex-col items-center justify-center min-h-[60vh] shadow-sm rounded-2xl"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5, ease: "easeInOut" }}
              className="w-64 h-64 mb-6 opacity-80 flex items-center justify-center text-gray-200"
            >
              <Icons.Bag className="text-8xl text-orange-200" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 text-sm">You can go to home page to view more restaurants</p>
            <Link to="/" className="uppercase bg-[#fc8019] text-white font-bold py-3 px-8 text-sm rounded-lg hover:shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1">
              See Restaurants Near You
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">

            {/* Left Column - Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full lg:w-2/3 bg-white p-6 sm:p-8 shadow-sm rounded-2xl"
            >
              <div className="border-b border-gray-100 pb-4 mb-6 flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-[#282c3f]">Secure Checkout</h1>
                  <p className="text-sm text-gray-500 mt-1">{cartItems.length} items in your cart</p>
                </div>
              </div>

              <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item._id}
                      layout
                      variants={itemVariants}
                      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                      className="flex items-start gap-4 pb-6 border-b border-dashed border-gray-200 last:border-0 last:pb-0 group"
                    >
                      <div className="overflow-hidden rounded-xl border border-gray-100">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {/* Veg/Non-veg icon indicator */}
                              {item.isVeg === false ? (
                                <span className="w-4 h-4 border-2 border-red-600 rounded-sm flex items-center justify-center">
                                  <span className="w-2 h-2 rounded-full bg-red-600"></span>
                                </span>
                              ) : (
                                <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center">
                                  <span className="w-2 h-2 rounded-full bg-green-600"></span>
                                </span>
                              )}
                              <h3 className="text-base font-medium text-[#3e4152]">{item.name}</h3>
                            </div>
                            <p className="text-sm text-gray-500">{item.category}</p>
                            <p className="text-sm font-medium text-[#3e4152] mt-2">₹{item.price}</p>
                          </div>

                          <div className="flex flex-col items-end gap-3">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-gray-200 bg-white rounded-lg shadow-sm overflow-hidden transition-colors hover:border-green-500">
                              <motion.button whileTap={{ scale: 0.9 }} onClick={() => removeFromCart(item._id)} className="px-3 py-1 text-gray-500 hover:bg-green-50 hover:text-green-600 font-bold text-lg leading-none transition-colors">−</motion.button>
                              <span className="px-2 py-1 text-sm font-bold text-green-600 min-w-[28px] text-center">{cart[item._id]}</span>
                              <motion.button whileTap={{ scale: 0.9 }} onClick={() => addToCart(item._id)} className="px-3 py-1 text-green-600 hover:bg-green-50 font-bold text-lg leading-none transition-colors">+</motion.button>
                            </div>
                            <p className="font-bold text-sm text-[#282c3f]">₹{(item.price * cart[item._id]).toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Optional: Add note section */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="mt-6 bg-[#f9f9f9] p-4 rounded-xl flex items-start gap-3 border border-gray-100 transition-shadow hover:shadow-md"
              >
                <input type="text" placeholder="Any suggestions? We will pass it on..." className="bg-transparent border-none outline-none text-sm w-full text-[#3e4152] placeholder-gray-500" />
              </motion.div>
            </motion.div>

            {/* Right Column - Bill Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full lg:w-1/3"
            >
              <div className="bg-white p-6 shadow-sm sticky top-6 rounded-2xl">
                <h2 className="text-base font-bold text-[#3e4152] mb-4">Bill Details</h2>

                <div className="space-y-3 text-sm text-[#686b78]">
                  <div className="flex justify-between">
                    <span>Item Total</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>{deliveryFee === 0 ? <span className="text-blue-500">FREE</span> : `₹${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t border-gray-100 my-2"></div>
                  <div className="flex justify-between text-[#3e4152]">
                    <span>Platform fee</span>
                    <span>₹2.00</span>
                  </div>
                  <div className="flex justify-between text-[#3e4152]">
                    <span>GST and Restaurant Charges</span>
                    <span>₹5.00</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-gray-300 my-4"></div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-[#282c3f]">TO PAY</span>
                  <span className="text-xl font-bold text-[#282c3f]">₹{(totalPrice + deliveryFee + 2 + 5).toFixed(2)}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0px 10px 15px -3px rgba(96, 178, 70, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/order')}
                  className="w-full bg-[#60b246] text-white font-bold text-base py-4 rounded-xl uppercase tracking-wide transition-all"
                >
                  Proceed to Checkout
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
