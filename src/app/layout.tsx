// import React from "react";
// import "animate.css";
// import "../../styles/bootstrap.min.css";
// import "../../styles/boxicons.min.css";
// import "../../styles/flaticon.css";
// import "react-accessible-accordion/dist/fancy-example.css";
// import "swiper/css";
// import "swiper/css/bundle";
// import "../../styles/style.css";
// import "../../styles/responsive.css";
// import type { Metadata } from "next";
// import { Poppins } from "next/font/google";
// import Script from 'next/script';
// import AosAnimation from "@/components/Layout/AosAnimation";
// import GoTop from "@/components/Layout/GoTop";

// const poppins = Poppins({
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: {
//     default: "Hithlaksh: Transforming Businesses with Tech & AI",
//     template: "%s | Hithlaksh Solutions",
//   },
//   description: "Hithlaksh Solutions – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//   keywords: ["AI solutions", "business automation", "digital transformation", "process optimization", "enterprise software"],
//   metadataBase: new URL('https://hithlakshsolutions.com'), 
//   alternates: {
//     canonical: "/", 
//   },
//   openGraph: {
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//     url: "https://hithlakshsolutions.com",
//     siteName: "Hithlaksh Solutions",
//     images: [
//       {
//         url: "/images/logo.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Hithlaksh Solutions - AI and Digital Transformation",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//     images: ["https://hithlakshsolutions.com/images/logo.jpg"],
//   },
//   icons: {
//     icon: [
//       { url: "/favicon.ico", sizes: "any" },
//       { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//       { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
//     ],
//     apple: [
//       { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
//     ]
//   },
//   manifest: "/site.webmanifest",
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   other: {
//     'theme-color': '#ffffff'
//   }
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Favicon Links */}
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
//         <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        
//         {/* Apple Touch Icons */}
//         <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
//         <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        
//         <link rel="manifest" href="/site.webmanifest" />
        
//         {/* Theme Color */}
//         <meta name="theme-color" content="#ffffff" />
//         <meta name="msapplication-TileColor" content="#ffffff" />

//         {/* Google Analytics */}
//         <Script 
//           strategy="afterInteractive" 
//           src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD" 
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-YTG5B765ZD');
//           `}
//         </Script>
//       </head>
//       <body className={poppins.className}>
//         {children}
//         <AosAnimation />
//         <GoTop />
//       </body>
//     </html>
//   );
// }



// import React from "react";
// import type { Metadata } from "next";
// import { Poppins } from "next/font/google";
// import Script from 'next/script';
// import NonCriticalStyles from "@/components/Layout/NonCriticalStyles";
// import CriticalCSS from "@/components/Layout/CriticalCSS";
// import AosAnimation from "@/components/Layout/AosAnimation";
// import GoTop from "@/components/Layout/GoTop";

// const poppins = Poppins({
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
//   display: 'swap',
//   variable: '--font-poppins',
// });

// export const metadata: Metadata = {
//   title: {
//     default: "Hithlaksh: Transforming Businesses with Tech & AI",
//     template: "%s | Hithlaksh Solutions",
//   },
//   description: "Hithlaksh Solutions provides AI-driven business automation, digital transformation services, and process optimization to streamline operations, boost efficiency, and future-proof your business.",
//   keywords: ["AI solutions", "business automation", "digital transformation", "process optimization", "enterprise software", "AI consulting", "machine learning", "business intelligence", "workflow automation", "AI implementation", "data analytics", "cloud solutions", "IT consulting", "software development"],
//   metadataBase: new URL('https://hithlakshsolutions.com'), 
//   alternates: {
//     canonical: "/", 
//   },
//   openGraph: {
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts specializing in business automation, digital transformation, and process optimization to streamline operations and boost efficiency.",
//     url: "https://hithlakshsolutions.com",
//     siteName: "Hithlaksh Solutions",
//     images: [
//       {
//         url: "/images/logo.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Hithlaksh Solutions - AI-Powered Digital Transformation and Business Automation",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts specializing in business automation and digital transformation services.",
//     images: ["https://hithlakshsolutions.com/images/logo-image.jpg"],
//     site: "@hithlaksh",
//     creator: "@hithlaksh",
//   },
//   icons: {
//     icon: [
//       { url: "/favicon.ico", sizes: "any" },
//       { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//       { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
//     ],
//     apple: [
//       { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
//     ]
//   },
//   manifest: "/site.webmanifest",
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   verification: {
//     google: "fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE",
//   },
  
// };

// // Structured Data for Organization
// const jsonLd = {
//   '@context': 'https://schema.org',
//   '@type': 'Organization',
//   name: 'Hithlaksh Solutions',
//   url: 'https://hithlakshsolutions.com',
//   logo: 'https://hithlakshsolutions.com/images/logo.jpg',
//   description: 'AI-driven tech experts specializing in business automation, digital transformation, and process optimization',
//   address: {
//     '@type': 'PostalAddress',               
//     streetAddress: '19-12-1/121, Kesavayanagunta',
//     addressLocality: 'Tirupati',
//     addressRegion: 'Andhra Pradesh',
//     postalCode: '517501',
//     addressCountry: 'other: {
//     'theme-color': '#ffffff',
//     'msapplication-TileColor': '#ffffff',
//     'msvalidate.01': '681939829D408A22ED24CEFE9553B1C9',
//     'yandex-verification': '6c756b8a09618a3b',
//   }IN'
//   },
//   areaServed: {
//     '@type': 'GeoCircle',
//     geoMidpoint: {
//       '@type': 'GeoCoordinates',
//       latitude: 13.6288,
//       longitude: 79.4192
//     },
//     geoRadius: '50000'
//   },
//   contactPoint: {
//     '@type': 'ContactPoint',
//     telephone: '+91-7795791587',
//     contactType: 'customer service',
//     areaServed: ['IN', 'AP'],
//     availableLanguage: ['English', 'Telugu', 'Hindi']
//   },
//   sameAs: [
//     "https://x.com/hithlaksh",
//     "https://www.instagram.com/hitlaksh?igsh=MXF4c2xubWliNGFuNQ%3D%3D&utm_source=qr",
//     "https://www.facebook.com/profile.php?id=61572135762205"
//   ]
// };

// // CSS as string to avoid styled-jsx
// const globalStyles = `
//   :root {
//     --font-poppins: ${poppins.style.fontFamily};
//   }
  
//   /* Loading indicator */
//   .css-loading-indicator {
//     position: fixed;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 3px;
//     background: linear-gradient(90deg, #0070f3, #00c4ff);
//     z-index: 9999;
//     animation: loadingPulse 1.5s infinite;
//   }
  
//   @keyframes loadingPulse {
//     0% { opacity: 0.7; }
//     50% { opacity: 1; }
//     100% { opacity: 0.7; }
//   }
  
//   /* Hide content until styles load */
//   .content-area {
//     opacity: 0;
//     transition: opacity 0.3s ease;
//   }
  
//   body.styles-loaded .content-area {
//     opacity: 1;
//   }
  
//   body.styles-loaded .css-loading-indicator {
//     display: none;
//   }
  
//   /* Loading states for specific elements */
//   .loading-text {
//     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//     background-size: 200% 100%;
//     animation: loading 1.5s infinite;
//     border-radius: 4px;
//     color: transparent !important;
//     min-height: 1em;
//   }
  
//   .loading-image {
//     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//     background-size: 200% 100%;
//     animation: loading 1.5s infinite;
//     border-radius: 8px;
//   }
  
//   @keyframes loading {
//     0% {
//       background-position: 200% 0;
//     }
//     100% {
//       background-position: -200% 0;
//     }
//   }
  
//   /* Remove loading indicators when styles are loaded */
//   body.styles-loaded .loading-text,
//   body.styles-loaded .loading-image {
//     background: none;
//     animation: none;
//     color: inherit !important;
//   }
  
//   /* Ensure smooth transitions */
//   * {
//     box-sizing: border-box;
//   }
  
//   body {
//     font-family: var(--font-poppins), -apple-system, BlinkMacSystemFont, sans-serif;
//     margin: 0;
//     padding: 0;
//     line-height: 1.6;
//   }
  
//   .content-area {
//     min-height: 100vh;
//   }
// `;

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Favicon Links */}
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
//         <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        
//         {/* Apple Touch Icons */}
//         <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
//         <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        
//         <link rel="manifest" href="/site.webmanifest" />
        
//         {/* Theme Color for browsers */}
//         <meta name="theme-color" content="#ffffff" />
//         <meta name="msapplication-TileColor" content="#ffffff" />
        
//         {/* Search Engine Verification */}
//         <meta name="google-site-verification" content="fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE" />
//         <meta name="msvalidate.01" content="681939829D408A22ED24CEFE9553B1C9" />
//         <meta name="yandex-verification" content="6c756b8a09618a3b" />
        
//         {/* Additional SEO Meta Tags */}
//         <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//         <meta name="author" content="Hithlaksh Solutions" />
//         <meta name="robots" content="index, follow" />
//         <meta name="googlebot" content="index, follow" />
//         <meta name="revisit-after" content="7 days" />
//         <meta name="language" content="English" />
//         <meta name="distribution" content="global" />
//         <meta name="rating" content="general" />
        
//         {/* Preconnect to CDNs for better performance */}
//         <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
//         <link rel="preconnect" href="https://unpkg.com" crossOrigin="anonymous" />
//         <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        
//         {/* Sitemap reference */}
//         <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap" />
        
//         {/* Canonical URL */}
//         <link rel="canonical" href="https://hithlakshsolutions.com" />
        
//         {/* Structured Data for SEO */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
//         />

//         {/* Global Styles */}
//         {/* <style dangerouslySetInnerHTML={{ __html: globalStyles }} /> */}

//         {/* Google Analytics */}
//         <Script 
//           strategy="afterInteractive" 
//           src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD" 
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-YTG5B765ZD', {
//               page_path: window.location.pathname,
//               debug_mode: false
//             });
//           `}
//         </Script>
//       </head>
//       <body className={poppins.className}>
//         {/* Loading indicator for CSS */}
//         <div className="css-loading-indicator"></div>
        
//         {/* Main content */}
//         <div className="content-area">
//           {children}
//         </div>
        
//         {/* Non-critical styles loader */}
//         {/* <NonCriticalStyles />
//         <CriticalCSS /> */}
//         <AosAnimation />
//         <GoTop />
//       </body>
//     </html>
//   );
// }

// import React from "react";
// import "animate.css";
// import "../../styles/bootstrap.min.css";
// import "../../styles/boxicons.min.css";
// import "../../styles/flaticon.css";
// import "react-accessible-accordion/dist/fancy-example.css";
// import "swiper/css";
// import "swiper/css/bundle";
// import "../../styles/style.css";
// import "../../styles/responsive.css";
// import type { Metadata } from "next";
// import { Poppins } from "next/font/google";
// import Script from 'next/script';
// import AosAnimation from "@/components/Layout/AosAnimation";
// import GoTop from "@/components/Layout/GoTop";

// const poppins = Poppins({
// //     ],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
//    display: 'swap',
// });

// export const metadata: Metadata = {
//   title: {
//      default: "Hithlaksh: Transforming Businesses with Tech & AI",
//     template: "%s | Hithlaksh Solutions",
//   },
//   description: "Hithlaksh Solutions – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//   keywords: ["AI solutions", "business automation", "digital transformation", "process optimization", "enterprise software", "AI consulting", "machine learning", "business intelligence", "workflow automation", "AI implementation", "data analytics", "cloud solutions", "IT consulting", "software development"],
//   metadataBase: new URL('https://hithlakshsolutions.com'), 
//   alternates: {
//     canonical: "/", 
//   },
//   openGraph: {
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//     url: "https://hithlakshsolutions.com",
//     siteName: "Hithlaksh Solutions",
//     images: [
//       {
//         url: "/images/logo.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Hithlaksh Solutions - AI-Powered Digital Transformation and Business Automation",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Hithlaksh: Transforming Businesses with Tech & AI",
//     description: "Hithlaksh Solutions – AI-driven tech experts specializing in business automation and digital transformation services.",
//     images: ["https://hithlakshsolutions.com/images/logo-image.jpg"],
//     site: "@hithlaksh",
//     creator: "@hithlaksh",
//   },
//   icons: {
//     icon: [
//       { url: "/favicon.ico", sizes: "any" },
//       { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//       { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
//     ],
//     apple: [
//       { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
//     ]
//   },
//   manifest: "/site.webmanifest",
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
  
//   verification: {
//     google: "fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE", // Add your Google Search Console code
//   },
//   // other: {
//   //   'theme-color': '#ffffff',
//   //   'msapplication-TileColor': '#ffffff',
//   // }
//   other: {
//     'theme-color': '#ffffff',
//     'msapplication-TileColor': '#ffffff',
//     'msvalidate.01': '681939829D408A22ED24CEFE9553B1C9',
//     'yandex-verification': '6c756b8a09618a3b',
//   }
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Favicon Links */}
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
//         <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        
//         {/* Apple Touch Icons */}
//         <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
//         <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        
//         <link rel="manifest" href="/site.webmanifest" />

