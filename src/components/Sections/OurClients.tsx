// "use client";

// import React from "react";
// import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
// import Marquee from "react-fast-marquee";
// import Image, { StaticImageData } from "next/image";
// import "./OurClients.css"; // ✅ Separate CSS

// const OurClients: React.FC = () => {
//   return (
//     <div className="clients-section mt-md-n500">
//       <div className="container">
//         <div className="row">
//           {/* Section Headers */}
//           <div className="col-md-12">
//             <h2 className="clients-heading-1 fs-2 text-center">
//               {OurClientsSection.header}
//             </h2>
//             <h3 className="clients-heading-2 fs-1 tracking-wide text-center">
//               Trusted by enterprises across industries
//             </h3>
//           </div>

//           {/* Client Logos */}
//           <div className="mt-5 mb-5 col-md-12">
//             <div className="d-none d-md-block">
//               {/* First Marquee */}
//               <div className="Clients_clientsLogo___rQxj row">
//                 <div className="col-md-12">
//                   <div className="marquee-container">
//                     <div className="overlay"></div>
//                     <div className="marquee">
//                       <ul className="list-inline">
//                         <Marquee
//                           pauseOnHover={true}
//                           gradient={true}
//                           gradientColor="#f3f7ff"
//                         >
//                           {OurClientsSection.MarQueeFirstSection.map(
//                             (logo: string | StaticImageData, idx: number) => (
//                               <li key={idx} className="list-inline-item">
//                                 <a target="_blank" aria-hidden="true" href="#">
//                                   <span>
//                                     <Image
//                                       width={190}
//                                       height={110}
//                                       alt="Client Logo"
//                                       src={logo}
//                                       className="client-logo-large"
//                                     />
//                                   </span>
//                                 </a>
//                               </li>
//                             )
//                           )}
//                         </Marquee>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Second Marquee */}
//               <div className="Clients_clientsLogo___rQxj row">
//                 <div className="col-md-12">
//                   <div className="marquee-container">
//                     <div className="overlay"></div>
//                     <div className="marquee">
//                       <ul className="list-inline">
//                         <Marquee
//                           direction="right"
//                           pauseOnHover={true}
//                           gradient={true}
//                           gradientColor="#f3f7ff"
//                         >
//                           {OurClientsSection.MarQueeSecondSection.map(
//                             (logo: string | StaticImageData, idx: number) => (
//                               <li key={idx} className="list-inline-item">
//                                 <a target="_blank" aria-hidden="true" href="#">
//                                   <span>
//                                     <Image
//                                       width={190}
//                                       height={110}
//                                       alt="Client Logo"
//                                       src={logo}
//                                       className="client-logo-contain"
//                                     />
//                                   </span>
//                                 </a>
//                               </li>
//                             )
//                           )}
//                         </Marquee>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Mobile View */}
//             <div className="d-md-none">
//               <div className="row">
//                 {OurClientsSection.MarQueeFirstSection.map(
//                   (logo: string | StaticImageData, idx: number) => (
//                     <div key={idx} className="col-6">
//                       <div className="Clients_clientLogoXs__L0VEJ">
//                         <a target="_blank" aria-hidden="true" href="#">
//                           <span>
//                             <Image
//                               alt="Client Logo"
//                               src={logo}
//                               width={120}
//                               height={100}
//                               decoding="async"
//                               sizes="100vw"
//                             />
//                           </span>
//                         </a>
//                       </div>
//                     </div>
//                   )
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;



// "use client";

// import React from "react";
// import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
// import Marquee from "react-fast-marquee";
// import Image, { StaticImageData } from "next/image";
// import "./OurClients.css";

// const OurClients: React.FC = () => {
//   return (
//     <div className="clients-section mt-md-n500">
//       <div className="container">
//         <div className="row">
//           {/* Section Headers */}
//           <div className="col-md-12">
//             <h2 className="clients-heading-1 fs-2 text-center">
//               {OurClientsSection.header}
//             </h2>
//             <h3 className="clients-heading-2 fs-1 tracking-wide text-center">
//               Trusted by enterprises across industries
//             </h3>
//           </div>

