"use client";
import React from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const isSeller = useSelector((state) => state.user.isSeller);
  const cartItems = useSelector((state) => state.cart.items);

  // Cart count calculate karen
  const cartCount = Object.values(cartItems).reduce((total, quantity) => {
    return quantity > 0 ? total + quantity : total;
  }, 0);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700">
      <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push("/")}
        src={assets.logo}
        alt="logo"
      />

      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="hover:text-gray-900 transition">
          Home
        </Link>
        <Link href="/all-products" className="hover:text-gray-900 transition">
          Shop
        </Link>
        <Link href="/" className="hover:text-gray-900 transition">
          About Us
        </Link>
        <Link href="/" className="hover:text-gray-900 transition">
          Contact
        </Link>

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full hover:bg-gray-50 transition"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      <ul className="hidden md:flex items-center gap-6">
        <Image
          className="w-4 h-4 cursor-pointer"
          src={assets.search_icon}
          alt="search icon"
        />

        {/* Cart Icon with Count */}
        <button
          onClick={() => router.push("/cart")}
          className="flex items-center gap-2 hover:text-gray-900 transition relative"
        >
          <Image src={assets.bag_icon} alt="cart icon" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
          Cart
        </button>

        <button className="flex items-center gap-2 hover:text-gray-900 transition">
          <Image src={assets.user_icon} alt="user icon" />
          Account
        </button>
      </ul>

      <div className="flex items-center md:hidden gap-3">
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full hover:bg-gray-50 transition"
          >
            Seller
          </button>
        )}

        {/* Mobile Cart Icon */}
        <button
          onClick={() => router.push("/cart")}
          className="flex items-center gap-2 hover:text-gray-900 transition relative"
        >
          <Image src={assets.bag_icon} alt="cart icon" className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <button className="flex items-center gap-2 hover:text-gray-900 transition">
          <Image src={assets.user_icon} alt="user icon" className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