//           {/* Search Engine Verification */}
//         <meta name="google-site-verification" content="fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE" />
//         <meta name="msvalidate.01" content="681939829D408A22ED24CEFE9553B1C9" />
//         <meta name="yandex-verification" content="6c756b8a09618a3b" />
        
//           {/* Sitemap reference */}
//         <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap" />
        
        
//         {/* Theme Color for browsers */}
//         <meta name="theme-color" content="#ffffff" />
//         <meta name="msapplication-TileColor" content="#ffffff" />
        
//         {/* Additional SEO Meta Tags */}
//         <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//         <meta name="author" content="Hithlaksh Solutions" />
//         <meta name="robots" content="index, follow" />
//         <meta name="googlebot" content="index, follow" />
//         <meta name="revisit-after" content="7 days" />
//         <meta name="language" content="en" />
//         <meta name="distribution" content="global" />
//         <meta name="rating" content="general" />
//         <meta name="google-site-verification" content="fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE" />
//         {/* Structured Data for SEO */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "Organization",
//               "name": "Hithlaksh Solutions",
//               "url": "https://hithlakshsolutions.com",
//               "logo": "https://hithlakshsolutions.com/images/logo.jpg",
//               "description": "AI-driven tech experts specializing in business automation, digital transformation, and process optimization",
//               "address": {
//                 "@type": "PostalAddress",               
//                 "streetAddress": "19-12-1/121, Kesavayanagunta",
//                 "addressLocality": "Tirupati",
//                 "addressRegion": "Andhra Pradesh",
//                 "postalCode": "517501",
//                 "addressCountry": "IN"
//               },
//               "areaServed": {
//                 "@type": "GeoCircle",
//                 "geoMidpoint": {
//                   "@type": "GeoCoordinates",
//                   "latitude": 13.6288,
//                   "longitude": 79.4192
//                 },
//                 "geoRadius": "50000"
//               },
//               "contactPoint": {
//                 "@type": "ContactPoint",
//                 "telephone": "+91-7795791587",
//                 "contactType": "customer service",
//                 "areaServed": ["IN", "AP"],
//                 "availableLanguage": ["English", "Telugu", "Hindi"]
//               },
//               "sameAs": [
//                 "https://x.com/hithlaksh",
//                 "https://www.instagram.com/hitlaksh?igsh=MXF4c2xubWliNGFuNQ%3D%3D&utm_source=qr",
//                 "https://www.facebook.com/profile.php?id=61572135762205"
//               ]
//             })
//           }}
//         />

