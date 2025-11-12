// import client1 from "@/public/images/clients/client1.png";
// import client2 from "@/public/images/clients/client2.png";
// import client3 from "@/public/images/clients/client3.png";
// import client4 from "@/public/images/clients/client4.png";
// import { StaticImageData } from "next/image"; // ✅ Needed for typing

// // Define types
// export interface ClientItem {
//   clientName: string;
//   clientLogo: string | StaticImageData; // Next.js Image import type
// }

// export interface ClientsSectionType {
//   subtitle: string;
//   header: string;
//   desc: string;
//   clients: ClientItem[];
//   MarQueeFirstSection: (string | StaticImageData)[];
//   MarQueeSecondSection: (string | StaticImageData)[];
// }

// // Export object
// export const OurClientsSection: ClientsSectionType = {
//   subtitle: "Our Clients",
//   header: "Our Valued Clients",
//   desc: "We are proud to serve a diverse range of clients across multiple industries, helping them grow with reliable solutions.",

//   clients: [
//     { clientName: "Client One", clientLogo: client1 },
//     { clientName: "Client Two", clientLogo: client2 },
//     { clientName: "Client Three", clientLogo: client3 },
//     { clientName: "Client Four", clientLogo: client4 },
//   ],

//   // Split marquee into two rows (customize as needed)
//   MarQueeFirstSection: [client1, client2],
//   MarQueeSecondSection: [client3, client4],
// };


// import client1 from "@/public/images/clients/tuda.png";
// import client2 from "@/public/images/clients/Vmc-logo-big.png";
// import client3 from "@/public/images/clients/juniper networks.png";
// import client4 from "@/public/images/clients/insightsoftware-logo-new.png";

// // Export object (no TypeScript types here)
// export const OurClientsSection = {
//   subtitle: "Our Clients",
//   header: "Our Valued Clients",
//   desc: "We are proud to serve a diverse range of clients across multiple industries, helping them grow with reliable solutions.",

//   clients: [
//     { clientName: "Client One", clientLogo: client1 },
//     { clientName: "Client Two", clientLogo: client2 },
//     { clientName: "Client Three", clientLogo: client3 },
//     { clientName: "Client Four", clientLogo: client4 },
//   ],

//   // Split marquee into two rows (customize as needed)
//   MarQueeFirstSection: [client1, client2],
//   MarQueeSecondSection: [client3, client4],
// };


// export const OurClientsSection = {
//   subtitle: "Our Clients",
//   header: "Clients",
//   desc: "We are proud to partner with organizations across industries, delivering value through innovation and collaboration.",

//   clients: [
//     { clientName: "Arya Vysya Yuvajana Sangam", clientLogo: "/images/clients/Aaryavysya_logo.svg" },
//     { clientName: "Vijayawada Municipal Corporation", clientLogo: "/images/clients/Vmc_logo.svg" },
//     { clientName: "Juniper Networking(USA)", clientLogo: "/images/clients/Juniper_logo.svg" },
//     { clientName: "Silicon Manabadi(USA)", clientLogo: "/images/clients/Manabadi_logo.svg" },
//     { clientName: "AP Forest Department", clientLogo: "/images/clients/Vanadarshini_logo.svg" },
//     { clientName: "VALETWIRELESS(CANADA)", clientLogo: "/images/clients/Valet_logo.svg" },
//   ],
// };


export const OurClientsSection = {
  subtitle: "Our Clients",
  header: "Clients",
  desc: "We are proud to partner with organizations across industries, delivering value through innovation and collaboration.",

  clients: [
    { clientName: "P2P SOFTTECK", clientLogo: "/images/clients/P2P_Logo.svg" },
    { clientName: "Juniper Networking(USA)", clientLogo: "/images/clients/Juniper_logo.svg" },
    { clientName: "VALETWIRELESS(CANADA)", clientLogo: "/images/clients/Valet_logo.svg" },
    { clientName: "Vijayawada Municipal Corporation", clientLogo: "/images/clients/Vmc_logo.svg" },
    { clientName: "Silicon Manabadi(USA)", clientLogo: "/images/clients/Manabadi_logo.svg" },
    { clientName: "AP Forest Department", clientLogo: "/images/clients/Vanadarshini_logo.svg" },
    { clientName: "TUDA(Tirupathi Urban Development Authority)", clientLogo: "/images/clients/Tuda_logo.svg" },
    { clientName: "Arya Vysya Yuvajana Sangham", clientLogo: "/images/clients/Aaryavysya_logo.svg" },
  ],

  partners: {
    left: [
      { name: "AWS", logo: "/images/Partners/Aws_logo.svg" },
      { name: "Zoho", logo: "/images/Partners/Zoho_logo.svg" },
    ],
    right: [
      { name: "ICICI", logo: "/images/Partners/ICICI_LOGO.svg" },
      { name: "HDFC", logo: "/images/Partners/HDFC_LOGO.svg" },
    ],
  },
};