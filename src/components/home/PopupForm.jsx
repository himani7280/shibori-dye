

import React from "react";
import { X } from "lucide-react";
const PopupForm = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">

      {/* Popup Card */}
      <div className="relative w-full max-w-lg rounded-[30px] overflow-hidden bg-[#fafaef] shadow-2xl animate-[popup_.3s_ease]">

        {/* Top Section */}
        <div className="bg-[#14264c] p-8 text-center relative">

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#14264c]/20 text-[#a9804f] flex items-center justify-center hover:bg-[#fafaef]/30 transition"
          >
            <X size={18} />
          </button>

          <h2 className="text-4xl font-black text-[#a9804f]">
            Get In Touch
          </h2>

          <p className="text-[#a9804f]/80 mt-2">
            Start your premium fabric journey
          </p>
        </div>

        {/* Form Section */}
        <div className="p-8 grid gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="h-12 rounded-2xl border border-[#14264c] px-5 outline-none focus:ring-2 focus:ring-[#14264c]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="h-12 rounded-2xl border border-[#14264c] px-5 outline-none focus:ring-2 focus:ring-[#14264c]"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="rounded-2xl border border-[#14264c] px-5 py-4 outline-none resize-none focus:ring-2 focus:ring-[#14264c]"
          />

          <button className="h-12 rounded-2xl bg-[#14264c] text-[#a9804f] font-semibold hover:opacity-90 transition">
            Submit
          </button>

        </div>
      </div>
    </div>
  );
};

export default PopupForm;