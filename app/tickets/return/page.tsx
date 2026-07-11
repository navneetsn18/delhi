"use client"

import React from "react"
import Link from "next/link"

export default function ReturnTicket() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print()
    }
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-800 p-4 md:p-8 flex flex-col items-center font-sans print:bg-white print:p-0">
      {/* Dynamic Floating Action Buttons (Hidden on Print) */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-ivory text-xs font-mono tracking-widest uppercase border border-white/10 rounded-sm transition-colors duration-200"
        >
          ← Back to Itinerary
        </Link>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-5 py-2 bg-marigold hover:bg-marigold/90 text-neutral-950 text-xs font-mono font-bold tracking-widest uppercase rounded-sm transition-colors duration-200 shadow-lg shadow-marigold/10"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z" />
          </svg>
          Print / Save PDF
        </button>
      </div>

      {/* The IRCTC E-Ticket Card */}
      <div className="w-full max-w-4xl bg-white border border-neutral-300 shadow-2xl p-6 md:p-8 flex flex-col gap-6 text-[11px] leading-relaxed relative print:border-0 print:shadow-none print:p-0">
        
        {/* Top Header Row */}
        <div className="flex justify-between items-center border-b-2 border-neutral-800 pb-4">
          {/* Indian Railways Logo */}
          <div className="flex items-center gap-3">
            <svg className="w-12 h-12 text-blue-900 fill-current" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
              <path d="M30 45 h40 v6 h-40 z" />
              <path d="M35 53 h30 v3 h-30 z" />
              <path d="M40 38 h20 v4 h-20 z" />
              <circle cx="50" cy="30" r="4" />
              <path d="M45 58 l5 8 l5 -8 z" />
              <text x="50" y="78" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif">INDIAN RAILWAYS</text>
            </svg>
            <div className="font-serif text-sm font-bold text-neutral-800 tracking-tight leading-tight">
              <div>INDIAN</div>
              <div>RAILWAYS</div>
            </div>
          </div>

          {/* Central Title */}
          <div className="text-center">
            <h1 className="text-sm md:text-base font-bold text-neutral-900 border-b border-neutral-400 pb-0.5 px-2">
              Electronic Reservation Slip (ERS)-Normal User
            </h1>
            <p className="text-[9px] text-neutral-500 mt-1">Booked through IRCTC App/Web</p>
          </div>

          {/* IRCTC Logo */}
          <div className="flex items-center gap-2">
            <div className="text-right leading-none">
              <div className="text-blue-900 font-sans font-extrabold text-sm tracking-tighter">IRCTC</div>
              <div className="text-[7px] text-orange-600 font-bold uppercase tracking-wider">NextGen</div>
            </div>
            <svg className="w-10 h-10 text-orange-500 fill-current" viewBox="0 0 100 100">
              <path d="M 50,10 A 40,40 0 0,0 10,50 A 40,40 0 0,0 50,90 A 40,40 0 0,0 90,50 A 40,40 0 0,0 50,10 Z M 50,18 A 32,32 0 0,1 82,50 C 82,60 76,68 68,72 L 58,58 C 61,56 63,53 63,50 C 63,43 57,37 50,37 C 43,37 37,43 37,50 C 37,53 39,56 42,58 L 32,72 C 24,68 18,60 18,50 A 32,32 0 0,1 50,18 Z" fill="#0f4c81" />
              <circle cx="50" cy="50" r="8" fill="#f26522" />
            </svg>
          </div>
        </div>

        {/* Route Card Section */}
        <div className="grid grid-cols-3 border border-neutral-300 rounded-sm bg-neutral-50 text-center font-bold relative overflow-hidden">
          {/* Visual Route Arrow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[30%] h-4 flex items-center justify-center bg-blue-100 text-blue-900 text-[8px] border border-blue-200 uppercase font-mono px-2 py-0.5 rounded-sm">
              Boarding At AGC
            </div>
          </div>

          <div className="p-3 border-r border-neutral-300 flex flex-col justify-between h-20">
            <div className="text-neutral-500 uppercase text-[9px] tracking-wider font-semibold">Booked From</div>
            <div className="text-xs md:text-sm text-neutral-900 font-extrabold font-serif">AGRA CANTT (AGC)</div>
            <div className="text-[10px] text-neutral-600 font-normal">Start Date* 20-Jul-2026</div>
          </div>
          <div className="p-3 border-r border-neutral-300 flex flex-col justify-between h-20 z-10">
            <div className="text-neutral-500 uppercase text-[9px] tracking-wider font-semibold">Boarding At</div>
            <div className="text-xs md:text-sm text-neutral-900 font-extrabold">AGRA CANTT (AGC)</div>
            <div className="text-[10px] text-neutral-600 font-normal">Departure* 17:35 20-Jul-2026</div>
          </div>
          <div className="p-3 flex flex-col justify-between h-20">
            <div className="text-neutral-500 uppercase text-[9px] tracking-wider font-semibold">To</div>
            <div className="text-xs md:text-sm text-blue-900 font-extrabold">H NIZAMUDDIN (NZM)</div>
            <div className="text-[10px] text-neutral-600 font-normal">Arrival* 19:30 20-Jul-2026</div>
          </div>
        </div>

        {/* Train & Booking Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-neutral-300 py-3 gap-y-3 font-semibold text-neutral-700">
          <div className="px-2">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">PNR</span>
            <span className="text-xs md:text-sm text-blue-950 font-extrabold font-mono tracking-wider">2359268686</span>
          </div>
          <div className="px-2 border-l border-neutral-200">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Train No. / Name</span>
            <span className="text-xs text-neutral-900 font-bold">12049 / GATIMAAN EXP</span>
          </div>
          <div className="px-2 border-l border-neutral-200">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Class</span>
            <span className="text-xs text-blue-900 font-bold">CHAIR CAR (CC)</span>
          </div>
          <div className="px-2 border-l border-neutral-200">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Quota</span>
            <span className="text-xs text-neutral-900">GENERAL (GN)</span>
          </div>
          <div className="px-2 border-t border-neutral-200 pt-2 md:border-t-0 md:pt-0">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Distance</span>
            <span className="text-xs text-neutral-900">188 KM</span>
          </div>
          <div className="px-2 border-t border-l border-neutral-200 pt-2 md:border-t-0 md:pt-0">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Booking Date</span>
            <span className="text-xs text-neutral-900 font-mono">12-Jul-2026 03:58:39 HRS</span>
          </div>
          <div className="px-2 border-t border-l border-neutral-200 pt-2 md:border-t-0 md:pt-0 col-span-2">
            <span className="text-neutral-400 block text-[9px] uppercase font-bold">Transaction ID</span>
            <span className="text-xs text-neutral-900 font-mono">100006701437473</span>
          </div>
        </div>

        {/* Passenger Details Table */}
        <div>
          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-300 pb-1">
            Passenger Details
          </h2>
          <table className="w-full text-left border-collapse border border-neutral-300">
            <thead>
              <tr className="bg-neutral-100 text-neutral-700 font-bold border-b border-neutral-300">
                <th className="p-2 border-r border-neutral-300 w-12 text-center">#</th>
                <th className="p-2 border-r border-neutral-300">Name</th>
                <th className="p-2 border-r border-neutral-300 w-16 text-center">Age</th>
                <th className="p-2 border-r border-neutral-300 w-16 text-center">Gender</th>
                <th className="p-2 border-r border-neutral-300 w-24">Catering Option</th>
                <th className="p-2 border-r border-neutral-300">Booking Status</th>
                <th className="p-2">Current Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-200 hover:bg-neutral-50 font-medium">
                <td className="p-2 border-r border-neutral-200 text-center font-mono">1</td>
                <td className="p-2 border-r border-neutral-200 text-neutral-900 font-bold uppercase">NAVNEET SINGH</td>
                <td className="p-2 border-r border-neutral-200 text-center font-mono">26</td>
                <td className="p-2 border-r border-neutral-200 text-center">M</td>
                <td className="p-2 border-r border-neutral-200 font-mono uppercase text-neutral-500 text-[10px]">NO FOOD</td>
                <td className="p-2 border-r border-neutral-200 text-green-700 font-bold font-mono">CNF/C8/3/NO CHOICE</td>
                <td className="p-2 text-green-700 font-bold font-mono">CNF/C8/3/NO CHOICE</td>
              </tr>
              <tr className="hover:bg-neutral-50 font-medium">
                <td className="p-2 border-r border-neutral-200 text-center font-mono">2</td>
                <td className="p-2 border-r border-neutral-200 text-neutral-900 font-bold uppercase">PALLAVI S</td>
                <td className="p-2 border-r border-neutral-200 text-center font-mono">29</td>
                <td className="p-2 border-r border-neutral-200 text-center">F</td>
                <td className="p-2 border-r border-neutral-200 font-mono uppercase text-neutral-500 text-[10px]">NO FOOD</td>
                <td className="p-2 border-r border-neutral-200 text-green-700 font-bold font-mono">CNF/C8/4/WINDOW SIDE</td>
                <td className="p-2 text-green-700 font-bold font-mono">CNF/C8/4/WINDOW SIDE</td>
              </tr>
            </tbody>
          </table>
          <p className="text-[8px] text-neutral-500 mt-1 font-mono uppercase tracking-tight">
            Acronyms: CNF: Confirmed · RLWL: Remote Location Waitlist · PQWL: Pooled Quota Waitlist · RSWL: Roadside Waitlist
          </p>
        </div>

        {/* Payment & QR Code Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start border-t border-neutral-300 pt-4">
          {/* Payment breakdown */}
          <div>
            <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2 border-b border-neutral-300 pb-1">
              Payment Details
            </h2>
            <table className="w-full text-left font-semibold text-neutral-700">
              <tbody>
                <tr className="border-b border-neutral-100">
                  <td className="py-1 text-neutral-500">Ticket Fare</td>
                  <td className="py-1 text-right font-mono text-neutral-900">₹ 1,180.00</td>
                </tr>
                <tr className="border-b border-neutral-100">
                  <td className="py-1 text-neutral-500">IRCTC Convenience Fee (Incl. of GST)</td>
                  <td className="py-1 text-right font-mono text-neutral-900">₹ 23.60</td>
                </tr>
                <tr className="border-b border-neutral-100">
                  <td className="py-1 text-neutral-500">Travel Insurance Premium (Incl. of GST)</td>
                  <td className="py-1 text-right font-mono text-neutral-900">₹ 0.90</td>
                </tr>
                <tr className="text-sm font-bold text-blue-900">
                  <td className="py-2">Total Fare (all inclusive)</td>
                  <td className="py-2 text-right font-mono text-[13px] border-b-2 border-double border-blue-900">₹ 1,204.50</td>
                </tr>
              </tbody>
            </table>
            <p className="text-[8.5px] text-neutral-500 mt-2 italic">
              * IR recovers only 57% of cost of travel on average.
            </p>
          </div>

          {/* QR Code and GST Information */}
          <div className="flex flex-col items-center md:items-end gap-3">
            {/* Custom SVG QR Code Replica */}
            <div className="p-2 border border-neutral-300 rounded bg-white w-28 h-28 flex items-center justify-center">
              <svg className="w-24 h-24 text-neutral-800" viewBox="0 0 100 100" fill="currentColor">
                <rect x="0" y="0" width="100" height="100" fill="white" />
                <path d="M0 0h25v25H0zM75 0h25v25H75zM0 75h25v25H0z" />
                <path d="M5 5h15v15H5zM80 5h15v15H80zM5 80h15v15H5z" />
                <path d="M9 9h7v7H9zM84 9h7v7H84zM9 84h7v7H9z" />
                <path d="M30 0h5v5h-5zm0 10h10v5h-10zm5-5h10v5h-10zm15 0h10v10H50zm10 5h5v5h-5zm0-10h10v5h-10zm5 15h5v15h-5zm5-10h5v5h-5zm-25 15h15v5H35zm-5 5h5v10h-5zm10 5h10v5H40zm15-5h10v5H55zm5-10h10v5H60zm5 15h5v5h-5zm5-10h5v5h-5zm0 10h10v5H70zm5-15h5v5h-5zm0 25h10v5H75zm15-15h10v5H90zm-20 20h5v5h-5zm10-5h5v5h-5zm5 10h5v5h-5zm-65 0h10v5H20zm10-5h5v5h-5zm0 10h5v5h-5zm5-5h10v5H35zm15 5h10v5H50zm10-5h5v5h-5zm10 5h5v5h-5zm5-10h5v5h-5zm5 15h5v5h-5zm-45 10h10v5H40zm10-5h5v5h-5zm5 10h5v5h-5zm5-10h5v5h-5zm10 5h10v5H70zm15-5h15v5H85z" />
              </svg>
            </div>
            <div className="text-[8px] text-right font-mono text-neutral-500 w-full leading-snug">
              <div>Invoice: PS26235926868611</div>
              <div>SAC Code: 996421 | GSTIN: 07AAAGM0289C1ZL</div>
              <div>Place of Supply: Uttar Pradesh(9)</div>
            </div>
          </div>
        </div>

        {/* GST Invoice Details Block */}
        <div className="border border-neutral-200 p-3 rounded-sm bg-neutral-50 grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-[9px] text-neutral-600">
          <div>
            <span className="font-bold text-neutral-700 block">Supplier Name</span>
            <span>Indian Railways New Delhi</span>
          </div>
          <div>
            <span className="font-bold text-neutral-700 block">Taxable Value</span>
            <span>₹ 1,116.00</span>
          </div>
          <div>
            <span className="font-bold text-neutral-700 block">IGST Rate (5.0%)</span>
            <span>₹ 55.80</span>
          </div>
          <div>
            <span className="font-bold text-neutral-700 block">Total Tax</span>
            <span>₹ 55.80</span>
          </div>
        </div>

        {/* Travel Instructions Footer */}
        <div className="border-t border-neutral-300 pt-4 text-[9.5px] text-neutral-600 space-y-2">
          <p className="font-bold text-neutral-800">Important Instructions:</p>
          <ul className="list-decimal pl-4 space-y-1">
            <li>
              Prescribed original ID proof (Voter Card / Passport / PAN / DL / Aadhaar) is required during travel.
            </li>
            <li>
              Please check correct departure and arrival stations from Railway Station Enquiry (Dial 139) before boarding.
            </li>
            <li>
              This ticket is booked on personal User ID, commercial sale/purchase is a punishable offence.
            </li>
            <li>
              For support, call IRCTC e-ticketing Customer Care: 14646 or email etickets@irctc.co.in.
            </li>
          </ul>
        </div>

      </div>
    </div>
  )
}