//         {/* Google Analytics */}
//         <Script 
//           strategy="afterInteractive" 
//           src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD" 
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-YTG5B765ZD');
//           `}
//         </Script>
//       </head>
//       <body className={poppins.className}>
//         {children}
//         <AosAnimation />
//         <GoTop />
//       </body>
//     </html>
//   );
//}

// import React from "react";
// import "animate.css";
// import "../../styles/bootstrap.min.css";
// import "../../styles/boxicons.min.css";
// import "../../styles/flaticon.css";
// import "react-accessible-accordion/dist/fancy-example.css";
// import "swiper/css";
// import "swiper/css/bundle";
// import "../../styles/style.css";
// import "../../styles/responsive.css";
// import type { Metadata } from "next";
// import { Poppins } from "next/font/google";
// import Script from 'next/script';
// import AosAnimation from "@/components/Layout/AosAnimation";
// import GoTop from "@/components/Layout/GoTop";

// const poppins = Poppins({
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
//   display: 'swap',
// });

// export const metadata: Metadata = {
//   title: {
//     default: "Hithlaksh: Tech & AI Business Transformation",
//     template: "%s | Hithlaksh",
//   },
//   description: "Hithlaksh – AI-driven tech experts. We streamline operations, boost efficiency, and future-proof your business with smarter digital solutions.",
//   keywords: ["AI solutions", "business automation", "digital transformation", "process optimization", "enterprise software", "AI consulting", "machine learning", "business intelligence", "workflow automation", "AI implementation", "data analytics", "cloud solutions", "IT consulting", "software development"],
//   metadataBase: new URL('https://hithlakshsolutions.com'), 
//   alternates: {
//     canonical: "/", 
//   },
//   openGraph: {
//     title: "Hithlaksh: Tech & AI Business Transformation",
//     description: "Hithlaksh – AI-driven tech experts specializing in business automation and digital transformation services.",
//     url: "https://hithlakshsolutions.com",
//     siteName: "Hithlaksh",
//     images: [
//       {
//         url: "https://hithlakshsolutions.com/images/logo.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Hithlaksh - AI-Powered Digital Transformation and Business Automation",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Hithlaksh: Tech & AI Business Transformation",
//     description: "Hithlaksh – AI-driven tech experts specializing in business automation and digital transformation services.",
//     images: ["https://hithlakshsolutions.com/images/logo.jpg"],
//     site: "@hithlaksh",
//     creator: "@hithlaksh",
//   },
//   icons: {
//     icon: [
//       { url: "/favicon.ico", sizes: "any" },
//       { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//       { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
//     ],
//     apple: [
//       { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
//     ]
//   },
//   manifest: "/site.webmanifest",
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   verification: {
//     google: "fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE",
//      yandex: "6c756b8a09618a3b",
//   },
//   other: {
//     'theme-color': '#4a6cf7',
//     'msapplication-TileColor': '#4a6cf7',
//     'msvalidate.01': '681939829D408A22ED24CEFE9553B1C9',
//     'yandex-verification': '6c756b8a09618a3b',
//     'application-name': 'Hithlaksh',
//   }
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Favicon Links */}
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
//         <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        
//         {/* Apple Touch Icons */}
//         <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
//         {/* <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" /> */}
        
