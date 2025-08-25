import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaClock, FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

import logo from "../../assets/images/logo.png"
import footerBG from "../../assets/images/footerBG.jpg"
import payment from "../../assets/images/payment.png"
const Footer = () => {
    return (
        <div
            className="text-gray-800 text-sm pt-16 px-4 md:px-16"
            style={{
                backgroundImage: `url(${footerBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
                <div className="space-y-4 col-span-1">
                    <div className="text-3xl font-bold text-black flex items-center gap-2">
                        <img src={logo} alt="Rosun" />
                    </div>
                    <p>Roshun Is A Online Grocery Shop. We Are Selling Grocery Products</p>

                    <div className="space-y-4 mt-4">
                        <div className="flex items-center gap-2">
                            <FaPhoneAlt className="text-green-600" />
                            <p><strong>+123 4567 8901</strong></p>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-green-600" />
                            <p>123 Main Street, Anytown, California 90210 USA</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaEnvelope className="text-green-600" />
                            <p>Support@Domain.Com</p>
                        </div>

                    </div>

                    <div className="mt-5 flex gap-4">
                        <div className="text-gray-600 border h-[33px] w-[33px] flex justify-center items-center p-[5px] rounded-full  cursor-pointer hover:bg-[#10A31F] hover:text-[white]" ><i class="bi bi-facebook"></i></div>
                        <div className="text-gray-600 border h-[33px] w-[33px] flex justify-center items-center p-[5px] rounded-full  cursor-pointer hover:bg-[#10A31F] hover:text-[white]"  ><i class="bi bi-instagram"></i></div>
                        <div className="text-gray-600 border h-[33px] w-[33px] flex justify-center items-center p-[5px] rounded-full cursor-pointer hover:bg-[#10A31F] hover:text-[white]" ><i class="bi bi-twitter"></i></div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold border-l-4 border-yellow-400 pl-2 mb-3">Company</h3>
                    <ul className="space-y-4">
                        <li>About Us</li>
                        <li>Delivery Information</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Condition</li>
                        <li>Contact Us</li>
                        <li>Careers</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-semibold border-l-4 border-yellow-400 pl-2 mb-3">Quick Links</h3>
                    <ul className="space-y-4">
                        <li>About Company</li>
                        <li>Articles & Blogs</li>
                        <li>Flash Sales</li>
                        <li>Checkout</li>
                        <li>FAQs Page</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-semibold border-l-4 border-yellow-400 pl-2 mb-3">Support</h3>
                    <ul className="space-y-4">
                        <li>My Account</li>
                        <li>Payment Method</li>
                        <li>License & Permit</li>
                        <li>Our Partners</li>
                        <li>Support Center</li>
                        <li>Shopping Cart</li>
                    </ul>
                </div>

            </div>

            <div className="border-t border-gray-200 pt-4 pb-8 flex flex-col md:flex-row justify-between items-center text-gray-600">
                <p>Copyright 2025 ©Rosun. All Rights Reserved.</p>
                <div className="flex gap-4 mt-2 md:mt-0">
                    <img src={payment} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Footer;
