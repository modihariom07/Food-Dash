import React, { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Place_Order = () => {

    const { cart, food_list } = useContext(StoreContext);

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

    const totalPrice = getTotalPrice();
    const deliveryFee = totalPrice === 0 ? 0 : (totalPrice > 50 ? 0 : 5);
    const platformFee = 2;
    const taxes = 5;
    const finalTotal = totalPrice === 0 ? 0 : totalPrice + deliveryFee + platformFee + taxes;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
    };

    return (
        <div className="min-h-screen bg-[#e9ecee] py-8 font-sans text-[#282c3f] overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(-1)}
                    type="button"
                    className="flex items-center gap-2 text-sm text-[#282c3f] bg-white border border-gray-200 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:border-[#fc8019] transition-all mb-6 font-semibold group"
                >
                    <svg className="w-4 h-4 text-gray-500 group-hover:text-[#fc8019] transform group-hover:-translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    <span className="group-hover:text-[#fc8019] transition-colors">Go Back</span>
                </motion.button>

                <form className="flex flex-col lg:flex-row gap-6">

                    {/* Left Column - Delivery Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full lg:w-2/3 bg-white p-6 sm:p-8 shadow-sm rounded-2xl"
                    >
                        <h1 className="text-2xl font-bold text-[#282c3f] mb-6 border-b border-gray-100 pb-4">Add Delivery Address</h1>

                        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">First Name</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Last Name</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                                </motion.div>
                            </div>

                            <motion.div variants={itemVariants}>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Email Address</label>
                                <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="email" required />
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Street Address</label>
                                <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">City</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">State / Province</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                                </motion.div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Zip Code</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="text" required />
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Phone Number</label>
                                    <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-[#fc8019] focus:outline-none focus:ring-1 focus:ring-[#fc8019] text-sm transition-colors" type="tel" required />
                                </motion.div>
                            </div>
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
                            <h2 className="text-base font-bold text-[#3e4152] mb-4 border-b border-gray-100 pb-3">Order Summary</h2>

                            <div className="space-y-3 text-sm text-[#686b78]">
                                <div className="flex justify-between">
                                    <span>Item Total</span>
                                    <span>₹{totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Fee</span>
                                    <span>{deliveryFee === 0 ? <span className="text-blue-500">FREE</span> : `₹${deliveryFee.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Platform fee</span>
                                    <span>₹{platformFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>GST and Restaurant Charges</span>
                                    <span>₹{taxes.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="border-t border-dashed border-gray-300 my-4"></div>

                            <div className="flex justify-between items-center mb-6">
                                <span className="text-lg font-bold text-[#282c3f]">TO PAY</span>
                                <span className="text-xl font-bold text-[#282c3f]">₹{finalTotal.toFixed(2)}</span>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02, boxShadow: "0px 10px 15px -3px rgba(96, 178, 70, 0.3)" }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full bg-[#60b246] text-white font-bold text-base py-4 rounded-xl uppercase tracking-wide transition-all"
                                type="submit"
                            >
                                Proceed to Payment
                            </motion.button>
                        </div>
                    </motion.div>
                </form>
            </div>
        </div>
    );
};

export default Place_Order;
