// import React from "react";
// import Navbar from "../components/Layout/Navbar";
// import Partner from "@/components/Sections/Partner";
// import Footer from "../components/Layout/Footer";
// import WhatWeOffer from "@/components/Sections/WhatWeOffer";
// import OurProduct from "@/components/Sections/OurProducts";
// import OurServices from "@/components/Sections/OurServices";
// import Testimonials from "@/components/Sections/Testimonials";
// import Technologies from "@/components/Sections/Technologies";
// import MainBanner from "@/components/Sections/MainBanner";
// import Domains from "@/components/Sections/Domains";
// import WhatsAppButton from "@/components/Layout/WhatsAppButton";

// export default function Home() {
//   return (
//     <>
//       <Navbar />

//       <MainBanner />

//       {/* <Partner /> */}

//       <WhatWeOffer />

//       <OurProduct />

//       <OurServices />

//       {/* <Testimonials /> */}

//       <Technologies />

//       <Domains />

//       <WhatsAppButton />

//       <Footer />
//     </>
//   );
// }

// "use client";

// import React, { useState } from "react";
// import Navbar from "../components/Layout/Navbar";
// import Partner from "@/components/Sections/Partner";
// import Footer from "../components/Layout/Footer";
// import WhatWeOffer from "@/components/Sections/WhatWeOffer";
// import OurProduct from "@/components/Sections/OurProducts";
// import OurServices from "@/components/Sections/OurServices";
// import Testimonials from "@/components/Sections/Testimonials";
// import Technologies from "@/components/Sections/Technologies";
// import MainBanner from "@/components/Sections/MainBanner";
// import Domains from "@/components/Sections/Domains";
// import WhatsAppButton from "@/components/Layout/WhatsAppButton";

// export default function Home() {
//   const [modalOpen, setModalOpen] = useState(false);

//   return (
//     <>
//       {!modalOpen && <Navbar />}

//       <MainBanner />

//       {/* <Partner /> */}

//       <WhatWeOffer />

//       <OurProduct setModalOpen={setModalOpen} />

//       <OurServices />

//       {/* <Testimonials /> */}

//       <Technologies />

//       <Domains />

//       <WhatsAppButton />

//       {!modalOpen && <Footer />}
//     </>
//   );
// }



// "use client";

// import React, { useState, useEffect } from "react";
// import Navbar from "../components/Layout/Navbar";
// import Partner from "@/components/Sections/Partner";
// import Footer from "../components/Layout/Footer";
// import WhatWeOffer from "@/components/Sections/WhatWeOffer";
// import OurProduct from "@/components/Sections/OurProducts";
// import OurServices from "@/components/Sections/OurServices";
// import OurSolutions from "@/components/Sections/OurSloutions";
// import Testimonials from "@/components/Sections/Testimonials";
// import Technologies from "@/components/Sections/Technologies";
// import MainBanner from "@/components/Sections/MainBanner";
// import Domains from "@/components/Sections/Domains";
// import WhatsAppButton from "@/components/Layout/WhatsAppButton";
// import Clients from "@/components/Sections/OurClients";