//         <link rel="manifest" href="/site.webmanifest" />

//         {/* Search Engine Verification */}
//         <meta name="google-site-verification" content="fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE" />
//         <meta name="msvalidate.01" content="681939829D408A22ED24CEFE9553B1C9" />
//         <meta name="yandex-verification" content="6c756b8a09618a3b" />
        
//         {/* Sitemap reference */}
//         <link rel="sitemap" type="application/xml" href="/sitemap.xml" title="Sitemap" />
        
//         {/* Theme Color for browsers */}
//         <meta name="theme-color" content="#4a6cf7" />
//         <meta name="msapplication-TileColor" content="#4a6cf7" />
        
//         {/* Additional SEO Meta Tags */}
//         <meta name="viewport" content="width=device-width, initial-scale=1.0" key="viewport" />
//         <meta name="author" content="Hithlaksh" />
//         <meta name="robots" content="index, follow" />
//         <meta name="googlebot" content="index, follow" />
//         <meta name="revisit-after" content="7 days" />
//         <meta name="language" content="en" />
//         <meta name="distribution" content="global" />
//         <meta name="rating" content="general" />
        
//         {/* Application Name */}
//         <meta name="application-name" content="Hithlaksh" />
        
//         {/* Structured Data for SEO */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "Organization",
//               "name": "Hithlaksh",
//               "url": "https://hithlakshsolutions.com",
//               "logo": "https://hithlakshsolutions.com/images/logo.jpg",
//               "description": "AI-driven tech experts specializing in business automation, digital transformation, and process optimization",
//               "address": {
//                 "@type": "PostalAddress",               
//                 "streetAddress": "19-12-1/121, Kesavayanagunta",
//                 "addressLocality": "Tirupati",
//                 "addressRegion": "Andhra Pradesh",
//                 "postalCode": "517501",
//                 "addressCountry": "IN"
//               },
//               "areaServed": {
//                 "@type": "GeoCircle",
//                 "geoMidpoint": {
//                   "@type": "GeoCoordinates",
//                   "latitude": 13.6288,
//                   "longitude": 79.4192
//                 },
//                 "geoRadius": "50000"
//               },
//               "contactPoint": {
//                 "@type": "ContactPoint",
//                 "telephone": "+91-7795791587",
//                 "contactType": "customer service",
//                 "areaServed": ["IN", "AP"],
//                 "availableLanguage": ["English", "Telugu", "Hindi"]
//               },
//               "sameAs": [
//                 "https://x.com/hithlaksh",
//                 "https://www.instagram.com/hitlaksh",
//                 "https://www.facebook.com/profile.php?id=61572135762205"
//               ]
//             })
//           }}
//         />