//           {/* Client Logos */}
//           <div className="mt-5 mb-5 col-md-12">
//             <div className="d-none d-md-block">
//               {/* First Marquee */}
//               <div className="Clients_clientsLogo___rQxj row">
//                 <div className="col-md-12">
//                   <div className="marquee-container">
//                     <div className="overlay"></div>
//                     <div className="marquee">
//                       <ul className="list-inline">
//                         <Marquee pauseOnHover gradient gradientColor="243,247,255">
//                           {OurClientsSection.MarQueeFirstSection.map(
//                             (logo: string | StaticImageData, idx: number) => (
//                               <li key={idx} className="list-inline-item">
//                                 <a target="_blank" aria-hidden="true" href="#">
//                                   <span>
//                                     <Image
//                                       width={190}
//                                       height={110}
//                                       alt="Client Logo"
//                                       src={logo}
//                                       className="client-logo-large"
//                                     />
//                                   </span>
//                                 </a>
//                               </li>
//                             )
//                           )}
//                         </Marquee>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Second Marquee */}
//               <div className="Clients_clientsLogo___rQxj row">
//                 <div className="col-md-12">
//                   <div className="marquee-container">
//                     <div className="overlay"></div>
//                     <div className="marquee">
//                       <ul className="list-inline">
//                         <Marquee
//                           direction="right"
//                           pauseOnHover
//                           gradient
//                           gradientColor="243,247,255"
//                         >
//                           {OurClientsSection.MarQueeSecondSection.map(
//                             (logo: string | StaticImageData, idx: number) => (
//                               <li key={idx} className="list-inline-item">
//                                 <a target="_blank" aria-hidden="true" href="#">
//                                   <span>
//                                     <Image
//                                       width={190}
//                                       height={110}
//                                       alt="Client Logo"
//                                       src={logo}
//                                       className="client-logo-contain"
//                                     />
//                                   </span>
//                                 </a>
//                               </li>
//                             )
//                           )}
//                         </Marquee>
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Mobile View */}
//             <div className="d-md-none">
//               <div className="row">
//                 {OurClientsSection.MarQueeFirstSection.map(
//                   (logo: string | StaticImageData, idx: number) => (
//                     <div key={idx} className="col-6">
//                       <div className="Clients_clientLogoXs__L0VEJ">
//                         <a target="_blank" aria-hidden="true" href="#">
//                           <span>
//                             <Image
//                               alt="Client Logo"
//                               src={logo}
//                               width={120}
//                               height={100}
//                               decoding="async"
//                               sizes="100vw"
//                             />
//                           </span>
//                         </a>
//                       </div>
//                     </div>
//                   )
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;


// "use client";

// import React from "react";
// import Image from "next/image";
// import Marquee from "react-fast-marquee";
// import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
// import "./OurClients.css";

// interface OurClientsProps {
//   id?: string;
// }

// const OurClients: React.FC<OurClientsProps> = ({ id }) => {
//   return (
//     <div id={id} className="clients-area ptb-80">
//       <div className="container">
//         {/* Section Title (same style as solutions) */}
//         <div className="section-title">
//           <span className="sub-title">{OurClientsSection.subtitle}</span>
//           <h2>{OurClientsSection.header}</h2>
//           <div className="bar"></div>
//           <p>{OurClientsSection.desc}</p>
//         </div>

//         {/* Clients Marquee */}
//         <div className="clients-marquee mt-5">
//           <Marquee pauseOnHover gradient={false} speed={40}>
//             {OurClientsSection.clients.map((client, idx) => (
//               <div key={idx} className="client-item text-center mx-5">
//                 <Image
//                   src={client.clientLogo}
//                   alt={client.clientName}
//                   width={180}
//                   height={100}
//                   className="client-logo"
//                 />
//                 <p className="client-name mt-2">{client.clientName}</p>
//               </div>
//             ))}
//           </Marquee>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;


// "use client";

// import React from "react";
// import Image from "next/image";
// import Marquee from "react-fast-marquee";
// import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
// import "./OurClients.css";

// interface OurClientsProps {
//   id?: string;
// }

// const OurClients: React.FC<OurClientsProps> = ({ id }) => {
//   return (
//     <div id={id} className="clients-area ptb-80">
//       <div className="container">
//         {/* Section Title */}
//         <div className="section-title">
//           <span className="sub-title">{OurClientsSection.subtitle}</span>
//           <h2>{OurClientsSection.header}</h2>
//           <div className="bar"></div>
//           <p>{OurClientsSection.desc}</p>
//         </div>

//         {/* Clients Marquee */}
//         <div className="clients-marquee mt-5">
//           <Marquee pauseOnHover gradient={false} speed={40}>
//             {OurClientsSection.clients.map((client, idx) => {
//               const isAryaVysya =
//                 client.clientName.toLowerCase().includes("arya vysya");
//               return (
//                 <div
//                   key={idx}
//                   className={`client-item text-center mx-5 ${
//                     isAryaVysya ? "arya-vysya" : "large-logo"
//                   }`}
//                 >
//                   <Image
//                     src={client.clientLogo}
//                     alt={client.clientName}
//                     width={200}
//                     height={120}
//                     className="client-logo"
//                   />
//                   <p className="client-name">{client.clientName}</p>
//                 </div>
//               );
//             })}
//           </Marquee>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;


// "use client";

