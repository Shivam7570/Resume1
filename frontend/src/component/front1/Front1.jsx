import React, { useState } from "react";
import "./Front1.css"; // Import external CSS file

export default function Front1() {
  const [file, setFile] = useState(null);
  const [newResume, setNewResume] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      // send to backend (adjust URL to match your server)
      const res = await fetch("http://localhost:5000/api/resume/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setNewResume(data.newResume || "Your optimized resume will appear here...");
    } catch (err) {
      console.error(err);
      alert("Error uploading file!");
    }
  };

  return (
    <div className="front-container">
      <div className="front-card">
        {/* Title */}
        <div>
          <h1 className="front-title">
            AI-Powered <br /> Resume & <br /> Interview Assistant
          </h1>
          <p className="front-subtitle">
            Making Job Applications Smarter & Easier
          </p>

          {/* Resume Upload Section */}
          <div className="resume-upload">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
              className="resume-input"
            />
            <button onClick={handleUpload} className="resume-btn">
              Upload & Generate New Resume
            </button>
          </div>
        </div>

        {/* Illustration */}
        <div className="front-illustration">
          {/* Laptop SVG */}
          <div className="laptop">
            <svg
              className="laptop-svg"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="24"
                y="112"
                width="464"
                height="272"
                rx="16"
                fill="#E9F6FB"
                stroke="#274B6B"
                strokeWidth="12"
              />
              <rect x="64" y="136" width="384" height="224" rx="8" fill="#FBFBFB" />
              <rect
                x="112"
                y="160"
                width="208"
                height="176"
                rx="6"
                fill="#FFFFFF"
                stroke="#A9D3F0"
                strokeWidth="3"
              />
              <circle cx="152" cy="200" r="20" fill="#A9D3F0" />
              <rect x="184" y="184" width="128" height="18" rx="8" fill="#274B6B" opacity="0.9" />
              <rect x="184" y="210" width="128" height="12" rx="6" fill="#274B6B" opacity="0.6" />
              <rect x="128" y="232" width="208" height="12" rx="6" fill="#274B6B" opacity="0.6" />
              <rect x="0" y="392" width="512" height="48" rx="10" fill="#274B6B" />
              <rect x="160" y="440" width="192" height="24" rx="12" fill="#0E3A50" />
            </svg>
          </div>

          {/* Robot + Text */}
          <div className="robot-box">
            <div className="robot-circle">
              <svg
                width="80px"
                height="80px"
                viewBox="0 0 64 64"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="translate(4,6)" fill="#274B6B">
                  <rect
                    x="6"
                    y="6"
                    width="44"
                    height="36"
                    rx="8"
                    fill="none"
                    stroke="#274B6B"
                    strokeWidth="3"
                  />
                  <circle cx="19" cy="24" r="4" />
                  <circle cx="35" cy="24" r="4" />
                  <path
                    d="M18 30c3 3 10 3 13 0"
                    stroke="#274B6B"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="30" cy="4" r="3" />
                </g>
              </svg>
            </div>
            <p className="robot-text">
              Smart suggestions <br /> Mock interviews
            </p>
          </div>
        </div>

        {/* New Resume Output */}
        {newResume && (
          <div className="resume-output">
            <h3>✅ New Resume</h3>
            <pre>{newResume}</pre>
          </div>
        )}

        {/* Footer Note */}
        <div className="front-footer">
          AI-Powered Resume & Interview Assistant • Simple, fast, ATS-friendly
        </div>
      </div>
    </div>
  );
}