//         {/* Google Analytics */}
//         <Script 
//           strategy="afterInteractive" 
//           src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD" 
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-YTG5B765ZD');
//           `}
//         </Script>
//       </head>
//       <body className={poppins.className}>
//         {children}
//         <AosAnimation />
//         <GoTop />
//       </body>
//     </html>
//   );
// }



// import React from "react";
// import "animate.css";
// import "../../styles/bootstrap.min.css";
// import "../../styles/boxicons.min.css";
// import "../../styles/flaticon.css";
// import "react-accessible-accordion/dist/fancy-example.css";
// import "swiper/css";
// import "swiper/css/bundle";
// import "../../styles/style.css";
// import "../../styles/responsive.css";
// import { Poppins } from "next/font/google";
// import Script from 'next/script';
// import AosAnimation from "@/components/Layout/AosAnimation";
// import GoTop from "@/components/Layout/GoTop";

// const poppins = Poppins({
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
//   subsets: ["latin"],
//   display: 'swap',
//   preload: true,
// });

// export const metadata = {
//   title: {
//     default: "Hithlaksh: Tech & AI Business Transformation",
//     template: "%s | Hithlaksh",
//   },
//   description: "Hithlaksh – AI-driven tech experts helping businesses streamline operations, boost efficiency, and future-proof with smarter digital transformation solutions.",
//  metadataBase: new URL('https://hithlakshsolutions.com'),
//   alternates: {
//     canonical: "/",
//   },
//   openGraph: {
//     title: "Hithlaksh: Tech & AI Business Transformation",
//     description: "AI-driven tech experts specializing in business automation and digital transformation.",
//     url: "https://www.hithlakshsolutions.com",
//     siteName: "Hithlaksh",
//     images: [
//       {
//         url: "/images/logo.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Hithlaksh Logo",
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Hithlaksh: Tech & AI Business Transformation",
//     description: "AI-driven tech experts specializing in business automation and digital transformation.",
//     images: ["/images/logo.jpg"],
//     site: "@hithlaksh",
//     creator: "@hithlaksh",
//   },
//   icons: {
//     icon: [
//       { url: "/favicon.ico" },
//       { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//       { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
//     ],
//     apple: [
//       { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
//     ],
//   },
//   manifest: "/site.webmanifest",
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
//   verification: {
//     google: "fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE",
//     yandex: "6c756b8a09618a3b",
//   },
//   other: {
//     "theme-color": "#4a6cf7",
//     "msapplication-TileColor": "#4a6cf7",
//     "application-name": "Hithlaksh",
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Sitemap */}
//         <link rel="sitemap" type="application/xml" href="/sitemap.xml" />

