import { AiOutlineSearch } from "react-icons/ai";
import { HiMenu, HiX } from "react-icons/hi";
import { useState } from "react";
import logo from "../../assets/images/logo.png";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="w-full shadow">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-4 md:px-6">
                {/* Logo */}
                <img src={logo} alt="Rosun Logo" className="w-28 md:w-32" />

                {/* Search Bar (hidden on small screens) */}
                <div className="hidden md:flex flex-grow max-w-xl mx-6 border border-gray-300 rounded-full overflow-hidden">
                    <input
                        type="text"
                        placeholder="Search by category, products or brand"
                        className="flex-grow px-4 py-2 focus:outline-none"
                    />
                    <button className="bg-[#10A31F] text-white px-6 flex items-center gap-2">
                        <AiOutlineSearch /> SEARCH
                    </button>
                </div>

                {/* Right Icons (hidden on small screens) */}
                <div className="hidden md:flex items-center gap-6 text-sm">
                    <div className="flex items-center justify-center gap-1">
                        <i className="bi bi-person text-xl"></i>
                        <span className="font-medium">My Account</span>
                    </div>
                    <i className="bi bi-heart text-xl"></i>
                    <i className="bi bi-cart text-xl"></i>
                </div>

                {/* Hamburger Menu Icon (visible on small screens) */}
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                    </button>
                </div>
            </div>

            {/* Bottom Nav */}
            <div
                className={`bg-[#10A31F] text-white px-4 md:px-6 ${menuOpen ? "py-3" : "py-0"
                    } md:py-3 transition-all duration-300`}
            >
                {/* Desktop nav links */}
                <div className="hidden md:flex items-center justify-center text-lg gap-[2rem] font-medium">
                    <span>Home</span>
                    <span>About</span>
                    <span>Pages</span>
                    <span>Blog</span>
                    <span>Contact</span>
                </div>

                {/* Mobile nav links (toggleable) */}
                {menuOpen && (
                    <div className="flex flex-col md:hidden mt-2 space-y-3 text-white text-base font-medium">
                        <span>Home</span>
                        <span>About</span>
                        <span>Pages</span>
                        <span>Blog</span>
                        <span>Contact</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;
