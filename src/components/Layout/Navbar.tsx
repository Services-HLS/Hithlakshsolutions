// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import logo from "/public/images/Logo.svg";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import styles from "./Navbar.module.css";

// const Navbar: React.FC = () => {
//   const currentRoute = usePathname();
//   const router = useRouter();
//   const [menu, setMenu] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSmallLaptop, setIsSmallLaptop] = useState(false);
//   const [showProductDropdown, setShowProductDropdown] = useState(false);
//   const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
//   const scrollInProgress = useRef(false);
//   const [activeSection, setActiveSection] = useState("");

//   const toggleNavbar = () => setMenu(!menu);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       const width = window.innerWidth;
//       setIsMobile(width < 768);
//       setIsSmallLaptop(width >= 768 && width < 1024);
//     };
    
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       window.scrollTo({
//         top: element.offsetTop - 90,
//         behavior: "smooth",
//       });
//       setActiveSection(sectionId);
//     }
//   };

//   const handleNavItemHover = (sectionId: string) => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//     setHoverTimeout(setTimeout(() => scrollToSection(sectionId), 300));
//   };

//   const handleNavItemLeave = () => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//   };

//   const handleProductMouseEnter = () => {
//     handleNavItemHover("products");
//     setShowProductDropdown(true);
//   };

//   const handleProductMouseLeave = () => {
//     handleNavItemLeave();
//     setShowProductDropdown(false);
//   };

//   const handleNavItemClick = (href: string, sectionId: string) => {
//     if (href === "/") {
//       if (currentRoute === "/") {
//         scrollToSection(sectionId);
//       } else {
//         router.push("/");
//         setTimeout(() => scrollToSection(sectionId), 400);
//       }
//     } else {
//       router.push(href);
//     }
//     setActiveSection(sectionId);
//   };

//   const generateSlug = (title: string) =>
//     title.toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/^-+|-+$/g, "");

//   // Navigation items - some might be hidden on small laptops
//   const navItems = [
//     { href: "/", label: "Home", section: "home", showOnSmall: true },
//     { href: "/products", label: "Products", section: "products", showOnSmall: true },
//     { href: "/services", label: "Services", section: "services", showOnSmall: true },
//     { href: "/technologies", label: "Technologies", section: "technologies", showOnSmall: true },
//     { href: "/solutions", label: "Solutions", section: "solutions", showOnSmall: false },
//     { href: "/", label: "Domains", section: "domains", showOnSmall: false },
//     { href: "/about", label: "About Us", section: "about", showOnSmall: true },
//     { href: "/contact", label: "Contact", section: "contact", showOnSmall: true },
//   ];

//   const classOne = menu
//     ? "collapse navbar-collapse"
//     : `collapse navbar-collapse show ${styles.mobileDropdown}`;
//   const classTwo = menu
//     ? "navbar-toggler navbar-toggler-right collapsed"
//     : "navbar-toggler navbar-toggler-right";

//   return (
//     <>
//       <header
//         id="header"
//         className={`headroom ${styles.header} ${isMobile ? styles.headerMobile : ""} ${isSmallLaptop ? styles.headerSmallLaptop : ""}`}
//       >
//         <div className="startp-nav w-100">
//           <div className="container-fluid">
//             <nav className="navbar navbar-expand-md navbar-light d-flex justify-content-between align-items-center">
//               <div className={`${styles.logoContainer} mobile-nav-logo-wrap`}>
//                 <Image
//                   src={logo}
//                   alt="Hithlaksh Logo"
//                   width={isMobile ? 80 : isSmallLaptop ? 70 : 120}
//                   height={isMobile ? 80 : isSmallLaptop ? 70 : 120}
//                   style={{
//                     objectFit: "contain",
//                     borderRadius: "50%",
//                     marginRight: "8px",
//                     transform: isSmallLaptop ? "translateY(0)" : "translateY(-5px)",
//                   }}
//                 />
//                 <div className={styles.logoTextContainer}>
//                   <span className={`${styles.brandName} ${isMobile ? styles.brandNameMobile : ""} ${isSmallLaptop ? styles.brandNameSmallLaptop : ""}`}>
//                     Hithlaksh Solutions
//                   </span>
//                   <span className={`${styles.tagline} ${isMobile ? styles.taglineMobile : ""} ${isSmallLaptop ? styles.taglineSmallLaptop : ""}`}>
//                     Transforming Ideas into Reality
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={toggleNavbar}
//                 className={`${classTwo} custom-hamburger`}
//                 type="button"
//                 aria-label="Toggle navigation"
//               >
//                 <span className="icon-bar top-bar"></span>
//                 <span className="icon-bar middle-bar"></span>
//                 <span className="icon-bar bottom-bar"></span>
//               </button>

//               <div className={classOne} id="navbarSupportedContent">
//                 <ul
//                   className={`navbar-nav ms-auto d-flex align-items-center ${styles.navItemsContainer}`}
//                 >
//                   {navItems.map((item) => {
//                     if (isSmallLaptop && !item.showOnSmall) return null;
                    
//                     const isProduct = item.label === "Products";
//                     const isActive =
//                       (currentRoute === item.href && item.href !== "/") ||
//                       activeSection === item.section;

//                     return (
//                       <li
//                         key={item.href + item.label}
//                         className={`nav-item ${isProduct ? styles.dropdown : ""}`}
//                         onMouseEnter={() =>
//                           isProduct
//                             ? handleProductMouseEnter()
//                             : handleNavItemHover(item.section)
//                         }
//                         onMouseLeave={() =>
//                           isProduct
//                             ? handleProductMouseLeave()
//                             : handleNavItemLeave()
//                         }
//                       >
//                         <Link
//                           href={item.href}
//                           onClick={(e) => {
//                             e.preventDefault();
//                             handleNavItemClick(item.href, item.section);
//                           }}
//                           className={`nav-link ${isActive ? "active" : ""} ${isSmallLaptop ? styles.navLinkSmallLaptop : ""}`}
//                         >
//                           <span className="nav-link-text">{item.label}</span>
//                           <span className="nav-link-underline"></span>
//                         </Link>
//                         {isProduct && (
//                           <div 
//                             className={`${styles.dropdownList} ${showProductDropdown ? styles.dropdownListShow : ''} ${styles.customDropdown} ${isSmallLaptop ? styles.dropdownSmallLaptop : ''}`}
//                             onMouseEnter={handleProductMouseEnter}
//                             onMouseLeave={handleProductMouseLeave}
//                           >
//                             <div className={styles.dropdownInnerBlock}>
//                               <div className="container-large">
//                                 <div className="detail_main-block">
//                                   <div className="div-block-9">
//                                     <div className={`${styles.productGrid} ${styles.fullWidthProducts} ${isSmallLaptop ? styles.productGridSmallLaptop : ''}`}>
//                                       {OurProductsSection.cards.map((card) => {
//                                         const slug = generateSlug(card.cardTitle);
//                                         const isOff2On = card.cardTitle === "Offline to Online (Off2On)";
//                                         return (
//                                           <Link
//                                             key={slug}
//                                             href={`/products/${slug}`}
//                                             className={`${styles.productCard} w-inline-block`}
//                                             tabIndex={0}
//                                           >
//                                             <div className={styles.productCardInner}>
//                                               <Image
//                                                 src={card.cardImage}
//                                                 loading="lazy"
//                                                 alt=""
//                                                 width={isOff2On ? (isSmallLaptop ? 60 : 70) : (isSmallLaptop ? 40 : 50)}
//                                                 height={isOff2On ? (isSmallLaptop ? 60 : 70) : (isSmallLaptop ? 40 : 50)}
//                                                 className={styles.productImage}
//                                                 style={{
//                                                   objectFit: "contain",
//                                                   ...(isOff2On && { objectFit: 'contain' })
//                                                 }}
//                                               />
//                                               <div className={`${styles.productTitle} ${isSmallLaptop ? styles.productTitleSmallLaptop : ''}`}>
//                                                 {card.cardTitle}
//                                               </div>
//                                             </div>
//                                           </Link>
//                                         );
//                                       })}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         )}
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             </nav>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// };

// export default Navbar;

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import logo from "/public/images/Logo.svg";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import styles from "./Navbar.module.css";

// const Navbar: React.FC = () => {
//   const currentRoute = usePathname();
//   const router = useRouter();
//   const [menu, setMenu] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSmallLaptop, setIsSmallLaptop] = useState(false);
//   const [isVerySmallLaptop, setIsVerySmallLaptop] = useState(false);
//   const [showProductDropdown, setShowProductDropdown] = useState(false);
//   const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
//   const scrollInProgress = useRef(false);
//   const [activeSection, setActiveSection] = useState("");

//   const toggleNavbar = () => setMenu(!menu);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       const width = window.innerWidth;
//       setIsMobile(width < 768);
//       setIsSmallLaptop(width >= 768 && width < 1024);
//       setIsVerySmallLaptop(width >= 768 && width < 900);
//     };
    
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       window.scrollTo({
//         top: element.offsetTop - 90,
//         behavior: "smooth",
//       });
//       setActiveSection(sectionId);
//     }
//   };

//   const handleNavItemHover = (sectionId: string) => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//     setHoverTimeout(setTimeout(() => scrollToSection(sectionId), 300));
//   };

//   const handleNavItemLeave = () => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//   };

//   const handleProductMouseEnter = () => {
//     handleNavItemHover("products");
//     setShowProductDropdown(true);
//   };

//   const handleProductMouseLeave = () => {
//     handleNavItemLeave();
//     setShowProductDropdown(false);
//   };

//   const handleNavItemClick = (href: string, sectionId: string) => {
//     if (href === "/") {
//       if (currentRoute === "/") {
//         scrollToSection(sectionId);
//       } else {
//         router.push("/");
//         setTimeout(() => scrollToSection(sectionId), 400);
//       }
//     } else {
//       router.push(href);
//     }
//     setActiveSection(sectionId);
//   };

//   const generateSlug = (title: string) =>
//     title.toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/^-+|-+$/g, "");

//   // Navigation items - some might be hidden on small laptops
//   const navItems = [
//     { href: "/", label: "Home", section: "home", showOnSmall: true, showOnVerySmall: true },
//     { href: "/products", label: "Products", section: "products", showOnSmall: true, showOnVerySmall: true },
//     { href: "/services", label: "Services", section: "services", showOnSmall: true, showOnVerySmall: true },
//     { href: "/technologies", label: "Tech", section: "technologies", showOnSmall: true, showOnVerySmall: true, fullLabel: "Technologies" },
//     { href: "/solutions", label: "Solutions", section: "solutions", showOnSmall: false, showOnVerySmall: false },
//     { href: "/", label: "Domains", section: "domains", showOnSmall: false, showOnVerySmall: false },
//     { href: "/about", label: "About", section: "about", showOnSmall: true, showOnVerySmall: true, fullLabel: "About Us" },
//     { href: "/contact", label: "Contact", section: "contact", showOnSmall: true, showOnVerySmall: true },
//   ];

//   const classOne = menu
//     ? "collapse navbar-collapse"
//     : `collapse navbar-collapse show ${styles.mobileDropdown}`;
//   const classTwo = menu
//     ? "navbar-toggler navbar-toggler-right collapsed"
//     : "navbar-toggler navbar-toggler-right";

//   return (
//     <>
//       <header
//         id="header"
//         className={`headroom ${styles.header} ${isMobile ? styles.headerMobile : ""} ${isSmallLaptop ? styles.headerSmallLaptop : ""} ${isVerySmallLaptop ? styles.headerVerySmallLaptop : ""}`}
//       >
//         <div className="startp-nav w-100">
//           <div className="container-fluid">
//             <nav className="navbar navbar-expand-md navbar-light d-flex justify-content-between align-items-center">
//               <div className={`${styles.logoContainer} mobile-nav-logo-wrap`}>
//                 <Image
//                   src={logo}
//                   alt="Hithlaksh Logo"
//                   width={isMobile ? 80 : isVerySmallLaptop ? 45 : isSmallLaptop ? 55 : 120}
//                   height={isMobile ? 80 : isVerySmallLaptop ? 45 : isSmallLaptop ? 55 : 120}
//                   style={{
//                     objectFit: "contain",
//                     borderRadius: "50%",
//                     marginRight: "8px",
//                     transform: isSmallLaptop || isVerySmallLaptop ? "translateY(0)" : "translateY(-5px)",
//                   }}
//                 />
//                 <div className={styles.logoTextContainer}>
//                   <span className={`${styles.brandName} ${isMobile ? styles.brandNameMobile : ""} ${isSmallLaptop ? styles.brandNameSmallLaptop : ""} ${isVerySmallLaptop ? styles.brandNameVerySmallLaptop : ""}`}>
//                     {isVerySmallLaptop ? "Hithlaksh" : "Hithlaksh Solutions"}
//                   </span>
//                   <span className={`${styles.tagline} ${isMobile ? styles.taglineMobile : ""} ${isSmallLaptop ? styles.taglineSmallLaptop : ""} ${isVerySmallLaptop ? styles.taglineVerySmallLaptop : ""}`}>
//                     {isVerySmallLaptop ? "Transforming Ideas" : "Transforming Ideas into Reality"}
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={toggleNavbar}
//                 className={`${classTwo} custom-hamburger`}
//                 type="button"
//                 aria-label="Toggle navigation"
//               >
//                 <span className="icon-bar top-bar"></span>
//                 <span className="icon-bar middle-bar"></span>
//                 <span className="icon-bar bottom-bar"></span>
//               </button>

//               <div className={classOne} id="navbarSupportedContent">
//                 <ul
//                   className={`navbar-nav ms-auto d-flex align-items-center ${styles.navItemsContainer}`}
//                 >
//                   {navItems.map((item) => {
//                     if ((isSmallLaptop && !item.showOnSmall) || (isVerySmallLaptop && !item.showOnVerySmall)) return null;
                    
//                     const isProduct = item.label === "Products";
//                     const isActive =
//                       (currentRoute === item.href && item.href !== "/") ||
//                       activeSection === item.section;

//                     // Use short label for small screens if available, otherwise use full label
//                     const displayLabel = (isSmallLaptop || isVerySmallLaptop) ? item.label : (item.fullLabel || item.label);

//                     return (
//                       <li
//                         key={item.href + item.label}
//                         className={`nav-item ${isProduct ? styles.dropdown : ""} ${item.label === "About" ? styles.aboutUsItem : ""} ${item.label === "Contact" ? styles.contactItem : ""} ${item.label === "Tech" ? styles.techItem : ""}`}
//                         onMouseEnter={() =>
//                           isProduct
//                             ? handleProductMouseEnter()
//                             : handleNavItemHover(item.section)
//                         }
//                         onMouseLeave={() =>
//                           isProduct
//                             ? handleProductMouseLeave()
//                             : handleNavItemLeave()
//                         }
//                       >
//                         <Link
//                           href={item.href}
//                           onClick={(e) => {
//                             e.preventDefault();
//                             handleNavItemClick(item.href, item.section);
//                           }}
//                           className={`nav-link ${isActive ? "active" : ""} ${isSmallLaptop ? styles.navLinkSmallLaptop : ""} ${isVerySmallLaptop ? styles.navLinkVerySmallLaptop : ""} ${item.label === "About" ? styles.aboutUsLink : ""} ${item.label === "Contact" ? styles.contactLink : ""} ${item.label === "Tech" ? styles.techLink : ""}`}
//                           title={item.fullLabel || item.label} // Show full label on hover
//                         >
//                           <span className="nav-link-text">{displayLabel}</span>
//                           <span className="nav-link-underline"></span>
//                         </Link>
//                         {isProduct && (
//                           <div 
//                             className={`${styles.dropdownList} ${showProductDropdown ? styles.dropdownListShow : ''} ${styles.customDropdown} ${isSmallLaptop ? styles.dropdownSmallLaptop : ''} ${isVerySmallLaptop ? styles.dropdownVerySmallLaptop : ''}`}
//                             onMouseEnter={handleProductMouseEnter}
//                             onMouseLeave={handleProductMouseLeave}
//                           >
//                             <div className={styles.dropdownInnerBlock}>
//                               <div className="container-large">
//                                 <div className="detail_main-block">
//                                   <div className="div-block-9">
//                                     <div className={`${styles.productGrid} ${styles.fullWidthProducts} ${isSmallLaptop ? styles.productGridSmallLaptop : ''} ${isVerySmallLaptop ? styles.productGridVerySmallLaptop : ''}`}>
//                                       {OurProductsSection.cards.map((card) => {
//                                         const slug = generateSlug(card.cardTitle);
//                                         const isOff2On = card.cardTitle === "Offline to Online (Off2On)";
//                                         return (
//                                           <Link
//                                             key={slug}
//                                             href={`/products/${slug}`}
//                                             className={`${styles.productCard} w-inline-block`}
//                                             tabIndex={0}
//                                           >
//                                             <div className={styles.productCardInner}>
//                                               <Image
//                                                 src={card.cardImage}
//                                                 loading="lazy"
//                                                 alt="card"
//                                                 width={isOff2On ? (isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 70) : (isVerySmallLaptop ? 35 : isSmallLaptop ? 40 : 50)}
//                                                 height={isOff2On ? (isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 70) : (isVerySmallLaptop ? 35 : isSmallLaptop ? 40 : 50)}
//                                                 className={styles.productImage}
//                                                 style={{
//                                                   objectFit: "contain",
//                                                   ...(isOff2On && { objectFit: 'contain' })
//                                                 }}
//                                               />
//                                               <div className={`${styles.productTitle} ${isSmallLaptop ? styles.productTitleSmallLaptop : ''} ${isVerySmallLaptop ? styles.productTitleVerySmallLaptop : ''}`}>
//                                                 {card.cardTitle}
//                                               </div>
//                                             </div>
//                                           </Link>
//                                         );
//                                       })}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         )}
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             </nav>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// };

// export default Navbar;



"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import logo from "/public/images/Logo.svg";
import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
import styles from "./Navbar.module.css";

import {
  Modal,
  Box,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css";
import "swiper/css/navigation";

interface SubProject {
  name: string;
  carouselImages: string[];
  videoUrl?: string;
  externalUrl?: string;
}

interface ProductCard {
  cardTitle: string;
  cardDesc: string;
  cardImage: any;
  carouselImages?: string[];
  videoUrl?: string;
  externalUrl?: string;
  status?: string;
  subProjects?: SubProject[];
}

const Navbar: React.FC = () => {
  const currentRoute = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isSmallLaptop, setIsSmallLaptop] = useState(false);
  const [isVerySmallLaptop, setIsVerySmallLaptop] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const scrollInProgress = useRef(false);
  const [activeSection, setActiveSection] = useState("");

  // ✅ Modal states
  const [open, setOpen] = useState(false);
  const [comingSoonOpen, setComingSoonOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
  const [selectedSubProject, setSelectedSubProject] =
    useState<SubProject | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

  const toggleNavbar = () => setMenu(!menu);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsSmallLaptop(width >= 768 && width < 1024);
      setIsVerySmallLaptop(width >= 768 && width < 900);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 90,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  const handleNavItemHover = (sectionId: string) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setHoverTimeout(setTimeout(() => scrollToSection(sectionId), 300));
  };

  const handleNavItemLeave = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
  };

  // ✅ FIXED: Products hover → dropdown + scroll
  const handleProductMouseEnter = () => {
    setShowProductDropdown(true);

    if (hoverTimeout) clearTimeout(hoverTimeout);
    setHoverTimeout(setTimeout(() => {
      if (currentRoute === "/") {
        scrollToSection("products");
      }
    }, 300));
  };

  const handleProductMouseLeave = () => {
    handleNavItemLeave();
    setShowProductDropdown(false);
  };

  const handleNavItemClick = (href: string, sectionId: string) => {
    if (href === "/") {
      if (currentRoute === "/") {
        scrollToSection(sectionId);
      } else {
        router.push("/");
        setTimeout(() => scrollToSection(sectionId), 400);
      }
    } else {
      router.push(href);
    }
    setActiveSection(sectionId);
  };

  const handleOpen = (card: ProductCard) => {
    // Check if this is a "Coming Soon" product
    const comingSoonProducts = [
      "CertGen - Certificate Generator",
      "Omni Channel Engagement",
      "Offline to Online (Off2On)",
      "R360",
      "Education ERP",
    ];
    
    if (comingSoonProducts.includes(card.cardTitle)) {
      setSelectedCard(card);
      setComingSoonOpen(true);
    } else {
      setSelectedCard(card);
      setSelectedSubProject(null);
      setOpen(true);
    }
    setShowProductDropdown(false);
  };

  const handleClose = () => {
    setOpen(false);
    setComingSoonOpen(false);
    setSelectedCard(null);
    setSelectedSubProject(null);
  };

  // Coming Soon + Visit Website logic
  const contactTitles = [
    "Fair price - E Commerce",
    "DMS - Document Management System",
    "Property Management System",
    "Auction Solution",
    "Manufacturing Ecommerce",
  ];
  const noButtonTitles = [
    "Offline to Online (Off2On)",
    "R360",
    "CertGen - Certificate Generator",
    "Omni Channel Engagement",
    "Education ERP",                                               
  ];
  const subProjectContactBlock = [
    "Municipal Corporation",
    "Urban Development Authority",
  ];

  const shouldHideVisitButton = () => {
    const title = selectedCard?.cardTitle ?? "";
    const subName = selectedSubProject?.name ?? "";
    if (noButtonTitles.includes(title)) return true;
    if (
      title === "Property Management System" &&
      subProjectContactBlock.includes(subName)
    ) {
      return true;
    }
    return false;
  };

  const shouldNavigateToContact = () => {
    const title = selectedCard?.cardTitle ?? "";
    return contactTitles.includes(title);
  };

  const displayCard = selectedSubProject
    ? {
        ...selectedCard!,
        cardTitle: selectedSubProject.name,
        carouselImages: selectedSubProject.carouselImages,
        videoUrl: selectedSubProject.videoUrl,
        externalUrl: selectedSubProject.externalUrl,
      }
    : selectedCard;

  const navItems = [
    { href: "/", label: "Home", section: "home", showOnSmall: true, showOnVerySmall: true },
    { href: "/products", label: "Products", section: "products", showOnSmall: true, showOnVerySmall: true },
    { href: "/services", label: "Services", section: "services", showOnSmall: true, showOnVerySmall: true },
    { href: "/technologies", label: "Tech", section: "technologies", showOnSmall: true, showOnVerySmall: true, fullLabel: "Technologies" },
    { href: "/solutions", label: "Solutions", section: "solutions", showOnSmall: false, showOnVerySmall: false },
    { href: "/", label: "Domains", section: "domains", showOnSmall: false, showOnVerySmall: false },
    { href: "/about", label: "About", section: "about", showOnSmall: true, showOnVerySmall: true, fullLabel: "About Us" },
    { href: "/contact", label: "Contact", section: "contact", showOnSmall: true, showOnVerySmall: true },
  ];

  const classOne = menu
    ? "collapse navbar-collapse"
    : `collapse navbar-collapse show ${styles.mobileDropdown}`;
  const classTwo = menu
    ? "navbar-toggler navbar-toggler-right collapsed"
    : "navbar-toggler navbar-toggler-right";

  return (
    <>
      <header
        id="header"
        className={`headroom ${styles.header} ${isMobile ? styles.headerMobile : ""} ${isSmallLaptop ? styles.headerSmallLaptop : ""} ${isVerySmallLaptop ? styles.headerVerySmallLaptop : ""}`}
      >
        <div className="startp-nav w-100">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-md navbar-light d-flex justify-content-between align-items-center">
              {/* Logo */}
              <div className={`${styles.logoContainer} mobile-nav-logo-wrap`}>
                <Image
                  src={logo}
                  alt="Hithlaksh Logo"
                  width={isMobile ? 80 : isVerySmallLaptop ? 45 : isSmallLaptop ? 55 : 120}
                  height={isMobile ? 80 : isVerySmallLaptop ? 45 : isSmallLaptop ? 55 : 120}
                  style={{ objectFit: "contain", borderRadius: "50%", marginRight: "8px" }}
                />
                <div className={styles.logoTextContainer}>
                  <span className={styles.brandName}>
                    {isVerySmallLaptop ? "Hithlaksh" : "Hithlaksh Solutions"}
                  </span>
                  <span className={styles.tagline}>
                    {isVerySmallLaptop ? "Transforming Ideas" : "Transforming Ideas into Reality"}
                  </span>
                </div>
              </div>

              <button
                onClick={toggleNavbar}
                className={`${classTwo} custom-hamburger`}
                type="button"
                aria-label="Toggle navigation"
              >
                <span className="icon-bar top-bar"></span>
                <span className="icon-bar middle-bar"></span>
                <span className="icon-bar bottom-bar"></span>
              </button>

              {/* Navbar Items */}
              <div className={classOne} id="navbarSupportedContent">
                <ul className={`navbar-nav ms-auto d-flex align-items-center ${styles.navItemsContainer}`}>
                  {navItems.map((item) => {
                    if ((isSmallLaptop && !item.showOnSmall) || (isVerySmallLaptop && !item.showOnVerySmall)) return null;
                    const isProduct = item.label === "Products";
                    const isActive = (currentRoute === item.href && item.href !== "/") || activeSection === item.section;
                    const displayLabel = (isSmallLaptop || isVerySmallLaptop) ? item.label : (item.fullLabel || item.label);

                    return (
                      <li
                        key={item.href + item.label}
                        className={`nav-item ${isProduct ? styles.dropdown : ""}`}
                        onMouseEnter={() =>
                          isProduct ? handleProductMouseEnter() : handleNavItemHover(item.section)
                        }
                        onMouseLeave={() =>
                          isProduct ? handleProductMouseLeave() : handleNavItemLeave()
                        }
                      >
                        <Link
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavItemClick(item.href, item.section);
                          }}
                          className={`nav-link ${isActive ? "active" : ""}`}
                        >
                          <span className="nav-link-text">{displayLabel}</span>
                          <span className="nav-link-underline"></span>
                        </Link>

                        {/* Product Dropdown */}
                        {isProduct && (
                          <div
                            className={`${styles.dropdownList} ${showProductDropdown ? styles.dropdownListShow : ""} ${styles.customDropdown}`}
                            onMouseEnter={handleProductMouseEnter}
                            onMouseLeave={handleProductMouseLeave}
                          >
                            <div className={styles.dropdownInnerBlock}>
                              <div className={`${styles.productGrid}`}>
                                {OurProductsSection.cards.map((card) => (
                                  <div
                                    key={card.cardTitle}
                                    className={`${styles.productCard} w-inline-block`}
                                    onClick={() => handleOpen(card)}
                                  >
                                    <div className={styles.productCardInner}>
                                      <Image src={card.cardImage} loading="lazy" alt="card" width={50} height={50} className={styles.productImage} />
                                      <div className={styles.productTitle}>{card.cardTitle}</div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* ✅ Regular Product Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            top: "100px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "95%",
            maxWidth: 1000,
            maxHeight: "80vh",
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: 24,
            p: { xs: 2, sm: 3 },
            overflowY: "auto",
          }}
        >
          <IconButton onClick={handleClose} sx={{ position: "absolute", top: 10, right: 10 }}>
            <CloseIcon />
          </IconButton>

          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            {selectedSubProject?.name || selectedCard?.cardTitle}
          </h2>

          {selectedCard?.subProjects && !selectedSubProject && (
            <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
              {selectedCard.subProjects.map((sub) => (
                <button
                  key={sub.name}
                  className="btn btn-outline-primary"
                  onClick={() => setSelectedSubProject(sub)}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}

          {!!displayCard?.carouselImages?.length && (
            <>
              <Swiper
                modules={[Autoplay, Navigation]}
                autoplay={{ delay: 3000 }}
                loop
                navigation
                onSwiper={setSwiperInstance}
                onSlideChange={(s) => setActiveIndex(s.realIndex)}
                style={{ width: "100%", height: "45vh", marginTop: 20 }}
              >
                {displayCard.carouselImages.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img src={img} alt={`slide-${i}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16 }}>
                {displayCard.carouselImages.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => swiperInstance?.slideToLoop(i)}
                    style={{
                      width: 30,
                      height: 4,
                      backgroundColor: i === activeIndex ? "#007bff" : "#ccc",
                      borderRadius: 2,
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {displayCard?.videoUrl && (
            <>
              <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: "8px", marginTop: "10px" }}>
                <iframe
                  src={displayCard.videoUrl}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                ></iframe>
              </div>
            </>
          )}

          {!shouldHideVisitButton() && (
            <div style={{ textAlign: "center", marginTop: 30 }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (shouldNavigateToContact()) {
                    router.push("/contact");
                  } else if (displayCard?.externalUrl) {
                    window.open(displayCard.externalUrl, "_blank");
                  }
                }}
              >
                Visit Website
              </button>
            </div>
          )}
        </Box>
      </Modal>

      {/* ✅ Coming Soon Modal */}
      <Modal open={comingSoonOpen} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            top: "100px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "95%",
            maxWidth: 1000,
            maxHeight: "80vh",
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: 24,
            p: { xs: 2, sm: 3 },
            overflowY: "auto",
          }}
        >
          <IconButton 
            onClick={handleClose} 
            sx={{ position: "absolute", top: 10, right: 10 }}
          >
            <CloseIcon />
          </IconButton>

          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            {selectedCard?.cardTitle}
          </h2>
          
          <div className="coming-soon-container" style={{ 
            textAlign: "center", 
            padding: "20px", 
            border: "2px solid #007bff", 
            borderRadius: "12px",
            animation: "pulse 6s infinite ease-in-out"
          }}>
            <p className="coming-soon-text" style={{ 
              fontSize: "16px", 
              fontWeight: 500, 
              marginBottom: "15px" 
            }}>
              This product is currently under development. Stay tuned!
            </p>
            
            <div className="coming-soon-button" style={{ 
              fontSize: "20px", 
              fontWeight: "bold", 
              padding: "12px 24px", 
              animation: "fadeColors 6s infinite ease-in-out",
              borderRadius: "8px"
            }}>
              COMING SOON
            </div>
          </div>

         
        </Box>
      </Modal>

      <style jsx global>{`
        @keyframes pulse {
          0% {
            border-color: #007bff;
            box-shadow: 0 0 0 rgba(0, 123, 255, 0.4);
          }
          50% {
            border-color: #0056b3;
            box-shadow: 0 0 20px rgba(0, 123, 255, 0.8);
          }
          100% {
            border-color: #007bff;
            box-shadow: 0 0 0 rgba(0, 123, 255, 0.4);
          }
        }
        
        @keyframes fadeColors {
          0% {
            background: #e3f2fd;
            color: #0d47a1;
          }
          25% {
            background: #f1f8e9;
            color: #33691e;
          }
          50% {
            background: #fff3e0;
            color: #e65100;
          }
          75% {
            background: #fce4ec;
            color: #880e4f;
          }
          100% {
            background: #e3f2fd;
            color: #0d47a1;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import logo from "/public/images/Logo.svg";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import styles from "./Navbar.module.css";

// const Navbar: React.FC = () => {
//   const currentRoute = usePathname();
//   const router = useRouter();
//   const [menu, setMenu] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isSmallLaptop, setIsSmallLaptop] = useState(false);
//   const [isVerySmallLaptop, setIsVerySmallLaptop] = useState(false);
//   const [showProductDropdown, setShowProductDropdown] = useState(false);
//   const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
//   const scrollInProgress = useRef(false);
//   const [activeSection, setActiveSection] = useState("");

//   const toggleNavbar = () => setMenu(!menu);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       const width = window.innerWidth;
//       setIsMobile(width < 768);
//       setIsSmallLaptop(width >= 768 && width < 1024);
//       setIsVerySmallLaptop(width >= 768 && width < 900);
//     };
    
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       window.scrollTo({
//         top: element.offsetTop - 90,
//         behavior: "smooth",
//       });
//       setActiveSection(sectionId);
//     }
//   };

//   const handleNavItemHover = (sectionId: string) => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//     setHoverTimeout(setTimeout(() => scrollToSection(sectionId), 300));
//   };

//   const handleNavItemLeave = () => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//   };

//   const handleProductMouseEnter = () => {
//     handleNavItemHover("products");
//     setShowProductDropdown(true);
//   };

//   const handleProductMouseLeave = () => {
//     handleNavItemLeave();
//     setShowProductDropdown(false);
//   };

//   const handleNavItemClick = (href: string, sectionId: string) => {
//     if (href === "/") {
//       if (currentRoute === "/") {
//         scrollToSection(sectionId);
//       } else {
//         router.push("/");
//         setTimeout(() => scrollToSection(sectionId), 400);
//       }
//     } else {
//       router.push(href);
//     }
//     setActiveSection(sectionId);
//   };

//   const generateSlug = (title: string) =>
//     title.toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/^-+|-+$/g, "");

//   // Navigation items - some might be hidden on small laptops
//   const navItems = [
//     { href: "/", label: "Home", section: "home", showOnSmall: true, showOnVerySmall: true },
//     { href: "/products", label: "Products", section: "products", showOnSmall: true, showOnVerySmall: true },
//     { href: "/services", label: "Services", section: "services", showOnSmall: true, showOnVerySmall: true },
//     { href: "/technologies", label: "Technologies", section: "technologies", showOnSmall: false, showOnVerySmall: false },
//     { href: "/solutions", label: "Solutions", section: "solutions", showOnSmall: false, showOnVerySmall: false },
//     { href: "/", label: "Domains", section: "domains", showOnSmall: false, showOnVerySmall: false },
//     { href: "/about", label: "About Us", section: "about", showOnSmall: true, showOnVerySmall: true },
//     { href: "/contact", label: "Contact", section: "contact", showOnSmall: true, showOnVerySmall: true },
//   ];

//   const classOne = menu
//     ? "collapse navbar-collapse"
//     : `collapse navbar-collapse show ${styles.mobileDropdown}`;
//   const classTwo = menu
//     ? "navbar-toggler navbar-toggler-right collapsed"
//     : "navbar-toggler navbar-toggler-right";

//   return (
//     <>
//       <header
//         id="header"
//         className={`headroom ${styles.header} ${isMobile ? styles.headerMobile : ""} ${isSmallLaptop ? styles.headerSmallLaptop : ""} ${isVerySmallLaptop ? styles.headerVerySmallLaptop : ""}`}
//       >
//         <div className="startp-nav w-100">
//           <div className="container-fluid">
//             <nav className="navbar navbar-expand-md navbar-light d-flex justify-content-between align-items-center">
//               <div className={`${styles.logoContainer} mobile-nav-logo-wrap`}>
//                 <Image
//                   src={logo}
//                   alt="Hithlaksh Logo"
//                   width={isMobile ? 80 : isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 120}
//                   height={isMobile ? 80 : isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 120}
//                   style={{
//                     objectFit: "contain",
//                     borderRadius: "50%",
//                     marginRight: "8px",
//                     transform: isSmallLaptop || isVerySmallLaptop ? "translateY(0)" : "translateY(-5px)",
//                   }}
//                 />
//                 <div className={styles.logoTextContainer}>
//                   <span className={`${styles.brandName} ${isMobile ? styles.brandNameMobile : ""} ${isSmallLaptop ? styles.brandNameSmallLaptop : ""} ${isVerySmallLaptop ? styles.brandNameVerySmallLaptop : ""}`}>
//                     Hithlaksh Solutions
//                   </span>
//                   <span className={`${styles.tagline} ${isMobile ? styles.taglineMobile : ""} ${isSmallLaptop ? styles.taglineSmallLaptop : ""} ${isVerySmallLaptop ? styles.taglineVerySmallLaptop : ""}`}>
//                     Transforming Ideas into Reality
//                   </span>
//                 </div>
//               </div>

//               <button
//                 onClick={toggleNavbar}
//                 className={`${classTwo} custom-hamburger`}
//                 type="button"
//                 aria-label="Toggle navigation"
//               >
//                 <span className="icon-bar top-bar"></span>
//                 <span className="icon-bar middle-bar"></span>
//                 <span className="icon-bar bottom-bar"></span>
//               </button>

//               <div className={classOne} id="navbarSupportedContent">
//                 <ul
//                   className={`navbar-nav ms-auto d-flex align-items-center ${styles.navItemsContainer}`}
//                 >
//                   {navItems.map((item) => {
//                     if ((isSmallLaptop && !item.showOnSmall) || (isVerySmallLaptop && !item.showOnVerySmall)) return null;
                    
//                     const isProduct = item.label === "Products";
//                     const isActive =
//                       (currentRoute === item.href && item.href !== "/") ||
//                       activeSection === item.section;

//                     return (
//                       <li
//                         key={item.href + item.label}
//                         className={`nav-item ${isProduct ? styles.dropdown : ""} ${item.label === "About Us" ? styles.aboutUsItem : ""} ${item.label === "Contact" ? styles.contactItem : ""}`}
//                         onMouseEnter={() =>
//                           isProduct
//                             ? handleProductMouseEnter()
//                             : handleNavItemHover(item.section)
//                         }
//                         onMouseLeave={() =>
//                           isProduct
//                             ? handleProductMouseLeave()
//                             : handleNavItemLeave()
//                         }
//                       >
//                         <Link
//                           href={item.href}
//                           onClick={(e) => {
//                             e.preventDefault();
//                             handleNavItemClick(item.href, item.section);
//                           }}
//                           className={`nav-link ${isActive ? "active" : ""} ${isSmallLaptop ? styles.navLinkSmallLaptop : ""} ${isVerySmallLaptop ? styles.navLinkVerySmallLaptop : ""} ${item.label === "About Us" ? styles.aboutUsLink : ""} ${item.label === "Contact" ? styles.contactLink : ""}`}
//                         >
//                           <span className="nav-link-text">{item.label}</span>
//                           <span className="nav-link-underline"></span>
//                         </Link>
//                         {isProduct && (
//                           <div 
//                             className={`${styles.dropdownList} ${showProductDropdown ? styles.dropdownListShow : ''} ${styles.customDropdown} ${isSmallLaptop ? styles.dropdownSmallLaptop : ''} ${isVerySmallLaptop ? styles.dropdownVerySmallLaptop : ''}`}
//                             onMouseEnter={handleProductMouseEnter}
//                             onMouseLeave={handleProductMouseLeave}
//                           >
//                             <div className={styles.dropdownInnerBlock}>
//                               <div className="container-large">
//                                 <div className="detail_main-block">
//                                   <div className="div-block-9">
//                                     <div className={`${styles.productGrid} ${styles.fullWidthProducts} ${isSmallLaptop ? styles.productGridSmallLaptop : ''} ${isVerySmallLaptop ? styles.productGridVerySmallLaptop : ''}`}>
//                                       {OurProductsSection.cards.map((card) => {
//                                         const slug = generateSlug(card.cardTitle);
//                                         const isOff2On = card.cardTitle === "Offline to Online (Off2On)";
//                                         return (
//                                           <Link
//                                             key={slug}
//                                             href={`/products/${slug}`}
//                                             className={`${styles.productCard} w-inline-block`}
//                                             tabIndex={0}
//                                           >
//                                             <div className={styles.productCardInner}>
//                                               <Image
//                                                 src={card.cardImage}
//                                                 loading="lazy"
//                                                 alt=""
//                                                 width={isOff2On ? (isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 70) : (isVerySmallLaptop ? 35 : isSmallLaptop ? 40 : 50)}
//                                                 height={isOff2On ? (isVerySmallLaptop ? 50 : isSmallLaptop ? 60 : 70) : (isVerySmallLaptop ? 35 : isSmallLaptop ? 40 : 50)}
//                                                 className={styles.productImage}
//                                                 style={{
//                                                   objectFit: "contain",
//                                                   ...(isOff2On && { objectFit: 'contain' })
//                                                 }}
//                                               />
//                                               <div className={`${styles.productTitle} ${isSmallLaptop ? styles.productTitleSmallLaptop : ''} ${isVerySmallLaptop ? styles.productTitleVerySmallLaptop : ''}`}>
//                                                 {card.cardTitle}
//                                               </div>
//                                             </div>
//                                           </Link>
//                                         );
//                                       })}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         )}
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             </nav>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// };

// export default Navbar;