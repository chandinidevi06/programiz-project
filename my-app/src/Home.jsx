import React from "react";
import { useNavigate } from "react-router-dom";
import { SiPython, SiJavascript, SiC, SiHtml5 } from "react-icons/si";
import { FaJava, FaUser } from "react-icons/fa6";
import { MdCss } from "react-icons/md";
import { PiFileSql } from "react-icons/pi";

function Home() {
  var nav = useNavigate();

  return (
    <>
      {/* 🌈 Inline CSS directly inside the same file */}
      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: linear-gradient(135deg, aqua, #f193c7ff);
          min-height: 100vh;
          color: #333;
        }

        nav {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 15px 25px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        nav span {
          font-size: 24px;
          font-weight: 700;
          color: #d5f51cff;
        }

        nav select {
          padding: 8px;
          border: none;
          border-radius: 8px;
          background: rgba(33, 220, 36, 0.8);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        nav select:hover {
          background: rgba(50, 47, 177, 1);
          transform: scale(1.05);
        }

        #navinput {
          padding: 8px 12px;
          border-radius: 10px;
          border: none;
          width: 200px;
          background: rgba(255,255,255,0.9);
          font-size: 14px;
          box-shadow: 0 2px 6px rgba(233, 11, 33, 0.1);
          transition: all 0.3s ease;
        }

        #navinput:focus {
          outline: none;
          box-shadow: 0 0 8px rgba(144, 32, 32, 0.6);
        }

        nav button {
          background: linear-gradient(135deg, #1e90ff, #22c55e);
          border: none;
          color: white;
          padding: 10px 14px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        nav button:hover {
          background: linear-gradient(135deg, #22c55e, #1e90ff);
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(99, 79, 232, 0.4);
        }

        h1 {
          text-align: center;
          margin-top: 50px;
          color: white;
          font-size: 36px;
          text-shadow: 0 0 10px rgba(255,255,255,0.5);
        }

        #div12 {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-top: 40px;
        }

        #div1, #div2 {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        #div1 button, #div2 button {
          padding: 14px 24px;
          font-size: 18px;
          border: none;
          border-radius: 15px;
          background: white;
          color: #333;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }

        #div1 button:hover, #div2 button:hover {
          background: linear-gradient(135deg, #22c55e, #1e90ff);
          color: white;
          transform: scale(1.07);
          box-shadow: 0 8px 25px rgba(0,128,255,0.4);
        }

        #car {
          background: rgba(221, 159, 45, 0.2);
          backdrop-filter: blur(15px);
          border-radius: 25px;
          padding: 40px;
          width: 80%;
          margin-top: 40px;
          color: #189437ff;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          animation: fadeIn 1s ease-in-out;
        }

        #car h2 {
          text-align: center;
          font-size: 28px;
          margin-bottom: 10px;
        }

        #car p {
          text-align: center;
          font-size: 16px;
          margin-bottom: 40px;
        }

        #car > div:nth-child(2) {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around;
          text-align: center;
          gap: 20px;
        }

        #car > div:nth-child(2) div {
          background: rgba(31, 8, 63, 0.1);
          padding: 20px;
          border-radius: 15px;
          width: 220px;
          transition: all 0.3s ease;
        }

        #car > div:nth-child(2) div:hover {
          background: rgba(17, 92, 149, 0.25);
          transform: translateY(-6px);
          box-shadow: 0 6px 20px rgba(211, 223, 50, 0.15);
        }

        #car > div:nth-child(2) h3 {
          color: #d12a80ff;
          font-size: 18px;
        }

        #car > div:nth-child(3) {
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          margin-top: 40px;
          text-align: center;
          gap: 25px;
        }

        #car > div:nth-child(3) div {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.15);
          padding: 20px;
          border-radius: 15px;
          width: 180px;
          transition: all 0.3s ease;
        }

        #car > div:nth-child(3) div:hover {
          transform: scale(1.08);
          background: rgba(131, 226, 63, 0.25);
        }

        #car span:first-child {
          font-size: 28px;
          font-weight: 700;
          color: #3c28d8ff;
        }

        #car span:last-child {
          font-size: 14px;
          color: #37e47cff;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            gap: 10px;
          }

          #car {
            width: 90%;
          }

          #div1 button, #div2 button {
            width: 80%;
          }
        }
      `}</style>

      {/* 🌟 Navbar */}
      <nav>
        <span>Programiz</span>

        <select>
          <option>Courses</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>C</option>
          <option>C++</option>
          <option>HTML</option>
          <option>CSS</option>
          <option>Java</option>
          <option>SQL</option>
        </select>

        <select>
          <option>Examples</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>C</option>
          <option>C++</option>
          <option>HTML</option>
          <option>CSS</option>
          <option>Java</option>
          <option>SQL</option>
        </select>

        <input id="navinput" placeholder="Search programs & examples" type="text" />
        <button onClick={() => nav("/")}>Home</button>
        <button>Learn Courses</button>
        <button><FaUser /> Profile</button>
      </nav>

      {/* 🌟 Page Content */}
      <h1>Learn Programs for Free 🚀</h1>

      <div id="div12">
        <div id="div1">
          <button onClick={() => nav("/python")}><SiPython /> Python</button>
          <button onClick={() => nav("/javascript")}><SiJavascript /> JavaScript</button>
          <button onClick={() => nav("/c")}><SiC /> C</button>
          <button onClick={() => nav("/c++")}>C++</button>
          <button onClick={() => nav("/html")}><SiHtml5 /> HTML</button>
        </div>

        <div id="div2">
          <button onClick={() => nav("/css")}><MdCss /> CSS</button>
          <button onClick={() => nav("/sql")}><PiFileSql /> SQL</button>
          <button onClick={() => nav("/java")}><FaJava /> Java</button>
        </div>

        <div id="car">
          <div>
            <h2>Why Choose Programiz?</h2>
            <p>Learn programming with comprehensive tutorials, examples, and interactive coding environments.</p>
          </div>

          <div>
            <div>
              <h3>📚 Comprehensive Tutorials</h3>
              <p>Step-by-step guides from basics to advanced topics.</p>
            </div>
            <div>
              <h3>💻 Interactive Examples</h3>
              <p>Try code directly in your browser!</p>
            </div>
            <div>
              <h3>🎯 Beginner Friendly</h3>
              <p>Start from zero and build confidence.</p>
            </div>
            <div>
              <h3>🚀 Practice Exercises</h3>
              <p>Reinforce learning through challenges.</p>
            </div>
          </div>

          <div>
            <div><span>2M+</span><span>Students Learning</span></div>
            <div><span>8+</span><span>Programming Languages</span></div>
            <div><span>500+</span><span>Code Examples</span></div>
            <div><span>100%</span><span>Free Content</span></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