// import React from "react";
// import Image from "next/image";
// import Marquee from "react-fast-marquee";
// import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
// import "./OurClients.css";

// interface OurClientsProps {
//   id?: string;
// }

// const OurClients: React.FC<OurClientsProps> = ({ id }) => {
//   return (
//     <div id={id} className="clients-area ptb-80">
//       <div className="container">
//         {/* Section Title */}
//         <div className="section-title">
//           <span className="sub-title">{OurClientsSection.subtitle}</span>
//           <h2>{OurClientsSection.header}</h2>
//           <div className="bar"></div>
//           <p>{OurClientsSection.desc}</p>
//         </div>

//         {/* Clients Marquee */}
//         <div className="clients-marquee mt-5">
//           <Marquee pauseOnHover gradient={false} speed={40}>
//             {OurClientsSection.clients.map((client, idx) => {
//               const isAryaVysya =
//                 client.clientName.toLowerCase().includes("arya vysya");
//               return (
//                 <div
//                   key={idx}
//                   className={`client-item text-center mx-5 ${
//                     isAryaVysya ? "arya-vysya" : "large-logo"
//                   }`}
//                 >
//                   <Image
//                     src={client.clientLogo}
//                     alt={client.clientName}
//                     width={200}
//                     height={120}
//                     className="client-logo"
//                   />
//                   <p className="client-name">{client.clientName}</p>
//                 </div>
//               );
//             })}
//           </Marquee>
//         </div>

//         {/* Partners Section */}
//         <div className="partners-section mt-10">
//           <h2 className="partners-title">Partners</h2>
//           <div className="partners-row">
//             {/* Left Side → Technology Partners */}
//             <div className="partner-col">
//               <h4 className="partner-subtitle">Technology Partners</h4>
//               <div className="partner-logos">
//                 {OurClientsSection.partners.left.map((partner, idx) => (
//                   <div key={idx} className="partner-item">
//                     <Image
//                       src={partner.logo}
//                       alt={partner.name}
//                       width={160}
//                       height={100}
//                       className="partner-logo"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Right Side → In Partnership With */}
//             <div className="partner-col">
//               <h4 className="partner-subtitle">In Partnership With</h4>
//               <div className="partner-logos">
//                 {OurClientsSection.partners.right.map((partner, idx) => (
//                   <div key={idx} className="partner-item">
//                     <Image
//                       src={partner.logo}
//                       alt={partner.name}
//                       width={160}
//                       height={100}
//                       className="partner-logo"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;


"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { OurClientsSection } from "@/data/Sections/OurClients/OurClients";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./OurClients.css";

interface OurClientsProps {
  id?: string;
}

const OurClients: React.FC<OurClientsProps> = ({ id }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div id={id} className="clients-area ptb-80">
      <div className="container">
        {/* Section Title */}
        <div className="section-title">
          <span className="sub-title">{OurClientsSection.subtitle}</span>
          <h2>{OurClientsSection.header}</h2>
          <div className="bar"></div>
          <p>{OurClientsSection.desc}</p>
        </div>

        {/* Clients Scroll Section */}
        <div className="clients-wrapper mt-5">
          <button
            className="scroll-btn left-btn"
            onClick={() => scroll("left")}
          >
            <ChevronLeft size={32} />
          </button>

          <div className="clients-scroll" ref={scrollRef}>
            {OurClientsSection.clients.map((client, idx) => {
              const isAryaVysya =
                client.clientName.toLowerCase().includes("arya vysya");
              return (
                <div
                  key={idx}
                  className={`client-item text-center ${
                    isAryaVysya ? "arya-vysya" : "large-logo"
                  }`}
                >
                  <Image
                    src={client.clientLogo}
                    alt={client.clientName}
                    width={320}
                    height={200}
                    className="client-logo"
                  />
                  <p className="client-name">{client.clientName}</p>
                </div>
              );
            })}
          </div>

          <button
            className="scroll-btn right-btn"
            onClick={() => scroll("right")}
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Partners Section */}
        <div className="partners-section mt-10">
          <h2 className="partners-title">Partners</h2>
          <div className="partners-row">
            {/* Left Side → Technology Partners */}
            <div className="partner-col">
              <h4 className="partner-subtitle">Technology Partners</h4>
              <div className="partner-logos">
                {OurClientsSection.partners.left.map((partner, idx) => (
                  <div key={idx} className="partner-item">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={160}
                      height={100}
                      className="partner-logo"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side → In Partnership With */}
            <div className="partner-col">
              <h4 className="partner-subtitle">In Partnership With</h4>
              <div className="partner-logos">
                {OurClientsSection.partners.right.map((partner, idx) => (
                  <div key={idx} className="partner-item">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={160}
                      height={100}
                      className="partner-logo"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurClients;
