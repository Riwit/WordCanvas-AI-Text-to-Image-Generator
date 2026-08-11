// src/components/AnimatedBackground.js
import React from "react";

const AnimatedBackground = () => {
    return (
      <svg
        id="bg-svg"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: -1,
          width: '100%',
          height: '100%',
        }}
      >
        <defs>
          <radialGradient id="grad1" cx="50%" cy="50%" r="100%" fx="50%" fy="50%">
            <stop offset="0%" style={{ stopColor: '#0ff', stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: '#000', stopOpacity: 0.8 }} />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grad1)" />
        <g>
          <circle cx="200" cy="150" r="5" fill="#0ff">
            <animate attributeName="cy" values="150;180;150" dur="6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="600" cy="300" r="4" fill="#00f6ff">
            <animate attributeName="cy" values="300;330;300" dur="5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.9;0.2;0.9" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="1000" cy="400" r="6" fill="#a0f0ff">
            <animate attributeName="cy" values="400;420;400" dur="7s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0.1;0.7" dur="6s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    );
  };
  
  export default AnimatedBackground;
  