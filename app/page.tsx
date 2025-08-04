'use client';

import Head from "next/head";
import Image from "next/image";
import React, { useState } from "react";
import entrex from "../public/entrex.png";

export default function Home() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

const serviceCategories = [
  {
    title: "Ground Transportation",
    items: [
      { name: "Executive Chauffeur Services", href: "/executive-chauffeur-services" },
      { name: "Airport Transfers", href: "/airport-transfers" },
      { name: "Employee Commute Programs", href: "/employee-commute-programs" }
    ]
  },
  {
    title: "Corporate Services",
    items: [
      { name: "Expat & Guest Handling", href: "/expat-guest-handling" },
      { name: "Centralized Billing & MIS Reports", href: "/centralized-billing-mis-reports" },
      { name: "App-Based Booking & Trip Management", href: "/app-based-booking-trip-management" }
    ]
  }
];



const services = [
  {
    title: "Executive Chauffeur Services",
    desc: "Discreet, professional chauffeurs for directors, VIPs, and senior leadership.",
    bg: "bg-blue-100 text-blue-600",
    icon: "/chaeffeur.png",
  },
  {
    title: "Airport Transfers",
    desc: "Punctual pickups and drop-offs with live flight tracking and zero waiting time.",
    bg: "bg-yellow-100 text-yellow-500",
    icon: "/airport.png",
  },
  {
    title: "Employee Commute Programs",
    desc: "Safe, app-tracked transportation for staff with route optimization and rostering.",
    bg: "bg-orange-100 text-orange-500",
    icon: "/employee.png",
  },
  {
    title: "Expat & Guest Handling",
    desc: "Hospitality-trained chauffeurs and multilingual support for global visitors and delegations.",
    bg: "bg-purple-100 text-purple-500",
    icon: "/expat.png",
  },
  {
    title: "Centralized Billing & MIS Reports",
    desc: "Transparent invoicing with detailed ride history, analytics, and corporate summaries.",
    bg: "bg-blue-100 text-blue-600",
    icon: "/centralized.png",
  },
  {
    title: "App-Based Booking & Trip Management",
    desc: "Real-time tracking, instant bookings, and secure ride monitoring via our digital platform.",
    bg: "bg-yellow-100 text-yellow-500",
    icon: "/app.png",
  },
];



  
  return (
    <>
      <Head>
        <title>ENTREX Employee Transportation Services</title>
        <meta
          name="description"
          content="Seamless, Safe, and Smart Commute Solutions for Your Workforce"
        />
      </Head>

          <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar */}
        <div className="bg-white border-b border-gray-200 text-sm font-sans">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4 py-1 text-center sm:text-left">
            <div className="text-gray-800 font-medium">bookings@entrex.in</div>
            <div className="text-gray-800 font-medium flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2">
              <span>+91 44 4953 0055</span>
              <span>+91 98400 27990</span>
              <span>+91 91767 81444</span>
            </div>
          </div>
        </div>


      {/* Main Navbar */}
      <div className="bg-white shadow-md relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image src="/entrex.png" alt="Entrex Logo" width={40} height={40} />
            <span className="font-semibold text-[28px] text-gray-800 tracking-tight">
              Entrex
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-8 relative">
            <a href="#about" className="hover:text-blue-600">About Us</a>

            {/* Services with Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <span className="hover:text-blue-600 cursor-pointer">
                Services
              </span>
              {/* Mega Menu */}
              {servicesMenuOpen && (
                <div className="absolute left-0 mt-2 w-[600px] bg-white shadow-lg rounded-lg p-6 flex space-x-8 z-50">
                  {serviceCategories.map((cat, idx) => (
                    <div key={idx}>
                      <h3 className="font-semibold mb-3 text-gray-900">{cat.title}</h3>
                      <ul>
                        {cat.items.map((item, sdx) => (
                          <li key={sdx}>
                            <a
                              href={item.href}
                              className="block py-1 px-2 rounded hover:bg-blue-50 text-gray-700"
                            >
                              {item.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a href="#tourpackages" className="hover:text-blue-600">Tour Packages</a>
            <a href="#luxurycarrentals" className="hover:text-blue-600">Luxury Car Rentals</a>
            <a href="#clients" className="hover:text-blue-600">Clients</a>
            <a href="#contact" className="hover:text-blue-600">Contact Us</a>
          </nav>

          {/* Hamburger Icon for Mobile */}
          <button
            className="lg:hidden text-blue-700 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden px-4 pb-4 space-y-2 bg-white w-full absolute left-0 top-full shadow-md z-50">
            <a href="#about" className="block text-blue-700 hover:text-blue-600">About Us</a>
            <details>
              <summary className="block text-blue-700 hover:text-blue-600 cursor-pointer">
                Services
              </summary>
              <div className="pl-4 py-2">
                {serviceCategories.map((cat, idx) => (
                  <div key={idx} className="mb-2">
                    <div className="font-semibold text-gray-900">{cat.title}</div>
                    <ul>
                      {cat.items.map((item, sdx) => (
                        <li key={sdx}>
                          <a href={item.href} className="block py-1 px-2 rounded hover:bg-blue-50 text-gray-700">{item.name}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
            <a href="#tourpackages" className="block text-blue-700 hover:text-blue-600">Tour Packages</a>
            <a href="#luxurycarrentals" className="block text-blue-700 hover:text-blue-600">Luxury Car Rentals</a>
            <a href="#clients" className="block text-blue-700 hover:text-blue-600">Clients</a>
            <a href="#contact" className="block text-blue-700 hover:text-blue-600">Contact Us</a>
          </div>
        )}
      </div>
    </header>

<section className="bg-white px-2 py-10">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-12">
    {/* LEFT: Content */}
    <div className="flex-1 flex flex-col justify-center">
      <div className="mb-6">
            <Image
              src="/tick.png"
              alt="Employee Transport Shield"
              width={80}
              height={80}
              className="mb-2"
              priority
            />
          </div>
      <p className="uppercase text-orange-500 font-semibold tracking-wider mb-3">
        Employee Transportation Services
      </p>
      <h1 className="text-4xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-9">
        Seamless, Safe, and Smart<br />
        Commute Solutions for<br />
        Your Workforce
      </h1>
      <p className="text-base text-gray-700 max-w-lg mb-6">
        ENTREX delivers tech-enabled employee transport solutions that ensure your workforce arrives on time &mdash; safely, reliably, and at scale.
      </p>
    </div>

    {/* RIGHT: Booking Form */}
    <div className="flex-1 flex justify-center items-center">
                <form
            className="w-full max-w-md bg-white rounded-3xl border border-orange-200 shadow-lg p-8"
            aria-label="Booking form"
          >
            {/* Gradient heading */}
            <div
              className="text-[22px] font-bold text-center mb-8"
              style={{
                background: "linear-gradient(90deg, #f44336, #ffa726)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Book Your Ride Instantly
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input type="text" placeholder="Full Name" className="border rounded px-3 py-2 w-full text-sm" required />
              <input type="tel" placeholder="Phone Number" className="border rounded px-3 py-2 w-full text-sm" required />
            </div>
            <div className="mb-3">
              <input type="email" placeholder="Email Address" className="border rounded px-3 py-2 w-full text-sm" required />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input type="date" className="border rounded px-3 py-2 w-full text-sm" required />
              <input type="time" className="border rounded px-3 py-2 w-full text-sm" required />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <select className="border rounded px-3 py-2 w-full text-sm" required>
                <option>Adults</option>
                <option>1</option>
                <option>2</option>
                <option>3+</option>
              </select>
              <select className="border rounded px-3 py-2 w-full text-sm">
                <option>Children</option>
                <option>0</option>
                <option>1</option>
                <option>2+</option>
              </select>
            </div>
            <div className="mb-4">
              <textarea rows={3} placeholder="Message" className="border rounded px-3 py-2 w-full text-sm" />
            </div>
            <div className="flex gap-2">
              <button
                type="reset"
                className="w-1/2 border border-gray-400 px-4 py-2 rounded-full hover:bg-gray-100 transition font-medium"
              >
                RESET
              </button>
              <button
                type="submit"
                className="w-1/2 text-white px-4 py-2 rounded-full font-semibold transition"
                style={{ background: "linear-gradient(90deg, #f44336, #ffa726)" }}
              >
                LET&apos;S BOOK NOW
              </button>
            </div>
          </form>
    </div>
  </div>
</section>


      {/* What We Offer */}
<section id="services" className="py-16 px-4 bg-gray-50">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-3xl font-bold mb-5">What We Offer</h2>
    <p className="text-base text-gray-700 mx-auto text-center mb-6">
      Our services are designed to simplify business mobility while delivering consistent, comfortable, and compliant ground transportation.
    </p>
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, idx) => (
        <div
          key={service.title}
          className="bg-white rounded-2xl p-8 flex flex-col items-start text-left h-full transition-transform hover:-translate-y-1 hover:shadow-lg border border-gray-100"
        >
          {/* ICON */}
          <div className={`mb-6 rounded-xl flex items-center justify-center w-14 h-14 text-2xl ${service.bg} border border-gray-200`}>
            <Image src={service.icon} alt="" width={32} height={32} />
          </div>
          <h3 className="font-bold text-lg mb-2">{service.title}</h3>
          <p className="text-gray-600 text-[15px]">{service.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Why ENTREX */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-stretch justify-between gap-10">
          {/* Left Side: Text Content */}
          <div className="w-full md:w-7/12 flex flex-col justify-center">
            <h2 className="text-[2rem] md:text-[2.2rem] font-bold leading-tight mb-8 md:mb-10 text-left tracking-tight font-sans">
              Why ENTREX <br /> for Employee Commute?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Card 1 */}
              <div className="flex items-start gap-4">
                <span className="bg-blue-100 text-blue-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/realtime.png" alt="GPS" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">Real-Time GPS Tracking</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    Monitor routes, driver behavior, and vehicle status through our centralized tracking system.
                  </p>
                </div>
              </div>
              {/* Card 2 */}
              <div className="flex items-start gap-4">
                <span className="bg-yellow-100 text-yellow-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/dynamic.png" alt="Shift" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">Dynamic Shift Management</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    Auto-generated rosters based on employee shift timings, integrated with your HRMS or scheduling platform.
                  </p>
                </div>
              </div>
              {/* Card 3 */}
              <div className="flex items-start gap-4">
                <span className="bg-orange-100 text-orange-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/verified.png" alt="Chauffeur" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">Verified Chauffeurs</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    All drivers undergo background checks, safety training, and etiquette certification.
                  </p>
                </div>
              </div>
              {/* Card 4 */}
              <div className="flex items-start gap-4">
                <span className="bg-purple-100 text-purple-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/pan.png" alt="Coverage" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">PAN India Coverage</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    Operations across Tier 1, Tier 2, and emerging metro regions—no location is out of reach.
                  </p>
                </div>
              </div>
              {/* Card 5 */}
              <div className="flex items-start gap-4">
                <span className="bg-green-100 text-green-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/24.png" alt="Control Room" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">24x7 Control Room</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    Round-the-clock support for routing, rescheduling, or emergency handling.
                  </p>
                </div>
              </div>
              {/* Card 6 */}
              <div className="flex items-start gap-4">
                <span className="bg-blue-100 text-blue-600 p-2 rounded-xl flex items-center justify-center h-12 w-12">
                  <img src="/data.png" alt="Reporting" className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-[1.05rem] leading-snug font-sans">Data-Driven Reporting</h3>
                  <p className="text-gray-600 text-[0.96rem] leading-relaxed font-sans">
                    MIS reports, trip logs, billing summaries, and audit trails—all available via dashboard or export.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Right Side: Image */}
          <div className="w-full md:w-5/12 flex items-center justify-center">
            <img
              src="/lady.png"
              alt="Employee commuting comfortably"
              className="rounded-2xl object-cover w-full max-w-xs md:max-w-md h-96 shadow-lg"
            />
          </div>
        </div>
      </section>


      {/* How it Works */}
  <section className="bg-white py-16 px-4">
  <div className="max-w-5xl mx-auto">
    {/* Centered Heading and Subheading in Single Line */}
    <h2 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900 mb-4 font-sans tracking-tight text-center">
      Why Your Website Is Your Best Salesperson
    </h2>
    <p className="text-gray-600 mb-10 text-base font-sans max-w-2xl mx-auto text-center">
      Choose from a wide range of well-maintained vehicles tailored for employee transportation across all business sizes and shift types.
    </p>
    <div className="flex flex-col md:flex-row items-center md:items-center gap-12">
      {/* Left: Car Image */}
      <div className="w-full md:w-[420px] flex-shrink-0 mb-8 md:mb-0">
        <div className="rounded-2xl overflow-hidden shadow-lg w-full bg-gray-100 flex items-center justify-center min-h-[330px]">
          <img
            src="/car.png"
            alt="Red car symbolic of sales tool"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {/* Right: Details */}
      <div className="w-full md:w-[420px]">
        <div className="flex flex-col gap-6">
          {/* Feature 1 */}
          <div className="flex items-start gap-4">
            <span className="bg-blue-50 text-blue-700 p-3 rounded-xl flex items-center justify-center h-12 w-12 shadow-sm">
              <img src="/award.png" alt="Hatchbacks & Sedans" className="w-8 h-8" />
            </span>
            <div>
              <h3 className="font-semibold text-lg mb-0.5 text-gray-900 font-sans">Hatchbacks & Sedans</h3>
              <p className="text-gray-600 text-sm font-sans">
                Ideal for individual pickups, senior staff, or compact city routes.
              </p>
            </div>
          </div>
          {/* Feature 2 */}
          <div className="flex items-start gap-4">
            <span className="bg-blue-50 text-blue-700 p-3 rounded-xl flex items-center justify-center h-12 w-12 shadow-sm">
              <img src="/map.png" alt="MUVs & SUVs" className="w-8 h-8" />
            </span>
            <div>
              <h3 className="font-semibold text-lg mb-0.5 text-gray-900 font-sans">MUVs & SUVs</h3>
              <p className="text-gray-600 text-sm font-sans">
                Spacious, comfortable, and perfect for small teams or mid-range commutes.
              </p>
            </div>
          </div>
          {/* Feature 3 */}
          <div className="flex items-start gap-4">
            <span className="bg-blue-50 text-blue-700 p-3 rounded-xl flex items-center justify-center h-12 w-12 shadow-sm">
              <img src="/mobile.png" alt="Mini & Large Tempo Travelers" className="w-8 h-8" />
            </span>
            <div>
              <h3 className="font-semibold text-lg mb-0.5 text-gray-900 font-sans">Mini & Large Tempo Travelers</h3>
              <p className="text-gray-600 text-sm font-sans">
                Best suited for shift-based staff transport and high-volume deployment.
              </p>
            </div>
          </div>
          {/* Feature 4 */}
          <div className="flex items-start gap-4">
            <span className="bg-blue-50 text-blue-700 p-3 rounded-xl flex items-center justify-center h-12 w-12 shadow-sm">
              <img src="/eye.png" alt="Luxury Air-Conditioned Coaches" className="w-8 h-8" />
            </span>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 font-sans">
                Luxury Air-Conditioned Coaches
                <span className="font-normal text-gray-700 text-base"> (on request)</span>
              </h3>
              <p className="text-gray-600 text-sm font-sans">
                Premium option for corporate events, long-distance staff movement, or executive group travel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="bg-white py-16 px-4">
  <div className="max-w-7xl mx-auto">
    {/* Centered heading and subtitle */}
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
      How It Works
    </h2>
    <p className="mt-2 text-gray-600 text-center text-base mb-12">
      Choose from a wide range of well-maintained vehicles tailored for employee transportation across all business sizes and shift types.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
      {/* Step 1 */}
      <div className="border border-orange-200 rounded-xl p-6 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center mb-3">
          <span className="rounded-full bg-orange-50 text-orange-500 p-2 mr-2 flex items-center justify-center h-10 w-10">
            {/* Replace with <img src="/requirement.png" ... /> for custom icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12c2.21 0 4-1.79 4-4 0-2.21-1.79-4-4-4S8 5.79 8 8c0 2.21 1.79 4 4 4z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 20c0-3.87 3.13-7 7-7h2a7 7 0 017 7" /></svg>
          </span>
          <span className="ml-auto text-[2rem] text-gray-100 font-bold">01</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 text-gray-900">Requirement Mapping</h3>
        <p className="text-gray-600 text-[15px]">We understand your workforce size, shifts, routes, and security requirements.</p>
      </div>
      {/* Step 2 */}
      <div className="border border-yellow-200 rounded-xl p-6 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center mb-3">
          <span className="rounded-full bg-yellow-50 text-yellow-500 p-2 mr-2 flex items-center justify-center h-10 w-10">
            {/* Replace with <img src="/deployment.png" ... /> for custom icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="7" y="11" width="10" height="7" rx="2" /><rect x="9" y="7" width="6" height="4" rx="1" /><rect x="11" y="4" width="2" height="3" rx="1" /></svg>
          </span>
          <span className="ml-auto text-[2rem] text-gray-100 font-bold">02</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 text-gray-900">Deployment Plan</h3>
        <p className="text-gray-600 text-[15px]">We prepare routing plans, driver assignments, and pickup/drop schedules using AI-based planning tools.</p>
      </div>
      {/* Step 3 */}
      <div className="border border-green-200 rounded-xl p-6 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center mb-3">
          <span className="rounded-full bg-green-50 text-green-500 p-2 mr-2 flex items-center justify-center h-10 w-10">
            {/* Replace with <img src="/execution.png" ... /> for custom icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="8" y="8" width="8" height="8" rx="3" /><path d="M12 4v2m0 12v2m8-8h-2M4 12H2m16.24-7.76l-1.42 1.42m-9.9 9.9l-1.42 1.42m13.44 0l-1.42-1.42m-9.9-9.9L4.34 4.34"/></svg>
          </span>
          <span className="ml-auto text-[2rem] text-gray-100 font-bold">03</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 text-gray-900">Live Execution</h3>
        <p className="text-gray-600 text-[15px]">Vehicles are dispatched on time with real-time monitoring and backup protocols.</p>
      </div>
      {/* Step 4 */}
      <div className="border border-green-200 rounded-xl p-6 bg-white shadow-sm flex flex-col h-full">
        <div className="flex items-center mb-3">
          <span className="rounded-full bg-green-50 text-green-500 p-2 mr-2 flex items-center justify-center h-10 w-10">
            {/* Replace with <img src="/billing.png" ... /> for custom icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="4" y="8" width="16" height="8" rx="4" /><path d="M2 14h20"/></svg>
          </span>
          <span className="ml-auto text-[2rem] text-gray-100 font-bold">04</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 text-gray-900">Transparent Billing</h3>
        <p className="text-gray-600 text-[15px]">Automated trip logs, easy reconciliation, and centralized invoicing.</p>
      </div>
    </div>
  </div>
</section>

 




      {/* Who We Serve */}
<section className="py-16 px-6 bg-gray-50">
  <div className="max-w-7xl mx-auto text-center">
    {/* Heading */}
    <h2 className="text-3xl font-bold mb-2">Who We Serve</h2>
    {/* Optional: Subtitle if desired */}
    <p className="text-gray-500 text-[15px] mb-12">
      Every ENTREX ride comes with thoughtful in-car provisions to ensure your comfort, safety, and satisfaction.
    </p>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center mb-10">
      {/* Card 1 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/system.png" alt="IT Companies" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">IT Companies</span>
      </div>
      {/* Card 2 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/bpo.png" alt="BPO & Call Centers" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">BPO &amp; Call Centers</span>
      </div>
      {/* Card 3 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/hospital.png" alt="Hospitals & Clinics" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Hospitals &amp; Clinics</span>
      </div>
      {/* Card 4 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/manufacturing.png" alt="Manufacturing Units" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Manufacturing Units</span>
      </div>
      {/* Card 5 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/colleges.png" alt="Colleges & Universities" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Colleges &amp; Universities</span>
      </div>
      {/* Card 6 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/business.png" alt="Business Parks" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Business Parks</span>
      </div>
      {/* Card 7 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/shared.png" alt="Shared Workspaces" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Shared Workspaces</span>
      </div>
      {/* Card 8 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/hotels.png" alt="Hotels & Hospitality" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Hotels &amp; Hospitality</span>
      </div>
      {/* Card 9 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/warehousing.png" alt="Warehousing & Logistics" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Warehousing &amp; Logistics</span>
      </div>
      {/* Card 10 */}
      <div className="bg-white rounded-xl shadow-sm flex flex-col items-center p-6 w-40 h-36">
        <img src="/government.png" alt="Government & PSU" className="w-9 h-9 mb-3" />
        <span className="text-sm font-medium text-gray-900">Government &amp; PSU</span>
      </div>
    </div>
    {/* Button */}
    <button
      className="mt-4 py-2 px-8 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-semibold text-base shadow-md transition hover:from-orange-600 hover:to-yellow-500"
      type="button"
    >
      Book Your Journey Now
    </button>
  </div>
</section>


      {/* Testimonials */}
<section className="py-16 px-6 bg-white">
  <div className="max-w-6xl mx-auto text-center">
    {/* Testimonials Tag */}
    <div className="flex justify-center mb-3">
<span className="mb-2 px-4 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-semibold text-xs shadow-md transition hover:from-orange-600 hover:to-yellow-500">
  TESTIMONIALS
</span>

    </div>
    {/* Main Heading */}
    <h2 className="text-3xl font-bold mb-14">What Our Clients Say</h2>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Card 1 */}
      <div className="bg-gray-50 rounded-2xl shadow-md p-8 flex flex-col items-start text-left h-full border border-gray-100">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.122-6.544L.487 6.41l6.574-.955L10 0l2.939 5.455 6.574.955-4.757 4.136 1.122 6.544z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-800 text-[15px] leading-relaxed mb-6">
          "Reliable, courteous, and always on time. ENTREX is more than a transport provider—they're our mobility partner."
        </p>
        <div className="flex items-center mt-auto">
          <img
            src="/image.png"
            alt="Ramesh Iyer"
            className="w-8 h-8 rounded-full mr-3 object-cover"
          />
          <div>
            <div className="font-bold text-sm text-gray-900">Ramesh Iyer</div>
            <div className="text-xs text-gray-500">Cricket Enthusiast, Mumbai</div>
          </div>
        </div>
      </div>
      {/* Card 2 */}
      <div className="bg-gray-50 rounded-2xl shadow-md p-8 flex flex-col items-start text-left h-full border border-gray-100">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.122-6.544L.487 6.41l6.574-.955L10 0l2.939 5.455 6.574.955-4.757 4.136 1.122 6.544z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-800 text-[15px] leading-relaxed mb-6">
          "As an expat, I felt completely at ease with ENTREX. Every ride was smooth, safe, and incredibly professional."
        </p>
        <div className="flex items-center mt-auto">
          <img
            src="/Image (1).png"
            alt="Sneha Pillai"
            className="w-8 h-8 rounded-full mr-3 object-cover"
          />
          <div>
            <div className="font-bold text-sm text-gray-900">Sneha Pillai</div>
            <div className="text-xs text-gray-500">Fitness Coach, Bangalore</div>
          </div>
        </div>
      </div>
      {/* Card 3 */}
      <div className="bg-gray-50 rounded-2xl shadow-md p-8 flex flex-col items-start text-left h-full border border-gray-100">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.122-6.544L.487 6.41l6.574-.955L10 0l2.939 5.455 6.574.955-4.757 4.136 1.122 6.544z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-800 text-[15px] leading-relaxed mb-6">
          "Best football I've used in a while. My entire team now orders from here—reliable and affordable."
        </p>
        <div className="flex items-center mt-auto">
          <img
            src="/Image (2).png"
            alt="Ayaan Khan"
            className="w-8 h-8 rounded-full mr-3 object-cover"
          />
          <div>
            <div className="font-bold text-sm text-gray-900">Ayaan Khan</div>
            <div className="text-xs text-gray-500">School Football Coach, Delhi</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="bg-white py-16 px-4">
  <div className="max-w-5xl mx-auto text-center">
    {/* Main Heading: bigger text */}
    <h2 className="text-3xl font-bold mb-5">
      Trusted by 1500+ popular companies
    </h2>
    {/* Subtitle: smaller text */}
    <p className="text-gray-500 text-s md:text-sm mb-35">
      Every ENTREX ride comes with thoughtful in-car provisions to ensure your comfort, safety, and satisfaction.
    </p>
    {/* Company logos grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center justify-items-center">
      <img src="/Logo.png" alt="Google" className="h-8 grayscale opacity-70" />
      <img src="/Logo (1).png" alt="Creative Market" className="h-8 grayscale opacity-70" />
      <img src="/Logo (2).png" alt="Airbnb" className="h-8 grayscale opacity-70" />
      <img src="/Logo (3).png" alt="Shopify" className="h-8 grayscale opacity-70" />
      <img src="/Logo (4).png" alt="Amazon" className="h-8 grayscale opacity-70" />
      <img src="/Logo (5).png" alt="Dropbox" className="h-8 grayscale opacity-70" />
      <img src="/Logo (6).png" alt="Spotify" className="h-8 grayscale opacity-70" />
      <img src="/Logo (7).png" alt="Asana" className="h-8 grayscale opacity-70" />
      <img src="/Logo (8).png" alt="Deliveroo" className="h-8 grayscale opacity-70" />
      <img src="/Logo (9).png" alt="Nissan" className="h-8 grayscale opacity-70" />
    </div>
  </div>
</section>

<section className="bg-white py-16 px-4">
  <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
    {/* Central laurel and heading */}
    <div className="relative flex flex-col items-center justify-center w-full mb-12">
      {/* Large, centered laurel SVG behind the heading */}
      <svg
        className="absolute left-1/2 top-8 -translate-x-1/2 pointer-events-none z-0 w-56 h-32 md:w-80 md:h-40"
        viewBox="0 0 320 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M32 92 Q64 18 160 10 Q256 18 288 92"
          stroke="#FFD700"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center z-10 relative mt-12 mb-2">
        Our Certifications
      </h2>
    </div>
    {/* Certifications Row */}
    <div className="flex flex-col md:flex-row items-center justify-center gap-14 z-10">
      {/* Left Certification Card */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 w-80 flex flex-col items-center text-center">
        <img src="/iato.png" alt="IATO Certification" className="w-20 h-20 mb-4" />
        <h3 className="font-semibold text-base mb-1 text-gray-900">
          Affiliations: IATO – Indian Association of Tour Operators
        </h3>
        <p className="text-gray-600 text-sm">
          We offer GPS-enabled rides so you—and your loved ones—can track your journey with full transparency.
        </p>
      </div>
      {/* Right Certification Card */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 w-80 flex flex-col items-center text-center">
        <img src="/iato1.png" alt="IATO Certification" className="w-20 h-20 mb-4" />
        <h3 className="font-semibold text-base mb-1 text-gray-900">
          Affiliations: IATO – Indian Association of Tour Operators
        </h3>
        <p className="text-gray-600 text-sm">
          We offer GPS-enabled rides so you—and your loved ones—can track your journey with full transparency.
        </p>
      </div>
    </div>
  </div>
</section>


<section className="bg-gray-50 py-16 px-4">
  <div className="max-w-6xl mx-auto">
    {/* Centered Top Decoration, Heading, Subheading */}
    <div className="text-center mb-12">
      <div className="text-orange-400 text-2xl mb-3">???</div>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Frequently Asked Questions (FAQs)
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-base">
        Got questions? We’ve got answers! Find solutions to common queries about our services, processes, and technology.
      </p>
    </div>

    {/* 2-column FAQ grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Column 1 */}
      <div className="space-y-6">
        {/* FAQ 1 - expanded */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-medium text-blue-600">
              What is Webflow and why is it the best website builder?
            </h3>
            <span className="text-blue-600 text-lg font-bold select-none">−</span>
          </div>
          <p className="text-gray-600 text-[15px] mb-4">
            Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices. Cursus sit amet dictum sit amet justo donec enim diam porttitor lacus luctus accumsan tortor posuere.
          </p>
          <hr />
        </div>
        {/* FAQ 2-6: collapsed */}
        {[
          'What is your favorite template from BRIX Templates?',
          'How do you clone a template from the Showcase?',
          'Why is BRIX Templates the best Webflow agency?',
          'When was Webflow officially launched?',
          'How do you integrate Jetboost with Webflow?'
        ].map((q, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-medium text-gray-900">
                {q}
              </h3>
              <span className="text-gray-400 text-lg font-bold select-none">+</span>
            </div>
            <hr />
          </div>
        ))}
      </div>
      {/* Column 2 */}
      <div className="space-y-6">
        {/* FAQ 1 - collapsed */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-medium text-gray-900">
              What is your favorite template from BRIX Templates?
            </h3>
            <span className="text-gray-400 text-lg font-bold select-none">+</span>
          </div>
          <hr />
        </div>
        {/* FAQ 2 - collapsed */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-medium text-gray-900">
              How do you clone a template from the Showcase?
            </h3>
            <span className="text-gray-400 text-lg font-bold select-none">+</span>
          </div>
          <hr />
        </div>
        {/* FAQ 3 - expanded (blue, with answer) */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-medium text-blue-600">
              What is Webflow and why is it the best website builder?
            </h3>
            <span className="text-blue-600 text-lg font-bold select-none">−</span>
          </div>
          <p className="text-gray-600 text-[15px] mb-4">
            Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices. Cursus sit amet dictum sit amet justo donec enim diam porttitor lacus luctus accumsan tortor posuere.
          </p>
          <hr />
        </div>
        {/* FAQ 4-6: collapsed */}
        {[
          'Why is BRIX Templates the best Webflow agency?',
          'When was Webflow officially launched?',
          'How do you integrate Jetboost with Webflow?'
        ].map((q, idx) => (
          <div key={idx}>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-medium text-gray-900">
                {q}
              </h3>
              <span className="text-gray-400 text-lg font-bold select-none">+</span>
            </div>
            <hr />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

<section className="bg-white py-16 px-4">
  <div className="max-w-7xl mx-auto">
    {/* Section Heading */}
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10">
      News &amp; Updates
    </h2>
    {/* News Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Card 1 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <img src="/Image_new.png" alt="Surviving through tough times" className="w-full h-48 object-cover" />
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 leading-snug">
            Surviving through tough times as a first time SaaS...
          </h3>
          <p className="text-gray-600 text-[15px] leading-snug mb-3 flex-1">
            Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.
          </p>
          <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span className="bg-orange-100 text-orange-600 rounded-full px-3 py-1 font-semibold mr-2">BUSINESS</span>
            <span className="mx-1">Oct 3</span>
            <span className="mx-1">&bull;</span>
            <span className="mx-1">7 min read</span>
          </div>
        </div>
      </div>
      {/* Card 2 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <img src="/Mask Group.png" alt="SaaS customer development" className="w-full h-48 object-cover" />
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 leading-snug">
            SaaS customer development and no-code prototypes
          </h3>
          <p className="text-gray-600 text-[15px] leading-snug mb-3 flex-1">
            Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.
          </p>
          <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span className="bg-blue-100 text-blue-600 rounded-full px-3 py-1 font-semibold mr-2">MARKETING</span>
            <span className="mx-1">Oct 3</span>
            <span className="mx-1">&bull;</span>
            <span className="mx-1">7 min read</span>
          </div>
        </div>
      </div>
      {/* Card 3 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <img src="/Mask Group (1).png" alt="Highnote Emerges from Stealth" className="w-full h-48 object-cover" />
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 leading-snug">
            Highnote Emerges from Stealth with $54 Million in ...
          </h3>
          <p className="text-gray-600 text-[15px] leading-snug mb-3 flex-1">
            Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.
          </p>
          <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span className="bg-green-100 text-green-700 rounded-full px-3 py-1 font-semibold mr-2">ANALYTICS</span>
            <span className="mx-1">Oct 3</span>
            <span className="mx-1">&bull;</span>
            <span className="mx-1">7 min read</span>
          </div>
        </div>
      </div>
    </div>
    {/* View more button */}
    <div className="text-center">
      <a
        href="#"
        className="text-blue-600 font-medium hover:underline text-base"
      >
        View more articles &rarr;
      </a>
    </div>
  </div>
</section>


<section className="bg-white py-16 px-4">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-14">
    {/* Left: Contact Info */}
    <div className="md:w-1/2 flex flex-col justify-start mb-10 md:mb-0">
      <h2 className="text-5xl font-extrabold font-serif tracking-tight mb-10">Let's Talk</h2>
      <div className="mb-8">
        <h3 className="text-lg font-semibold font-sans mb-1">Email</h3>
        <p className="text-gray-700 font-medium">bookings@entrex.in</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold font-sans mb-2">Socials</h3>
        <div className="flex flex-col gap-2">
          <a
            href="#"
            className="font-bold text-black underline underline-offset-2 decoration-2 hover:text-gray-800 transition"
          >
            Instagram
          </a>
          <a
            href="#"
            className="font-bold text-black underline underline-offset-2 decoration-2 hover:text-gray-800 transition"
          >
            Twitter
          </a>
          <a
            href="#"
            className="font-bold text-black underline underline-offset-2 decoration-2 hover:text-gray-800 transition"
          >
            Facebook
          </a>
        </div>
      </div>
    </div>
    {/* Right: Contact Form */}
    <form className="md:w-1/2 w-full bg-white">
      {/* Name */}
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-semibold font-serif mb-1">Name</label>
        <input
          type="text"
          id="name"
          className="w-full border border-gray-200 rounded-none bg-gray-50 px-3 py-2 focus:outline-none text-base font-sans"
        />
      </div>
      {/* Email */}
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-semibold font-serif mb-1">Email</label>
        <input
          type="email"
          id="email"
          className="w-full border border-gray-200 rounded-none bg-gray-50 px-3 py-2 focus:outline-none text-base font-sans"
        />
      </div>
      {/* Service Type */}
      <div className="mb-4">
        <label htmlFor="service" className="block text-sm font-semibold font-serif mb-1">
          What service are you interested in
        </label>
        <select
          id="service"
          className="w-full border border-gray-200 rounded-none bg-gray-50 px-3 py-2 focus:outline-none text-base font-sans"
        >
          <option>Select project type</option>
          <option>Corporate Transport</option>
          <option>Airport Transfers</option>
          <option>Employee Commute</option>
        </select>
      </div>
      {/* Budget */}
      <div className="mb-4">
        <label htmlFor="budget" className="block text-sm font-semibold font-serif mb-1">
          Budget
        </label>
        <select
          id="budget"
          className="w-full border border-gray-200 rounded-none bg-gray-50 px-3 py-2 focus:outline-none text-base font-sans"
        >
          <option>Select project budget</option>
          <option>Below $1k</option>
          <option>$1k - $5k</option>
          <option>Above $5k</option>
        </select>
      </div>
      {/* Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-semibold font-serif mb-1">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className="w-full border border-gray-200 rounded-none bg-gray-50 px-3 py-2 focus:outline-none text-base font-sans"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-black text-white py-3 rounded-none font-bold text-lg font-sans tracking-wide transition hover:bg-gray-900"
      >
        Submit
      </button>
    </form>
  </div>
</section>


<footer className="bg-white border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
    {/* Logo + About */}
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 mb-1">
        {/* Replace with your actual logo if needed */}
        <img src="/entrex.png" alt="Entrex Logo" className="w-9 h-9" />
        <span className="text-2xl font-semibold text-gray-900">Entrex</span>
      </div>
      <p className="text-gray-500 text-sm leading-relaxed mt-1">
        We are one of the leading Travel operators in South India with our registered office at Madipakkam, Chennai. We serve leading corporate clients in Chennai and Bangalore regions.
      </p>
    </div>
    {/* Company */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-3">Company</h4>
      <ul className="space-y-2 text-gray-600 text-sm">
        <li><a href="#" className="hover:text-black">Home</a></li>
        <li><a href="#" className="hover:text-black">About</a></li>
        <li><a href="#" className="hover:text-black">Services</a></li>
        <li><a href="#" className="hover:text-black">Contact</a></li>
        <li><a href="#" className="hover:text-black">Compliance Control</a></li>
        <li><a href="#" className="hover:text-black">Security Control</a></li>
      </ul>
    </div>
    {/* Tours */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-3">Tours</h4>
      <ul className="space-y-2 text-gray-600 text-sm">
        <li><a href="#" className="hover:text-black">Sales software</a></li>
        <li><a href="#" className="hover:text-black">Features</a></li>
        <li><a href="#" className="hover:text-black">Privacy and security</a></li>
        <li><a href="#" className="hover:text-black">Marketplace</a></li>
        <li><a href="#" className="hover:text-black">Status</a></li>
        <li><a href="#" className="hover:text-black">API</a></li>
      </ul>
    </div>
    {/* Contact */}
    <div>
      <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
      <address className="not-italic text-sm text-gray-600 mb-3">
        ASK Towers 1st floor, 183-184, 3rd Main Rd,<br />
        Sri Sai Nagar, Thoraipakkam, Tamil Nadu 600096
      </address>
      <div className="flex items-center gap-2 text-gray-700 mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 4V21" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>bookings@entrex.in</span>
      </div>
      <div className="flex items-center gap-2 text-gray-700">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M3 5a2 2 0 012-2h2.28a2 2 0 011.78 1.06l1.37 2.74a2 2 0 01-.44 2.42l-1.94 1.45a16 16 0 006.29 6.29l1.45-1.94a2 2 0 012.42-.44l2.74 1.37A2 2 0 0121 18.72V21a2 2 0 01-2 2h-1C10.34 23 1 13.66 1 3V2a2 2 0 012-2h3" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>+91 44 4953 0055</span>
      </div>
    </div>
  </div>
  {/* Bottom bar */}
  <div className="border-t border-gray-200 mt-8 pt-6 pb-3 px-4">
    <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto text-xs text-gray-500 gap-3">
      <div className="mb-2 md:mb-0">Copyright © 2025 Entrex. All Rights Reserved.</div>
      <div className="flex gap-4 mb-2 md:mb-0">
        <a href="#" className="hover:text-black">Terms of Service</a>
        <a href="#" className="hover:text-black">Privacy Policy</a>
        <a href="#" className="hover:text-black">Cookies</a>
      </div>
      <div className="flex gap-5">
        <a href="#" aria-label="Twitter">
          <img src="/Twitter.png" alt="Twitter" className="w-5 h-5 hover:opacity-80" />
        </a>
        <a href="#" aria-label="Facebook">
          <img src="/Facebook.png" alt="Facebook" className="w-5 h-5 hover:opacity-80" />
        </a>
        <a href="#" aria-label="LinkedIn">
          <img src="/LinkedIn.png" alt="LinkedIn" className="w-5 h-5 hover:opacity-80" />
        </a>
      </div>
    </div>
  </div>
</footer>






    </>
  );
}

// --- Components Interfaces and Implementations ---

interface ServiceCardProps {
  title: string;
  desc: string;
}

function ServiceCard({ title, desc }: ServiceCardProps) {
  return (
    <article className="bg-white rounded shadow-md p-6 text-left">
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p>{desc}</p>
    </article>
  );
}

interface FeatureCardProps {
  title: string;
  desc: string;
}

function FeatureCard({ title, desc }: FeatureCardProps) {
  return (
    <article className="bg-blue-50 border-l-4 border-blue-700 p-6 rounded text-left">
      <h4 className="font-semibold text-blue-700">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </article>
  );
}

interface FleetCardProps {
  title: string;
  desc: string;
}

function FleetCard({ title, desc }: FleetCardProps) {
  return (
    <article className="bg-white rounded shadow-md p-6 text-left">
      <h4 className="font-bold">{title}</h4>
      <p>{desc}</p>
    </article>
  );
}

interface StepCardProps {
  step: number | string;
  title: string;
  desc: string;
}

function StepCard({ step, title, desc }: StepCardProps) {
  return (
    <article className="flex flex-col items-center max-w-xs text-center">
      <div className="rounded-full bg-blue-700 text-white w-12 h-12 flex items-center justify-center text-2xl font-bold mb-4 select-none">
        {step}
      </div>
      <h4 className="font-bold mb-2">{title}</h4>
      <p>{desc}</p>
    </article>
  );
}

interface ServeCardProps {
  title: string;
}

function ServeCard({ title }: ServeCardProps) {
  return (
    <article className="bg-white rounded p-4 shadow-md w-full max-w-xs text-center">
      <p className="font-semibold">{title}</p>
    </article>
  );
}

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <article className="bg-blue-50 rounded p-6 text-left">
      <p className="italic mb-4">"{quote}"</p>
      <p className="font-bold">{name}</p>
      <p className="text-sm text-blue-700">{role}</p>
    </article>
  );
}
