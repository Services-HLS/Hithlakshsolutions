

import Image from "next/image";

const whyChooseUsData = [
  {
    icon: "/images/Streamline.png",
    title: "Streamline Your Enterprise Operations",
    desc: "Optimize all business workflows with AI-powered automation and analytics for smarter, scalable growth.",
  },
  {
    icon: "/images/Innovative.png",
    title: "Innovative Efficiency Tools for Modern Businesses",
    desc: "Access next-gen platforms and digital tools that boost productivity and cut operational costs.",
  },
  {
    icon: "/images/Expert.png",
    title: "Expert Management Services with Proven Impact",
    desc: "Benefit from our team's expertise in IT, data engineering, and digital transformation.",
  },
  {
    icon: "/images/Trusted.png",
    title: "Trusted by Industry Leaders",
    desc: "Startups and enterprises alike trust us for their digital transformation journeys.",
  },
];

export default function WhyChooseUsCards() {
  return (
    <main style={{ padding: "32px max(6vw,32px)", background: "#eef6fd" }}>
      <style>{`
        .section-title {
          text-align: center;
          margin-bottom: 40px;
        }
        .section-title h2 {
          font-family: 'Plus Jakarta Sans', 'Poppins', 'Inter', 'Segoe UI', 'Arial', sans-serif;
          font-weight: 700;
          font-size: 2.3rem;
          color: #233862;
          margin-bottom: 10px;
          letter-spacing: -1px;
        }
        .section-title .bar {
          width: 80px;
          height: 4px;
          background-color: #1a59a8;
          border-radius: 2px;
          margin: 0 auto 15px auto;
          position: relative;
          overflow: hidden;
        }
        .section-title .bar::before {
          content: "";
          position: absolute;
          left: -80px;
          top: 0;
          height: 100%;
          width: 80px;
          background: linear-gradient(90deg, transparent, #007bff, transparent);
          animation: moveBar 2.5s linear infinite;
        }
        @keyframes moveBar {
          0% { left: -80px; }
          100% { left: 80px; }
        }
        .why-cards {
          display: flex;
          flex-wrap: nowrap;
          gap: 8px; /* Reduced gap for tighter layout */
          justify-content: center;
          margin-top: 32px;
          overflow-x: hidden;
        }
        .why-card {
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(30,48,128,.06);
          padding: 20px 10px 18px 10px; /* Slightly reduced padding */
          width: 23%; /* Wider cards to fill the row */
          min-height: 290px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .why-cards {
            flex-wrap: wrap;
            gap: 16px;
          }
          .why-card {
            width: 45%;
          }
        }
        @media (max-width: 600px) {
          .why-card {
            width: 100%;
          }
        }
      `}</style>

      {/* Expertise heading + testimonials-style bar */}
      {/* <div className="section-title">
        <h2>Expertise</h2>
        <div className="bar"></div>
        <p style={{ color: "#4a5476", maxWidth: 720, margin: "0 auto" }}>
        </p>
      </div> */}

      {/* Section heading and intro */}
      <h1 style={{ textAlign: "center", color: "#002670", fontSize: 32 }}>
        AI-Driven Business & Process Automation
      </h1>
      <p
        style={{
          maxWidth: 720,
          margin: "16px auto 48px auto",
          fontSize: 18,
          color: "#4a5476",
          textAlign: "center",
        }}
      >
        Empower your enterprise with our AI-powered solutions that integrate advanced automation, expert management, and innovative digital tools to transform your business operations and accelerate growth.
      </p>

      {/* Cards row */}
      <div className="why-cards">
        {whyChooseUsData.map((item, idx) => (
          <div className="why-card" key={idx}>
            <Image
              src={item.icon}
              width={150}
              height={150}
              alt={item.title}
              style={{ marginBottom: 16 }}
            />
            <h3
              style={{ color: "#002670", fontSize: 16, margin: "8px 0 6px 0" }}
            >
              {item.title}
            </h3>
            <p style={{ color: "#4a5476", fontSize: 14 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

