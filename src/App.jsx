import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-black min-h-screen">
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 text-white p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span className="material-symbols-outlined text-3xl">
          {mobileMenuOpen ? "close" : "menu"}
        </span>
      </button>

      <div className="flex max-w-[1400px] mx-auto relative">
        {/* ================= LEFT SIDEBAR ================= */}
        <div
          className={`first w-[25%] lg:w-[22%] md:w-[28%] sticky top-0 h-screen overflow-y-auto hidden md:block ${mobileMenuOpen ? "block fixed inset-0 z-40 w-[70%] bg-black" : ""}`}
        >
          <div className="logo">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/57/X_logo_2023_%28white%29.png"
              alt="X logo"
              className="w-8 m-auto my-4"
            />
          </div>

          <div className="sidebar flex justify-end">
            <ul className="flex text-white font-bold flex-col text-xl w-1/2 space-y-6">
              {[
                ["home", "explore"],
                ["search", "search"],
                ["mail", "messages"],
                ["message", "Grok"],
                ["notifications", "notifications"],
                ["bookmark", "bookmark"],
                ["groups", "communities"],
                ["box", "premium"],
                ["person", "profile"],
                ["more", "more"],
              ].map(([icon, text], i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-gray-800 rounded-full cursor-pointer transition"
                >
                  <span className="material-symbols-outlined text-4xl">
                    {icon}
                  </span>
                  <span className="hidden lg:block">{text}</span>
                </li>
              ))}

              <li className="text-center">
                <button className="bg-blue-600 hover:bg-blue-500 transition text-white text-2xl my-4 px-10 rounded-full">
                  Post
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/50 z-30"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* ================= CENTER FEED ================= */}
        <div className="second w-full md:w-[50%] border-x border-gray-800 min-h-screen">
          {/* TOP BAR */}
          <div className="top flex p-5 text-white sticky top-0 bg-black z-10 border-b border-gray-800">
            <div className="right w-1/2 flex justify-center text-xl font-bold">
              For You
            </div>
            <div className="left w-1/2 flex justify-center text-xl font-bold text-gray-400">
              Following
            </div>
            <div className="setting">
              <span className="material-symbols-outlined cursor-pointer">
                settings
              </span>
            </div>
          </div>

          {/* CREATE POST */}
          <div className="happening flex my-3 gap-4 px-5">
            <div className="img w-10 flex-shrink-0">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="profile"
                className="rounded-full w-10 h-10"
              />
            </div>
            <input
              type="text"
              placeholder="whats happening"
              className="w-full text-xl bg-transparent outline-none text-white"
            />
          </div>

          <div className="text-blue-600 flex items-center gap-1 mx-10">
            <span className="material-symbols-outlined text-4xl text-blue-500">
              Globe
            </span>
            <span className="font-bold">everyone can reply</span>
          </div>

          <div className="bg-white w-[80%] mx-10 h-[1px] my-3"></div>

          {/* ICON BAR */}
          <div className="blueicons text-white flex gap-3 mx-10 flex-wrap">
            {[
              "Image",
              "gif",
              "ballot",
              "sentiment_satisfied",
              "calendar_month",
              "pin_drop",
            ].map((icon, i) => (
              <span
                key={i}
                className="material-symbols-outlined text-4xl text-blue-500 hover:scale-110 transition cursor-pointer"
              >
                {icon}
              </span>
            ))}
          </div>

          <div className="bg-white h-[1px] my-4"></div>

          {/* ================= POSTS ================= */}
          {[1, 2, 3].map((_, i) => (
            <div key={i}>
              <div className="post flex text-white gap-3 px-5">
                <img
                  src={`https://randomuser.me/api/portraits/men/${40 + i}.jpg`}
                  alt="profile"
                  className="w-12 h-12 rounded-full flex-shrink-0"
                />

                <div className="flex flex-col w-full min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">Iqbal Hussain</span>
                    <span className="text-gray-400 text-sm">· 6h</span>
                    <span className="text-sm">legend</span>
                  </div>

                  <img
                    src={`https://picsum.photos/600/400?random=${i}`}
                    alt="post"
                    className="rounded-xl mt-2 w-full max-w-full h-auto"
                  />
                </div>
              </div>

              <div className="icons text-white px-5 md:px-10 my-3">
                <div className="flex justify-between w-full md:w-[80%]">
                  <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                    <span className="material-symbols-outlined">
                      chat_bubble
                    </span>
                    1k
                  </span>
                  <span className="flex items-center gap-1 hover:text-green-500 cursor-pointer">
                    <span className="material-symbols-outlined">repeat</span>
                    1.2k
                  </span>
                  <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                    <span className="material-symbols-outlined">favorite</span>
                    .9k
                  </span>
                  <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                    <span className="material-symbols-outlined">bar_chart</span>
                    2k
                  </span>
                </div>
              </div>

              <div className="bg-white h-[1px] my-4"></div>
            </div>
          ))}
        </div>

        {/* ================= RIGHT SIDEBAR ================= */}
        <div className="third w-[25%] lg:w-[28%] sticky top-0 h-screen hidden lg:block text-white overflow-y-auto">
          <div className="search m-3">
            <input
              type="text"
              className="w-full rounded-full bg-[#16181c] text-white px-4 py-3"
              placeholder="search"
            />
          </div>

          <div className="whats m-3 bg-[#16181c] rounded-xl p-5 space-y-3">
            <h1 className="text-xl font-bold">whats Happening</h1>

            {["#Imran khan", "#TLP", "#Iqbal Hussain"].map((t, i) => (
              <div
                key={i}
                className="px-4 py-3 hover:bg-gray-700 rounded-xl cursor-pointer"
              >
                <div className="text-sm text-gray-500">
                  trending in pakistan
                </div>
                <div className="font-bold">{t}</div>
                <div className="text-sm text-gray-500">40.3k post</div>
              </div>
            ))}
          </div>

          <div className="who bg-[#16181c] px-4 py-4 m-3 rounded-xl space-y-3">
            <h1 className="font-bold">WHO TO FOLLOW</h1>
            <div className="font-bold">Iqbal Hussain</div>
            <div className="font-bold">Bilal Khan</div>
            <div className="font-bold">Saqib Zafar</div>
            <div className="font-bold">Iqbal Hussain</div>
            <div className="font-bold">Bilal Khan</div>
            <div className="font-bold">Saqib Zafar</div>
          </div>

          <div className="text-blue-600 m-3 cursor-pointer">show more</div>
        </div>
      </div>
    </div>
  );
};

export default App;