// export default function Home() {
//   const [modalOpen, setModalOpen] = useState(false);

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     async function logUserActivity() {
//       try {
//         // Get IP + location
//         const res = await fetch("https://ipapi.co/json/");
//         const location = await res.json();

//         // Generate sessionId (only once per browser)
//         let sessionId = localStorage.getItem("sessionId");
//         if (!sessionId) {
//           sessionId = String(Date.now());
//           localStorage.setItem("sessionId", sessionId);
//         }

//         // Build payload
//         const payload = {
//           sessionId,
//           ip: location.ip,
//           country: location.country_name,
//           region: location.region,
//           city: location.city,
//           userAgent: navigator.userAgent,
//           timestamp: new Date().toISOString(),
//         };

//         // Send to Google Apps Script
//         await fetch(
//           "https://script.google.com/macros/s/AKfycbwWpWeLu3nCAtIfBS2RG4Ng3YhwjdkIc30jzzHsSMjSgHzmmbK7MbX2xUYdVeHQoYFGtw/exec",
//           {
//             method: "POST",
//             body: JSON.stringify(payload),
//             headers: {
//               "Content-Type": "application/json",
//             },
//             mode: "no-cors", // prevent CORS errors
//           }
//         );
//       } catch (error) {
//         console.error("Logging failed:", error);
//       }
//     }

//     logUserActivity();
//   }, []);

//   return (
//     <>
//       {!modalOpen && <Navbar />}

//       <MainBanner id="home" />

//       <OurProduct id="products" />
//       <OurServices id="services" />
//       <Technologies id="technologies" />
//       <OurSolutions id="solutions" />
//       <Clients />
//       <Domains id="domains" />
//       <WhatWeOffer id="about" />

//       <WhatsAppButton />

//       {!modalOpen && <Footer />}
//     </>
//   );
// }

// "use client";

// import React, { useState, useEffect } from "react";
// import Navbar from "../components/Layout/Navbar";
// import Partner from "@/components/Sections/Partner";
// import Footer from "../components/Layout/Footer";
// import WhatWeOffer from "@/components/Sections/WhatWeOffer";
// import OurProduct from "@/components/Sections/OurProducts";
// import OurServices from "@/components/Sections/OurServices";
// import OurSolutions from "@/components/Sections/OurSloutions";
// import Testimonials from "@/components/Sections/Testimonials";
// import Technologies from "@/components/Sections/Technologies";
// import MainBanner from "@/components/Sections/MainBanner";
// import Domains from "@/components/Sections/Domains";
// import WhatsAppButton from "@/components/Layout/WhatsAppButton";
// import Clients from "@/components/Sections/OurClients";
// import BlogButton from "@/components/Layout/BlogButton";

// export default function Home() {
//   const [modalOpen, setModalOpen] = useState(false);

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     async function logUserActivity() {
//       try {
//         const res = await fetch("https://ipapi.co/json/");
//         const location = await res.json();

//         let sessionId = localStorage.getItem("sessionId");
//         if (!sessionId) {
//           sessionId = String(Date.now());
//           localStorage.setItem("sessionId", sessionId);
//         }

//         const payload = {
//           sessionId,
//           ip: location.ip,
//           country: location.country_name,
//           region: location.region,
//           city: location.city,
//           userAgent: navigator.userAgent,
//           timestamp: new Date().toISOString(),
//         };

//         await fetch(
//           "https://script.google.com/macros/s/AKfycbwWpWeLu3nCAtIfBS2RG4Ng3YhwjdkIc30jzzHsSMjSgHzmmbK7MbX2xUYdVeHQoYFGtw/exec",
//           {
//             method: "POST",
//             body: JSON.stringify(payload),
//             headers: {
//               "Content-Type": "application/json",
//             },
//             mode: "no-cors",
//           }
//         );
//       } catch (error) {
//         console.error("Logging failed:", error);
//       }
//     }

//     logUserActivity();
//   }, []);

//   return (
//     <>
//       {!modalOpen && <Navbar />}

//       {/* Hidden SEO Headings */}
//       <h1 style={{
//         position: "absolute",
//         left: "-10000px",
//         top: "auto",
//         width: "1px",
//         height: "1px",
//         overflow: "hidden"
//       }}>
//         AI Business Solutions, Management Services & Efficiency Tools | Hithlaksh
//       </h1>

//       <h2 style={{
//         position: "absolute",
//         left: "-10000px",
//         top: "auto",
//         width: "1px",
//         height: "1px",
//         overflow: "hidden"
//       }}>
//         Digital Transformation Services for Business Growth
//       </h2>

//       {/* Page Sections */}
//       <MainBanner id="home" />
//       <OurProduct id="products" />
//       <OurServices id="services" />
//       <Technologies id="technologies" />
//       <OurSolutions id="solutions" />
//       <Clients />
//       <Domains id="domains" />
//       <WhatWeOffer id="about" />
//       <BlogButton />
//       <WhatsAppButton />

//       {!modalOpen && <Footer />}
//     </>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../components/Layout/Navbar";
import Partner from "@/components/Sections/Partner";
import Footer from "../components/Layout/Footer";
import WhatWeOffer from "@/components/Sections/WhatWeOffer";
import OurProduct from "@/components/Sections/OurProducts";
import OurServices from "@/components/Sections/OurServices";
import OurSolutions from "@/components/Sections/OurSloutions";
import Testimonials from "@/components/Sections/Testimonials";
import Technologies from "@/components/Sections/Technologies";
import MainBanner from "@/components/Sections/MainBanner";
import Domains from "@/components/Sections/Domains";
import WhatsAppButton from "@/components/Layout/WhatsAppButton";
import Clients from "@/components/Sections/OurClients";
import BlogButton from "@/components/Layout/BlogButton";
import WhyChooseUsCards from "@/components/Sections/WhyToChooseUs";

// ✅ Explicit typing as a React Component
const Home: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    async function logUserActivity() {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const location = await res.json();

        let sessionId = localStorage.getItem("sessionId");
        if (!sessionId) {
          sessionId = String(Date.now());
          localStorage.setItem("sessionId", sessionId);
        }

        const payload = {
          sessionId,
          ip: location.ip,
          country: location.country_name,
          region: location.region,
          city: location.city,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString(),
        };

        await fetch(
          "https://script.google.com/macros/s/AKfycbwWpWeLu3nCAtIfBS2RG4Ng3YhwjdkIc30jzzHsSMjSgHzmmbK7MbX2xUYdVeHQoYFGtw/exec",
          {
            method: "POST",
            body: JSON.stringify(payload),
            headers: {
              "Content-Type": "application/json",
            },
            mode: "no-cors",
          }
        );
      } catch (error) {
        console.error("Logging failed:", error);
      }
    }

    logUserActivity();
  }, []);

  return (
    <>
      {!modalOpen && <Navbar />}

      {/* Hidden SEO Headings */}
      <h1
        style={{
          position: "absolute",
          left: "-10000px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        AI Business Solutions, Management Services & Efficiency Tools | Hithlaksh
      </h1>

      <h2
        style={{
          position: "absolute",
          left: "-10000px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        Digital Transformation Services for Business Growth
      </h2>

      {/* Page Sections */}
      <section id="home">
        <MainBanner />
      </section>

      <section id="products">
        <OurProduct />
      </section>

      <section id="services">
        <OurServices />
      </section>

      <section id="technologies">
        <Technologies />
      </section>

      <section id="solutions">
        <OurSolutions />
      </section>

      <section id="clients">
        <Clients />
      </section>

      <section id="domains">
        <Domains />
      </section>

      <section id="about">
        <WhatWeOffer />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="why-choose-us">
        <WhyChooseUsCards />
      </section>

      <BlogButton />
      <WhatsAppButton />

      {!modalOpen && <Footer />}
    </>
  );
};

// ✅ Correct default export
export default Home;