//         {/* Website Schema */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "WebSite",
//               "name": "Hithlaksh Solutions",
//               "url": "https://www.hithlakshsolutions.com",
//               "potentialAction": {
//                 "@type": "SearchAction",
//                 "target": "https://www.hithlakshsolutions.com/{search_term_string}",
//                 "query-input": "required name=search_term_string"
//               }
//             })
//           }}
//         />

//         {/* Local Business Schema */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "LocalBusiness",
//               "name": "Hithlaksh Solutions",
//               "image": "https://hithlakshsolutions.com/_next/static/media/Logo.ad40caeb.svg",
//               "@id": "https://www.hithlakshsolutions.com",
//               "url": "https://www.hithlakshsolutions.com",
//               "telephone": "+(91) 77957 91587",
//               "address": {
//                 "@type": "PostalAddress",
//                 "streetAddress": "19-12-1/121, Kesavayanagunta",
//                 "addressLocality": "Tirupati",
//                 "postalCode": "517501",
//                 "addressCountry": "IN"
//               }
//             })
//           }}
//         />

//         {/* Organization Schema */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "Organization",
//               name: "Hithlaksh",
//               url: "https://www.hithlakshsolutions.com",
//               logo: "https://hithlakshsolutions.com/images/logo.jpg",
//               description: "AI-driven tech experts specializing in business automation and digital transformation.",
//               address: {
//                 "@type": "PostalAddress",
//                 streetAddress: "19-12-1/121, Kesavayanagunta",
//                 addressLocality: "Tirupati",
//                 addressRegion: "Andhra Pradesh",
//                 postalCode: "517501",
//                 addressCountry: "IN",
//               },
//               contactPoint: {
//                 "@type": "ContactPoint",
//                 telephone: "+91-7795791587",
//                 contactType: "customer service",
//                 availableLanguage: ["English", "Telugu", "Hindi"],
//               },
//               sameAs: [
//                 "https://x.com/hithlaksh",
//                 "https://www.instagram.com/hitlaksh",
//                 "https://www.facebook.com/profile.php?id=61572135762205",
//               ],
//             }),
//           }}
//         />

