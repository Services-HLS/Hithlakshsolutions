// "use client";

// import React from "react";

// const GoogleMap = () => {
//   return (
//     <>
//       <iframe
//         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15510.693015351224!2d79.42666589999999!3d13.616757250000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b9fc7317b65%3A0xc07974e98560c6c0!2sRaghavendra%20Nagar%2C%20Kesavayana%20Gunta%2C%20Tirupati%2C%20Andhra%20Pradesh%20517501!5e0!3m2!1sen!2sin!4v1737466608814!5m2!1sen!2sin"
//         width="100%"
//         height="450"
//         allowFullScreen
//         loading="lazy"
//       ></iframe>
//     </>
//   );
// };

// export default GoogleMap;

// "use client";

// import React from "react";

// const GoogleMap = () => {
//   return (
//     <>
//       <iframe
//         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.6719876128677!2d79.42348367513405!3d13.616834486761151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0011f9963b%3A0xaa23dee8234f6cdf!2sHITHLAKSH%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1752571866869!5m2!1sen!2sin"
//         width="100%"
//         height="450"
//         style={{ border: 0 }}
//         allowFullScreen
//         loading="lazy"
//         referrerPolicy="no-referrer-when-downgrade"
//       ></iframe>
//     </>
//   );
// };

// export default GoogleMap;


"use client"; // Needed for Next.js App Router (optional in other setups)

import React, { useState } from "react";

// ✅ Embedded Google Maps links
const mapEmbeds: {
  [key: string]: {
    label: string;
    iframeSrc: string;
  };
} = {
  india: {
    label: "HITHLAKSH SOLUTIONS (India)",
    iframeSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.671988172502!2d79.42118767991967!3d13.616834452625424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0011f9963b%3A0xaa23dee8234f6cdf!2sHITHLAKSH%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1752642215940!5m2!1sen!2sin",
  },
  canada: {
    label: "HITHLAKSH SOLUTIONS (Canada)",
    iframeSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2874.2299807752665!2d-78.82232342377516!3d43.913212471090986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d50343bf943b0f%3A0x54f97304c9733c4c!2s238%20Fleetwood%20Dr%2C%20Oshawa%2C%20ON%20L1K%203E7%2C%20Canada!5e0!3m2!1sen!2sin!4v1752642543647!5m2!1sen!2sin",
  },
};

const GoogleMap = () => {
  const [selected, setSelected] = useState<keyof typeof mapEmbeds>("india");

  return (
    <div>
      {/* Location Switch Buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        {Object.entries(mapEmbeds).map(([key, { label }]) => (
          <button
            key={key}
            onClick={() => setSelected(key as keyof typeof mapEmbeds)}
            style={{
              padding: "10px 20px",
              backgroundColor: selected === key ? "#004aad" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 500,
              transition: "all 0.3s ease",
              boxShadow:
                selected === key
                  ? "0 6px 20px rgba(0, 0, 0, 0.2)"
                  : "0 3px 8px rgba(0, 0, 0, 0.1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                selected === key
                  ? "0 6px 20px rgba(0, 0, 0, 0.2)"
                  : "0 3px 8px rgba(0, 0, 0, 0.1)";
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Embedded Google Map */}
      <div style={{ width: "100%", height: "500px", textAlign: "center" }}>
        <iframe
          src={mapEmbeds[selected].iframeSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default GoogleMap;