//         {/* Google Analytics */}
//         <Script
//           strategy="afterInteractive"
//           src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD"
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-YTG5B765ZD');
//           `}
//         </Script>
//       </head>
//       <body className={poppins.className}>
//         {children}
//         <AosAnimation />
//         <GoTop />
//       </body>
//     </html>
//   );
// }




import React from "react";
import "animate.css";
import "../../styles/bootstrap.min.css";
import "../../styles/boxicons.min.css";
import "../../styles/flaticon.css";
import "react-accessible-accordion/dist/fancy-example.css";
import "swiper/css";
import "swiper/css/bundle";
import "../../styles/style.css";
import "../../styles/responsive.css";
import { Poppins } from "next/font/google";
import Script from 'next/script';

import AosAnimation from "@/components/Layout/AosAnimation";
import GoTop from "@/components/Layout/GoTop";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

export const metadata = {
  title: {
    default: "AI Business, Process Automation, cloud & Agentic AI",
    template: "%s | Hithlaksh",
  },
  description: "Empower your enterprise with AI-driven business solutions, Cloud Operations, Machine learning, Devops, Analytics, N8N, LLM's, AI Agents & Data Engineering.",
  metadataBase: new URL("https://hithlakshsolutions.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Business, Process Automation, cloud & Agentic AI",
    description: "Empower your enterprise with AI-driven business solutions, Cloud Operations, Machine learning, Devops, Analytics, N8N, LLM's, AI Agents & Data Engineering.",
    url: "https://hithlakshsolutions.com/",
    siteName: "Hithlaksh",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Hithlaksh Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Business, Process Automation, cloud & Agentic AI",
    description: "Empower your enterprise with Azure data Brics, Aws Glue, Azure Synapse,S3, Amazon Bedrock, AI-powered analytics, Data Catalog & Governance Tools.",
    images: ["/images/logo.jpg"],
    site: "@hithlaksh",
    creator: "@hithlaksh",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "fzzrjYUfXhrzLVUKHf_uxcDOdPrkb5VR-lPlsIZuVdE",
    yandex: "6c756b8a09618a3b",
  },
  other: {
    "theme-color": "#4a6cf7",
    "msapplication-TileColor": "#4a6cf7",
    "application-name": "Hithlaksh",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Sitemap */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Hithlaksh",
              url: "https://hithlakshsolutions.com",
              logo: "https://hithlakshsolutions.com/images/logo.jpg",
              description: "AI-driven tech experts specializing in business automation and digital transformation.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "19-12-1/121, Kesavayanagunta",
                addressLocality: "Tirupati",
                addressRegion: "Andhra Pradesh",
                postalCode: "517501",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-7795791587",
                contactType: "customer service",
                availableLanguage: ["English", "Telugu", "Hindi"],
              },
              sameAs: [
                "https://x.com/hithlaksh",
                "https://www.instagram.com/hitlaksh",
                "https://www.facebook.com/profile.php?id=61572135762205",
              ],
            }),
          }}
        />

        {/* SEO Meta Tags */}
        <meta name="title" content="AI Business, Process Automation, cloud & Agentic AI" />
        <meta name="description" content="Empower your enterprise with AI-driven business solutions, Amazon Athena, AWS IAM, AWS Lambda, Azure Data Factory, Data Pipelines, Monitoring & Auditing" />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content="AI Business, Process Automation, cloud & Agentic AI" />
        <meta property="og:description" content="Empower your enterprise with AI-driven business solutions, Azure Stream Analytics, Data Lakes, Serverless SQL , API Management & CI/CD Pipelines" />
        <meta property="og:image" content="https://hithlakshsolutions.com/assets/hithlaksh-preview.jpg" />
        <meta property="og:url" content="https://hithlakshsolutions.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Hithlaksh" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Business, Process Automation, cloud & Agentic AI" />
        <meta name="twitter:description" content="Empower your enterprise with AI-driven business solutions, SageMaker, Vision, NLP, Speech, OpenAI, Bedrock, Azure OpenAI,Kafka, Kinesis, Event Hubs." />
        <meta name="twitter:image" content="https://hithlakshsolutions.com/assets/hithlaksh-preview.jpg" />

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-YTG5B765ZD"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YTG5B765ZD');
          `}
        </Script>
      </head>
      <body className={poppins.className}>
        {children}
        <AosAnimation />
        <GoTop />
      </body>
    </html>
  );
}
