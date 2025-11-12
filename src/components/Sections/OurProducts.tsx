// "use client";

// import React from "react";
// import Image from "next/image";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";

// // Shape Images
// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// const OurProduct: React.FC = () => {
//   return (
//     <>
//       <div className="ml-services-area ptb-80">
//         <div className="container">
//           <div className="section-title">
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, cardIdx) => {
//               return (
//                 <div
//                   key={cardIdx}
//                   className="col-lg-4 col-sm-6"
//                   data-aos="fade-up"
//                   data-aos-delay={100 * (cardIdx + 1)}
//                   data-aos-duration="700"
//                   data-aos-once="true"
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       flexDirection: "column",
//                       alignItems: "center",
//                     }}
//                     className="single-ml-services-box"
//                   >
//                     <div
//                       style={{ width: "155px", height: "180px" }}
//                       className="image"
//                     >
//                       <Image
//                         src={card.cardImage}
//                         alt="image"
//                         style={{
//                           objectFit: "contain",
//                           width: "100%",
//                           height: "100%",
//                         }}
//                       />
//                     </div>
//                     <h3>{card.cardTitle}</h3>
//                     <p
//                       style={{
//                         maxHeight: "15em",  // Around 4-5 lines
//                         overflowY: "auto", // Scroll only when needed
//                         textAlign: "center",
//                         padding: "5px",
//                         width: "100%",
//                         display: "-webkit-box",
//                         WebkitBoxOrient: "vertical",
//                         WebkitLineClamp: "5", // Limit to 5 lines
//                         wordBreak: "break-word",
//                       }}>{card.cardDesc}</p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Shape Images */}
//         <div className="shape1">
//           <Image src={shape1} alt="shape" width={202} height={202} />
//         </div>
//         <div className="shape2 rotateme">
//           <Image src={shape2} alt="shape" width={22} height={22} />
//         </div>
//         <div className="shape3">
//           <Image src={shape3} alt="shape" width={28} height={28} />
//         </div>
//         <div className="shape4">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape7">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape8 rotateme">
//           <Image src={shape2} alt="shape" width={22} height={22} />
//         </div>
//       </div>
//     </>
//   );
// };

// export default OurProduct;


// "use client";

// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";

// // Swiper
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";

// // Shapes
// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface OurProductProps {
//   setModalOpen: (value: boolean) => void;
// }

// const OurProduct: React.FC<OurProductProps> = ({ setModalOpen }) => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<any>(null);
//   const [activeIndex, setActiveIndex] = useState<number>(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const handleOpen = (card: any) => {
//     setSelectedCard(card);
//     setActiveIndex(0);
//     setOpen(true);
//     setModalOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setModalOpen(false);
//   };

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "auto";
//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [open]);

//   useEffect(() => {
//     const preventContext = (e: any) => e.preventDefault();
//     const preventKeys = (e: any) => {
//       if (
//         e.key === "PrintScreen" ||
//         (e.ctrlKey && e.key === "p") ||
//         (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i")
//       ) {
//         e.preventDefault();
//       }
//     };

//     if (open) {
//       document.addEventListener("contextmenu", preventContext);
//       document.addEventListener("keydown", preventKeys);
//     }

//     return () => {
//       document.removeEventListener("contextmenu", preventContext);
//       document.removeEventListener("keydown", preventKeys);
//     };
//   }, [open]);

//   return (
//     <>
//       <div className="ml-services-area ptb-80">
//         <div className="container">
//           <div className="section-title">
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, cardIdx) => (
//               <div
//                 key={cardIdx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (cardIdx + 1)}
//                 data-aos-duration="700"
//                 data-aos-once="true"
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{
//                     cursor: "pointer",
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                   }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   <div className="image" style={{ width: "155px", height: "180px" }}>
//                     <Image
//                       src={card.cardImage}
//                       alt="image"
//                       style={{ objectFit: "contain", width: "100%", height: "100%" }}
//                       width={155}
//                       height={180}
//                     />
//                   </div>
//                   <h3>{card.cardTitle}</h3>
//                   <p
//                     style={{
//                       maxHeight: "15em",
//                       overflowY: "auto",
//                       textAlign: "center",
//                       padding: "5px",
//                       width: "100%",
//                       display: "-webkit-box",
//                       WebkitBoxOrient: "vertical",
//                       WebkitLineClamp: "5",
//                       wordBreak: "break-word",
//                     }}
//                   >
//                     {card.cardDesc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             width: "90%",
//             maxWidth: 700,
//             bgcolor: "white",
//             borderRadius: 2,
//             boxShadow: 24,
//             p: 4,
//           }}
//         >
//           <IconButton
//             onClick={handleClose}
//             sx={{ position: "absolute", top: 10, right: 10, zIndex: 10 }}
//           >
//             <CloseIcon />
//           </IconButton>

//           {selectedCard && (
//             <>
//               <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//                 {selectedCard.cardTitle}
//               </h2>

//               {selectedCard.status === "coming-soon" && (
//                 <div className="coming-soon-container">
//                   <p className="coming-soon-text">
//                     This product is currently under development. Stay tuned!
//                   </p>
//                   <div className="coming-soon-button">COMING SOON</div>
//                 </div>
//               )}
//             </>
//           )}
//         </Box>
//       </Modal>

//       <style jsx>{`
//         @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap");

//         .coming-soon-container {
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           padding: 30px;
//           border: 3px solid #007bff;
//           border-radius: 16px;
//           box-shadow: 0 0 20px rgba(0, 123, 255, 0.2);
//           font-family: 'Poppins', sans-serif;
//         }

//         .coming-soon-text {
//           font-size: 20px;
//           font-weight: 600;
//           margin-bottom: 25px;
//           color: #444;
//           text-align: center;
//         }

//         @keyframes fadeColors {
//           0% { background-color: #eaf4ff; color: #004080; }
//           25% { background-color: #d8f3dc; color: #1b4332; }
//           50% { background-color: #fff3cd; color: #856404; }
//           75% { background-color: #fde2e4; color: #800f2f; }
//           100% { background-color: #eaf4ff; color: #004080; }
//         }

//         .coming-soon-button {
//           font-size: 24px;
//           font-weight: 700;
//           padding: 18px 36px;
//           border-radius: 10px;
//           border: none;
//           text-align: center;
//           animation: fadeColors 6s infinite ease-in-out;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;

// "use client";

// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface SubProject {
//   name: string;
//   carouselImages: string[];
//   videoUrl?: string;
//   externalUrl?: string;
// }

// interface ProductCard {
//   cardTitle: string;
//   cardDesc: string;
//   cardImage: any;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
//   subProjects?: SubProject[];
// }

// interface OurProductProps {
//   setModalOpen: (value: boolean) => void;
// }

// const OurProduct: React.FC<OurProductProps> = ({ setModalOpen }) => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
//   const [selectedSubProject, setSelectedSubProject] = useState<SubProject | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const handleOpen = (card: ProductCard) => {
//     setSelectedCard(card);
//     setSelectedSubProject(null);
//     setOpen(true);
//     setModalOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setSelectedSubProject(null);
//     setModalOpen(false);
//   };

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "auto";
//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [open]);

//   useEffect(() => {
//     const preventContext = (e: any) => e.preventDefault();
//     const preventKeys = (e: any) => {
//       if (
//         e.key === "PrintScreen" ||
//         (e.ctrlKey && e.key === "p") ||
//         (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i")
//       ) {
//         e.preventDefault();
//       }
//     };

//     if (open) {
//       document.addEventListener("contextmenu", preventContext);
//       document.addEventListener("keydown", preventKeys);
//     }

//     return () => {
//       document.removeEventListener("contextmenu", preventContext);
//       document.removeEventListener("keydown", preventKeys);
//     };
//   }, [open]);

//   const isComingSoon = (card: ProductCard) => {
//     return card.status === "coming-soon" || ["Off to Online", "Offline to Online", "R360"].includes(card.cardTitle);
//   };

//   const displayCard: Required<ProductCard> = {
//     cardTitle: selectedSubProject?.name || selectedCard?.cardTitle || "",
//     cardDesc: selectedCard?.cardDesc || "",
//     cardImage: selectedCard?.cardImage || null,
//     carouselImages: selectedSubProject?.carouselImages || selectedCard?.carouselImages || [],
//     videoUrl: selectedSubProject?.videoUrl || selectedCard?.videoUrl || "",
//     externalUrl: selectedSubProject?.externalUrl || selectedCard?.externalUrl || "",
//     status: selectedCard?.status || "",
//     subProjects: selectedCard?.subProjects || [],
//   };

//   return (
//     <>
//       <div className="ml-services-area ptb-80">
//         <div className="container">
//           <div className="section-title">
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card: ProductCard, cardIdx: number) => (
//               <div
//                 key={cardIdx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (cardIdx + 1)}
//                 data-aos-duration="700"
//                 data-aos-once="true"
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{ cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center" }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   <div className="image" style={{ width: "155px", height: "180px" }}>
//                     <Image
//                       src={card.cardImage}
//                       alt="image"
//                       style={{ objectFit: "contain", width: "100%", height: "100%" }}
//                       width={155}
//                       height={180}
//                     />
//                   </div>
//                   <h3>{card.cardTitle}</h3>
//                   <p style={{
//                     maxHeight: "15em",
//                     overflowY: "auto",
//                     textAlign: "center",
//                     padding: "5px",
//                     width: "100%",
//                     display: "-webkit-box",
//                     WebkitBoxOrient: "vertical",
//                     WebkitLineClamp: "5",
//                     wordBreak: "break-word"
//                   }}>
//                     {card.cardDesc}
//                   </p>

//                   {card.subProjects && (
//                     <div style={{ marginTop: "10px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
//                       {card.subProjects.map((sub) => (
//                         <button
//                           key={sub.name}
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             setSelectedCard(card);
//                             setSelectedSubProject(sub);
//                             setOpen(true);
//                             setModalOpen(true);
//                           }}
//                           className="btn btn-outline-primary"
//                         >
//                           {sub.name}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       <Modal open={open} onClose={handleClose}>
//         <Box sx={{
//           position: "absolute",
//           top: "50%",
//           left: "50%",
//           transform: "translate(-50%, -50%)",
//           width: "90%",
//           maxWidth: 1100,
//           maxHeight: "95vh",
//           bgcolor: "white",
//           borderRadius: 2,
//           boxShadow: 24,
//           p: 4,
//           overflowY: "auto",
//         }}>
//           <IconButton onClick={handleClose} sx={{ position: "absolute", top: 10, right: 10, zIndex: 10 }}>
//             <CloseIcon />
//           </IconButton>

//           <h2 style={{ textAlign: "center", marginBottom: "20px" }}>{displayCard.cardTitle}</h2>

//           {isComingSoon(displayCard) ? (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">This product is currently under development. Stay tuned!</p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           ) : (
//             <>
//               {displayCard.carouselImages.length > 0 && (
//                 <div style={{ position: "relative" }}>
//                   <Swiper
//                     modules={[Autoplay]}
//                     autoplay={{ delay: 3000, disableOnInteraction: false }}
//                     loop
//                     onSwiper={setSwiperInstance}
//                     onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//                     style={{ width: "100%", height: "450px", margin: "0 auto" }}
//                   >
//                     {displayCard.carouselImages.map((img: string, i: number) => (
//                       <SwiperSlide key={i}>
//                         <img
//                           src={img}
//                           alt={`Slide ${i + 1}`}
//                           style={{ width: "100%", height: "100%", objectFit: "contain" }}
//                           onContextMenu={(e) => e.preventDefault()}
//                         />
//                       </SwiperSlide>
//                     ))}
//                   </Swiper>

//                   <IconButton onClick={() => swiperInstance?.slidePrev()} sx={{
//                     position: "absolute", top: "50%", left: 0, transform: "translateY(-50%)", zIndex: 20, backgroundColor: "rgba(255,255,255,0.7)"
//                   }}><ArrowBackIosIcon /></IconButton>

//                   <IconButton onClick={() => swiperInstance?.slideNext()} sx={{
//                     position: "absolute", top: "50%", right: 0, transform: "translateY(-50%)", zIndex: 20, backgroundColor: "rgba(255,255,255,0.7)"
//                   }}><ArrowForwardIosIcon /></IconButton>

//                   <div style={{ display: "flex", justifyContent: "center", marginTop: "16px", marginBottom: "60px", gap: "10px" }}>
//                     {displayCard.carouselImages.map((_, i) => (
//                       <div key={i}
//                         onClick={() => swiperInstance?.slideToLoop(i)}
//                         style={{
//                           height: "4px", width: "40px",
//                           background: i === activeIndex ? "#007bff" : "#ccc",
//                           borderRadius: "3px", cursor: "pointer"
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {displayCard.videoUrl && (
//                 <>
//                   <h3 style={{ textAlign: "center", fontSize: "20px", marginBottom: "16px" }}>Demo Video</h3>
//                   <div style={{ width: "100%", height: "450px", margin: "30px auto", display: "flex", justifyContent: "center", alignItems: "center" }}>
//                     <video
//                       width="100%" height="100%" controls
//                       controlsList="nodownload noremoteplayback"
//                       disablePictureInPicture
//                       onContextMenu={(e) => e.preventDefault()}
//                       style={{ objectFit: "contain" }}
//                     >
//                       <source src={displayCard.videoUrl} type="video/mp4" />
//                       Your browser does not support the video tag.
//                     </video>
//                   </div>
//                 </>
//               )}

//               {displayCard.externalUrl && (
//                 <div style={{ textAlign: "center", marginTop: "20px" }}>
//                   <a href={displayCard.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
//                     {displayCard.cardTitle === "Native Bookings" ? "To Visit Website" : "For Demo Link"}
//                   </a>
//                 </div>
//               )}
//             </>
//           )}
//         </Box>
//       </Modal>

//       <style jsx>{`
//         .coming-soon-container {
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           padding: 30px;
//           border: 3px solid #007bff;
//           border-radius: 16px;
//           box-shadow: 0 0 20px rgba(0, 123, 255, 0.2);
//           font-family: 'Poppins', sans-serif;
//         }
//         .coming-soon-text {
//           font-size: 20px;
//           font-weight: 600;
//           margin-bottom: 25px;
//           color: #444;
//           text-align: center;
//         }
//         @keyframes fadeColors {
//           0% { background-color: #eaf4ff; color: #004080; }
//           25% { background-color: #d8f3dc; color: #1b4332; }
//           50% { background-color: #fff3cd; color: #856404; }
//           75% { background-color: #fde2e4; color: #800f2f; }
//           100% { background-color: #eaf4ff; color: #004080; }
//         }
//         .coming-soon-button {
//           font-size: 24px;
//           font-weight: 700;
//           padding: 18px 36px;
//           border-radius: 10px;
//           border: none;
//           text-align: center;
//           animation: fadeColors 6s infinite ease-in-out;
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;


// "use client";

// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface SubProject {
//   name: string;
//   carouselImages: string[];
//   videoUrl?: string;
//   externalUrl?: string;
// }

// interface ProductCard {
//   cardTitle: string;
//   cardDesc: string;
//   cardImage: any;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
//   subProjects?: SubProject[];
// }

// interface OurProductProps {
//   setModalOpen: (value: boolean) => void;
// }

// const OurProduct: React.FC<OurProductProps> = ({ setModalOpen }) => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
//   const [selectedSubProject, setSelectedSubProject] = useState<SubProject | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const handleOpen = (card: ProductCard) => {
//     setSelectedCard(card);
//     setSelectedSubProject(null);
//     setOpen(true);
//     setModalOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setSelectedSubProject(null);
//     setModalOpen(false);
//   };

//   const isComingSoon = (card: ProductCard) => card.status === "coming-soon";

//   const displayCard = selectedSubProject
//     ? {
//         ...selectedCard!,
//         cardTitle: selectedSubProject.name,
//         carouselImages: selectedSubProject.carouselImages,
//         videoUrl: selectedSubProject.videoUrl,
//         externalUrl: selectedSubProject.externalUrl,
//       }
//     : selectedCard;

//   return (
//     <>
//       {/* Product Cards Section */}
//       <div className="ml-services-area ptb-80">
//         <div className="container">
//           <div className="section-title">
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, idx) => (
//               <div
//                 key={idx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (idx + 1)}
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{ cursor: "pointer" }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   <div className="image" style={{ width: "155px", height: "180px", margin: "0 auto" }}>
//                     <Image src={card.cardImage} alt="card" width={155} height={180} style={{ objectFit: "contain" }} />
//                   </div>
//                   <h3 style={{ textAlign: "center" }}>{card.cardTitle}</h3>
//                   <p style={{ textAlign: "center" }}>{card.cardDesc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       {/* Modal Section */}
//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             width: "90%",
//             maxWidth: 1100,
//             maxHeight: "95vh",
//             bgcolor: "white",
//             borderRadius: 2,
//             boxShadow: 24,
//             p: 4,
//             overflowY: "auto",
//           }}
//         >
//           <IconButton onClick={handleClose} sx={{ position: "absolute", top: 10, right: 10 }}>
//             <CloseIcon />
//           </IconButton>

//           <h2 style={{ textAlign: "center", marginBottom: 20 }}>
//             {selectedSubProject?.name || selectedCard?.cardTitle}
//           </h2>

//           {selectedCard && isComingSoon(selectedCard) && (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">This product is currently under development. Stay tuned!</p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           )}

//           {selectedCard?.subProjects && !selectedSubProject && (
//             <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
//               {selectedCard.subProjects.map((sub) => (
//                 <button
//                   key={sub.name}
//                   className="btn btn-outline-primary"
//                   onClick={() => setSelectedSubProject(sub)}
//                 >
//                   {sub.name}
//                 </button>
//               ))}
//             </div>
//           )}

//           {!!displayCard?.carouselImages?.length && (
//             <>
//               <Swiper
//                 modules={[Autoplay, Navigation]}
//                 autoplay={{ delay: 3000 }}
//                 loop
//                 navigation
//                 onSwiper={setSwiperInstance}
//                 onSlideChange={(s) => setActiveIndex(s.realIndex)}
//                 style={{ width: "100%", height: 400, marginTop: 20 }}
//               >
//                 {displayCard.carouselImages.map((img, i) => (
//                   <SwiperSlide key={i}>
//                     <img src={img} alt={`slide-${i}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>

//               <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16 }}>
//                 {displayCard.carouselImages.map((_, i) => (
//                   <div
//                     key={i}
//                     onClick={() => swiperInstance?.slideToLoop(i)}
//                     style={{
//                       width: 40,
//                       height: 4,
//                       backgroundColor: i === activeIndex ? "#007bff" : "#ccc",
//                       borderRadius: 2,
//                       cursor: "pointer",
//                     }}
//                   />
//                 ))}
//               </div>
//             </>
//           )}

//           {displayCard?.videoUrl && (
//             <>
//               <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
//               <video width="100%" height="400" controls style={{ objectFit: "contain", display: "block", margin: "0 auto" }}>
//                 <source src={displayCard.videoUrl} type="video/mp4" />
//               </video>
//             </>
//           )}

//           {displayCard?.externalUrl && (
//             <div style={{ textAlign: "center", marginTop: 30 }}>
//               <a href={displayCard.externalUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
//                 Visit Website
//               </a>
//             </div>
//           )}
//         </Box>
//       </Modal>

//       {/* Styles */}
//       <style jsx>{`
//         .coming-soon-container {
//           text-align: center;
//           padding: 30px;
//           border: 2px solid #007bff;
//           border-radius: 12px;
//           animation: pulse 6s infinite ease-in-out;
//         }
//         .coming-soon-text {
//           font-size: 18px;
//           font-weight: 500;
//           margin-bottom: 20px;
//         }
//         .coming-soon-button {
//           font-size: 24px;
//           font-weight: bold;
//           padding: 14px 28px;
//           animation: fadeColors 6s infinite ease-in-out;
//           border-radius: 8px;
//         }
//         .swiper-button-next,
//         .swiper-button-prev {
//           color: #007bff;
//           width: 30px;
//           height: 30px;
//           font-size: 14px;
//           background: white;
//           border-radius: 50%;
//           box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
//         }
//         .swiper-button-next::after,
//         .swiper-button-prev::after {
//           font-size: 14px;
//         }
//         @keyframes fadeColors {
//           0% { background: #e3f2fd; color: #0d47a1; }
//           25% { background: #f1f8e9; color: #33691e; }
//           50% { background: #fff3e0; color: #e65100; }
//           75% { background: #fce4ec; color: #880e4f; }
//           100% { background: #e3f2fd; color: #0d47a1; }
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;



// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface SubProject {
//   name: string;
//   carouselImages: string[];
//   videoUrl?: string;
//   externalUrl?: string;
// }

// interface ProductCard {
//   cardTitle: string;
//   cardDesc: string;
//   cardImage: any;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
//   subProjects?: SubProject[];
// }

// interface OurProductProps {
//   setModalOpen: (value: boolean) => void;
// }

// const OurProduct: React.FC<OurProductProps> = ({ setModalOpen }) => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
//   const [selectedSubProject, setSelectedSubProject] = useState<SubProject | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const router = useRouter();

//   const handleOpen = (card: ProductCard) => {
//     setSelectedCard(card);
//     setSelectedSubProject(null);
//     setOpen(true);
//     setModalOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setSelectedSubProject(null);
//     setModalOpen(false);
//   };

//   const isComingSoon = (card: ProductCard) => card.status === "coming-soon";

//   const displayCard = selectedSubProject
//     ? {
//       ...selectedCard!,
//       cardTitle: selectedSubProject.name,
//       carouselImages: selectedSubProject.carouselImages,
//       videoUrl: selectedSubProject.videoUrl,
//       externalUrl: selectedSubProject.externalUrl,
//     }
//     : selectedCard;

//   const contactTitles = [
//     "Fair price - E Commerce",
//     "DMS - Document Management System",
//     "Property Management System",
//     "Auction Solution",
//     "Manufacturing Ecommerce",

//   ];

//   const noButtonTitles = ["Offline to Online (Off2On)", "R360"];
//   const subProjectContactBlock = ["Municipal Corporation", "Urban Development Authority"];

//   const shouldHideVisitButton = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     const subName = selectedSubProject?.name ?? "";

//     if (noButtonTitles.includes(title)) return true;
//     if (title === "Property Management System" && subProjectContactBlock.includes(subName)) {
//       return true;
//     }
//     return false;
//   };

//   const shouldNavigateToContact = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     return contactTitles.includes(title);
//   };

//   return (
//     <>
//       <div className="ml-services-area" style={{ paddingTop: "30px", paddingBottom: "80px" }}>
//         <div className="container">
//           <div className="section-title" style={{ marginBottom: "10px" }}>
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: "5px",
//               marginTop: "-10px",
//               marginBottom: "20px",
//               fontSize: "16px",
//               fontWeight: 500,
//               color: "#333",
//             }}
//           >
//             <Image
//               src="/images/services-image/Hand-pointer.gif"
//               alt="pointer"
//               width={40}
//               height={40}
//               style={{ objectFit: "contain" }}
//             />
//             <span>Click on the products for info</span>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, idx) => (
//               <div
//                 key={idx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (idx + 1)}
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{ cursor: "pointer" }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   <div
//                     className="image"
//                     style={{
//                       width: "100%",
//                       height: "180px",
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       padding: "10px",
//                     }}
//                   >
//                     <Image
//                       src={card.cardImage}
//                       alt="card"
//                       width={0}
//                       height={0}
//                       sizes="100vw"
//                       style={{
//                         maxHeight: card.cardTitle.includes("DMS - Document Management System") ? "250px" : "100%",
//                         height: card.cardTitle.includes("DMS - Document Management System") ? "250px" : "100%",
//                         maxWidth: "100%",
//                         width: "auto",
//                         objectFit: "contain",
//                       }}
//                     />
//                   </div>
//                   <h3 style={{ textAlign: "center" }}>{card.cardTitle}</h3>
//                   <p
//                     style={{
//                       textAlign: "center",
//                       maxHeight: "60px",
//                       overflowY: "auto",
//                       padding: "0 10px",
//                       fontSize: "14px",
//                       lineHeight: "1.4",
//                     }}
//                   >
//                     {card.cardDesc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             width: "90%",
//             maxWidth: 1100,
//             maxHeight: "95vh",
//             bgcolor: "white",
//             borderRadius: 2,
//             boxShadow: 24,
//             p: 4,
//             overflowY: "auto",
//           }}
//         >
//           <IconButton onClick={handleClose} sx={{ position: "absolute", top: 10, right: 10 }}>
//             <CloseIcon />
//           </IconButton>

//           <h2 style={{ textAlign: "center", marginBottom: 20 }}>
//             {selectedSubProject?.name || selectedCard?.cardTitle}
//           </h2>

//           {selectedCard && isComingSoon(selectedCard) && (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">This product is currently under development. Stay tuned!</p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           )}

//           {selectedCard?.subProjects && !selectedSubProject && (
//             <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
//               {selectedCard.subProjects.map((sub) => (
//                 <button
//                   key={sub.name}
//                   className="btn btn-outline-primary"
//                   onClick={() => setSelectedSubProject(sub)}
//                 >
//                   {sub.name}
//                 </button>
//               ))}
//             </div>
//           )}

//           {!!displayCard?.carouselImages?.length && (
//             <>
//               <Swiper
//                 modules={[Autoplay, Navigation]}
//                 autoplay={{ delay: 3000 }}
//                 loop
//                 navigation
//                 onSwiper={setSwiperInstance}
//                 onSlideChange={(s) => setActiveIndex(s.realIndex)}
//                 style={{ width: "100%", height: 400, marginTop: 20 }}
//               >
//                 {displayCard.carouselImages.map((img, i) => (
//                   <SwiperSlide key={i}>
//                     <img
//                       src={img}
//                       alt={`slide-${i}`}
//                       style={{ width: "100%", height: "100%", objectFit: "contain" }}
//                     />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>

//               <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16 }}>
//                 {displayCard.carouselImages.map((_, i) => (
//                   <div
//                     key={i}
//                     onClick={() => swiperInstance?.slideToLoop(i)}
//                     style={{
//                       width: 40,
//                       height: 4,
//                       backgroundColor: i === activeIndex ? "#007bff" : "#ccc",
//                       borderRadius: 2,
//                       cursor: "pointer",
//                     }}
//                   />
//                 ))}
//               </div>
//             </>
//           )}

//           {displayCard?.videoUrl && (
//             <>
//               <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
//               <video
//                 width="100%"
//                 height="400"
//                 controls
//                 style={{ objectFit: "contain", display: "block", margin: "0 auto" }}
//               >
//                 <source src={displayCard.videoUrl} type="video/mp4" />
//               </video>
//             </>
//           )}

//           {!shouldHideVisitButton() && (
//             <div style={{ textAlign: "center", marginTop: 30 }}>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => {
//                   if (shouldNavigateToContact()) {
//                     router.push("/contact");
//                   } else if (displayCard?.externalUrl) {
//                     window.open(displayCard.externalUrl, "_blank");
//                   }
//                 }}
//               >
//                 Visit Website
//               </button>
//             </div>
//           )}
//         </Box>
//       </Modal>

//       <style jsx>{`
//         .coming-soon-container {
//           text-align: center;
//           padding: 30px;
//           border: 2px solid #007bff;
//           border-radius: 12px;
//           animation: pulse 6s infinite ease-in-out;
//         }
//         .coming-soon-text {
//           font-size: 18px;
//           font-weight: 500;
//           margin-bottom: 20px;
//         }
//         .coming-soon-button {
//           font-size: 24px;
//           font-weight: bold;
//           padding: 14px 28px;
//           animation: fadeColors 6s infinite ease-in-out;
//           border-radius: 8px;
//         }
//         .swiper-button-next,
//         .swiper-button-prev {
//           color: #007bff;
//           width: 30px;
//           height: 30px;
//           font-size: 14px;
//           background: white;
//           border-radius: 50%;
//           box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
//         }
//         .swiper-button-next::after,
//         .swiper-button-prev::after {
//           font-size: 14px;
//         }
//         @keyframes fadeColors {
//           0% { background: #e3f2fd; color: #0d47a1; }
//           25% { background: #f1f8e9; color: #33691e; }
//           50% { background: #fff3e0; color: #e65100; }
//           75% { background: #fce4ec; color: #880e4f; }
//           100% { background: #e3f2fd; color: #0d47a1; }
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;





// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface SubProject {
//   name: string;
//   carouselImages: string[];
//   videoUrl?: string;
//   externalUrl?: string;
// }

// interface ProductCard {
//   cardTitle: string;
//   cardDesc: string;
//   cardImage: any;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
//   subProjects?: SubProject[];
// }

// const OurProduct: React.FC = () => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
//   const [selectedSubProject, setSelectedSubProject] = useState<SubProject | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const router = useRouter();

//   const handleOpen = (card: ProductCard) => {
//     setSelectedCard(card);
//     setSelectedSubProject(null);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setSelectedSubProject(null);
//   };

//   const isComingSoon = (card: ProductCard) => card.status === "coming-soon";

//   const displayCard = selectedSubProject
//     ? {
//         ...selectedCard!,
//         cardTitle: selectedSubProject.name,
//         carouselImages: selectedSubProject.carouselImages,
//         videoUrl: selectedSubProject.videoUrl,
//         externalUrl: selectedSubProject.externalUrl,
//       }
//     : selectedCard;

//   const contactTitles = [
//     "Fair price - E Commerce",
//     "DMS - Document Management System",
//     "Property Management System",
//     "Auction Solution",
//     "Manufacturing Ecommerce",
//   ];

//   const noButtonTitles = ["Offline to Online (Off2On)", "R360"];
//   const subProjectContactBlock = ["Municipal Corporation", "Urban Development Authority"];

//   const shouldHideVisitButton = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     const subName = selectedSubProject?.name ?? "";

//     if (noButtonTitles.includes(title)) return true;
//     if (title === "Property Management System" && subProjectContactBlock.includes(subName)) {
//       return true;
//     }
//     return false;
//   };

//   const shouldNavigateToContact = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     return contactTitles.includes(title);
//   };

//   return (
//     <>
//       <div className="ml-services-area" style={{ paddingTop: "30px", paddingBottom: "80px" }}>
//         <div className="container">
//           <div className="section-title" style={{ marginBottom: "10px" }}>
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: "5px",
//               marginTop: "-10px",
//               marginBottom: "20px",
//               fontSize: "16px",
//               fontWeight: 500,
//               color: "#333",
//             }}
//           >
//             <Image
//               src="/images/services-image/Hand-pointer.gif"
//               alt="pointer"
//               width={40}
//               height={40}
//               style={{ objectFit: "contain" }}
//             />
//             <span>Click on the products for info</span>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, idx) => (
//               <div
//                 key={idx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (idx + 1)}
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{ cursor: "pointer" }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   <div
//                     className="image"
//                     style={{
//                       width: "100%",
//                       height: "180px",
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       padding: "10px",
//                     }}
//                   >
//                     <Image
//                       src={card.cardImage}
//                       alt="card"
//                       width={0}
//                       height={0}
//                       sizes="100vw"
//                       style={{
//                         maxHeight: card.cardTitle.includes("DMS - Document Management System")
//                           ? "250px"
//                           : "100%",
//                         height: card.cardTitle.includes("DMS - Document Management System")
//                           ? "250px"
//                           : "100%",
//                         maxWidth: "100%",
//                         width: "auto",
//                         objectFit: "contain",
//                       }}
//                     />
//                   </div>
//                   <h3 style={{ textAlign: "center" }}>{card.cardTitle}</h3>
//                   <p
//                     style={{
//                       textAlign: "center",
//                       maxHeight: "60px",
//                       overflowY: "auto",
//                       padding: "0 10px",
//                       fontSize: "14px",
//                       lineHeight: "1.4",
//                     }}
//                   >
//                     {card.cardDesc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             width: "90%",
//             maxWidth: 1100,
//             maxHeight: "95vh",
//             bgcolor: "white",
//             borderRadius: 2,
//             boxShadow: 24,
//             p: 4,
//             overflowY: "auto",
//           }}
//         >
//           <IconButton onClick={handleClose} sx={{ position: "absolute", top: 10, right: 10 }}>
//             <CloseIcon />
//           </IconButton>

//           <h2 style={{ textAlign: "center", marginBottom: 20 }}>
//             {selectedSubProject?.name || selectedCard?.cardTitle}
//           </h2>

//           {selectedCard && isComingSoon(selectedCard) && (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">
//                 This product is currently under development. Stay tuned!
//               </p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           )}

//           {selectedCard?.subProjects && !selectedSubProject && (
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 gap: 20,
//                 flexWrap: "wrap",
//                 marginTop: 20,
//               }}
//             >
//               {selectedCard.subProjects.map((sub) => (
//                 <button
//                   key={sub.name}
//                   className="btn btn-outline-primary"
//                   onClick={() => setSelectedSubProject(sub)}
//                 >
//                   {sub.name}
//                 </button>
//               ))}
//             </div>
//           )}

//           {!!displayCard?.carouselImages?.length && (
//             <>
//               <Swiper
//                 modules={[Autoplay, Navigation]}
//                 autoplay={{ delay: 3000 }}
//                 loop
//                 navigation
//                 onSwiper={setSwiperInstance}
//                 onSlideChange={(s) => setActiveIndex(s.realIndex)}
//                 style={{ width: "100%", height: 400, marginTop: 20 }}
//               >
//                 {displayCard.carouselImages.map((img, i) => (
//                   <SwiperSlide key={i}>
//                     <img
//                       src={img}
//                       alt={`slide-${i}`}
//                       style={{ width: "100%", height: "100%", objectFit: "contain" }}
//                     />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>

//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   gap: 10,
//                   marginTop: 16,
//                 }}
//               >
//                 {displayCard.carouselImages.map((_, i) => (
//                   <div
//                     key={i}
//                     onClick={() => swiperInstance?.slideToLoop(i)}
//                     style={{
//                       width: 40,
//                       height: 4,
//                       backgroundColor: i === activeIndex ? "#007bff" : "#ccc",
//                       borderRadius: 2,
//                       cursor: "pointer",
//                     }}
//                   />
//                 ))}
//               </div>
//             </>
//           )}

//           {displayCard?.videoUrl && (
//             <>
//               <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
//               <video
//                 width="100%"
//                 height="400"
//                 controls
//                 style={{ objectFit: "contain", display: "block", margin: "0 auto" }}
//               >
//                 <source src={displayCard.videoUrl} type="video/mp4" />
//               </video>
//             </>
//           )}

//           {!shouldHideVisitButton() && (
//             <div style={{ textAlign: "center", marginTop: 30 }}>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => {
//                   if (shouldNavigateToContact()) {
//                     router.push("/contact");
//                   } else if (displayCard?.externalUrl) {
//                     window.open(displayCard.externalUrl, "_blank");
//                   }
//                 }}
//               >
//                 Visit Website
//               </button>
//             </div>
//           )}
//         </Box>
//       </Modal>

//       <style jsx>{`
//         .coming-soon-container {
//           text-align: center;
//           padding: 30px;
//           border: 2px solid #007bff;
//           border-radius: 12px;
//           animation: pulse 6s infinite ease-in-out;
//         }
//         .coming-soon-text {
//           font-size: 18px;
//           font-weight: 500;
//           margin-bottom: 20px;
//         }
//         .coming-soon-button {
//           font-size: 24px;
//           font-weight: bold;
//           padding: 14px 28px;
//           animation: fadeColors 6s infinite ease-in-out;
//           border-radius: 8px;
//         }
//         .swiper-button-next,
//         .swiper-button-prev {
//           color: #007bff;
//           width: 30px;
//           height: 30px;
//           font-size: 14px;
//           background: white;
//           border-radius: 50%;
//           box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
//         }
//         .swiper-button-next::after,
//         .swiper-button-prev::after {
//           font-size: 14px;
//         }
//         @keyframes fadeColors {
//           0% {
//             background: #e3f2fd;
//             color: #0d47a1;
//           }
//           25% {
//             background: #f1f8e9;
//             color: #33691e;
//           }
//           50% {
//             background: #fff3e0;
//             color: #e65100;
//           }
//           75% {
//             background: #fce4ec;
//             color: #880e4f;
//           }
//           100% {
//             background: #e3f2fd;
//             color: #0d47a1;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;




// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// interface SubProject {
//   name: string;
//   carouselImages: string[];
//   videoUrl?: string;
//   externalUrl?: string;
// }

// interface ProductCard {
//   cardTitle: string;
//   cardDesc: string;
//   cardImage: any;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
//   subProjects?: SubProject[];
// }

// const OurProduct: React.FC = () => {
//   const [open, setOpen] = useState(false);
//   const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
//   const [selectedSubProject, setSelectedSubProject] =
//     useState<SubProject | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const router = useRouter();

//   const handleOpen = (card: ProductCard) => {
//     setSelectedCard(card);
//     setSelectedSubProject(null);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedCard(null);
//     setSelectedSubProject(null);
//   };

//   const isComingSoon = (card: ProductCard) => card.status === "coming-soon";

//   const displayCard = selectedSubProject
//     ? {
//         ...selectedCard!,
//         cardTitle: selectedSubProject.name,
//         carouselImages: selectedSubProject.carouselImages,
//         videoUrl: selectedSubProject.videoUrl,
//         externalUrl: selectedSubProject.externalUrl,
//       }
//     : selectedCard;

//   const contactTitles = [
//     "Fair price - E Commerce",
//     "DMS - Document Management System",
//     "Property Management System",
//     "Auction Solution",
//     "Manufacturing Ecommerce",
//   ];

//   // products that should not have visit button + show "Coming Soon" badge
//   const noButtonTitles = [
//     "Offline to Online (Off2On)",
//     "R360",
//     "CertGen - Certificate Generator",
//     "Omni Channel Engagement",
//   ];

//   const subProjectContactBlock = [
//     "Municipal Corporation",
//     "Urban Development Authority",
//   ];

//   const shouldHideVisitButton = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     const subName = selectedSubProject?.name ?? "";

//     if (noButtonTitles.includes(title)) return true;
//     if (
//       title === "Property Management System" &&
//       subProjectContactBlock.includes(subName)
//     ) {
//       return true;
//     }
//     return false;
//   };

//   const shouldNavigateToContact = () => {
//     const title = selectedCard?.cardTitle ?? "";
//     return contactTitles.includes(title);
//   };

//   return (
//     <>
//       <div
//         className="ml-services-area"
//         style={{ paddingTop: "30px", paddingBottom: "80px" }}
//       >
//         <div className="container">
//           <div className="section-title" style={{ marginBottom: "10px" }}>
//             <span className="sub-title">{OurProductsSection.subtitle}</span>
//             <h2>{OurProductsSection.header}</h2>
//             <div className="bar"></div>
//             <p>{OurProductsSection.desc}</p>
//           </div>

//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: "5px",
//               marginTop: "-10px",
//               marginBottom: "20px",
//               fontSize: "16px",
//               fontWeight: 500,
//               color: "#333",
//             }}
//           >
//             <Image
//               src="/images/services-image/Hand-pointer.gif"
//               alt="pointer"
//               width={40}
//               height={40}
//               style={{ objectFit: "contain" }}
//             />
//             <span>Click on the products for info</span>
//           </div>

//           <div className="row justify-content-center">
//             {OurProductsSection.cards.map((card, idx) => (
//               <div
//                 key={idx}
//                 className="col-lg-4 col-sm-6"
//                 data-aos="fade-up"
//                 data-aos-delay={100 * (idx + 1)}
//               >
//                 <div
//                   className="single-ml-services-box"
//                   style={{
//                     cursor: "pointer",
//                     position: "relative", // allow badge placement
//                   }}
//                   onClick={() => handleOpen(card)}
//                 >
//                   {/* Coming Soon Badge */}
//                   {noButtonTitles.includes(card.cardTitle) && (
//                     <div className="coming-soon-badge">Coming Soon</div>
//                   )}

//                   <div
//                     className="image"
//                     style={{
//                       width: "100%",
//                       height: "180px",
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       padding: "10px",
//                     }}
//                   >
//                     <Image
//                       src={card.cardImage}
//                       alt="card"
//                       width={0}
//                       height={0}
//                       sizes="100vw"
//                       style={{
//                         maxHeight: card.cardTitle.includes(
//                           "DMS - Document Management System"
//                         )
//                           ? "250px"
//                           : "100%",
//                         height: card.cardTitle.includes(
//                           "DMS - Document Management System"
//                         )
//                           ? "250px"
//                           : "100%",
//                         maxWidth: "100%",
//                         width: "auto",
//                         objectFit: "contain",
//                       }}
//                     />
//                   </div>
//                   <h3 style={{ textAlign: "center" }}>{card.cardTitle}</h3>
//                   <p
//                     style={{
//                       textAlign: "center",
//                       maxHeight: "60px",
//                       overflowY: "auto",
//                       padding: "0 10px",
//                       fontSize: "14px",
//                       lineHeight: "1.4",
//                     }}
//                   >
//                     {card.cardDesc}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {[shape1, shape2, shape3, shape4].map((shape, i) => (
//           <div key={i} className={`shape${i + 1}`}>
//             <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       <Modal open={open} onClose={handleClose}>
//         <Box
//           sx={{
//             position: "absolute",
//             top: "100px", // leave space from navbar
//             left: "50%",
//             transform: "translateX(-50%)",
//             width: "95%",
//             maxWidth: 1000,
//             maxHeight: "80vh",
//             bgcolor: "white",
//             borderRadius: 2,
//             boxShadow: 24,
//             p: { xs: 2, sm: 3 },
//             overflowY: "auto",
//           }}
//         >
//           <IconButton
//             onClick={handleClose}
//             sx={{ position: "absolute", top: 10, right: 10 }}
//           >
//             <CloseIcon />
//           </IconButton>

//           <h2 style={{ textAlign: "center", marginBottom: 20 }}>
//             {selectedSubProject?.name || selectedCard?.cardTitle}
//           </h2>

//           {selectedCard && isComingSoon(selectedCard) && (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">
//                 This product is currently under development. Stay tuned!
//               </p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           )}

//           {selectedCard?.subProjects && !selectedSubProject && (
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 gap: 20,
//                 flexWrap: "wrap",
//                 marginTop: 20,
//               }}
//             >
//               {selectedCard.subProjects.map((sub) => (
//                 <button
//                   key={sub.name}
//                   className="btn btn-outline-primary"
//                   onClick={() => setSelectedSubProject(sub)}
//                 >
//                   {sub.name}
//                 </button>
//               ))}
//             </div>
//           )}

//           {!!displayCard?.carouselImages?.length && (
//             <>
//               <Swiper
//                 modules={[Autoplay, Navigation]}
//                 autoplay={{ delay: 3000 }}
//                 loop
//                 navigation
//                 onSwiper={setSwiperInstance}
//                 onSlideChange={(s) => setActiveIndex(s.realIndex)}
//                 style={{ width: "100%", height: "45vh", marginTop: 20 }}
//               >
//                 {displayCard.carouselImages.map((img, i) => (
//                   <SwiperSlide key={i}>
//                     <img
//                       src={img}
//                       alt={`slide-${i}`}
//                       style={{
//                         width: "100%",
//                         height: "100%",
//                         objectFit: "contain",
//                       }}
//                     />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>

//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   gap: 10,
//                   marginTop: 16,
//                 }}
//               >
//                 {displayCard.carouselImages.map((_, i) => (
//                   <div
//                     key={i}
//                     onClick={() => swiperInstance?.slideToLoop(i)}
//                     style={{
//                       width: 30,
//                       height: 4,
//                       backgroundColor: i === activeIndex ? "#007bff" : "#ccc",
//                       borderRadius: 2,
//                       cursor: "pointer",
//                     }}
//                   />
//                 ))}
//               </div>
//             </>
//           )}

//           {displayCard?.videoUrl && (
//             <>
//               <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
//               <div
//                 style={{
//                   position: "relative",
//                   paddingBottom: "56.25%",
//                   height: 0,
//                   overflow: "hidden",
//                   borderRadius: "8px",
//                   marginTop: "10px",
//                 }}
//               >
//                 <iframe
//                   src={displayCard.videoUrl}
//                   frameBorder="0"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   style={{
//                     position: "absolute",
//                     top: 0,
//                     left: 0,
//                     width: "100%",
//                     height: "100%",
//                   }}
//                 ></iframe>
//               </div>
//             </>
//           )}

//           {!shouldHideVisitButton() && (
//             <div style={{ textAlign: "center", marginTop: 30 }}>
//               <button
//                 className="btn btn-primary"
//                 onClick={() => {
//                   if (shouldNavigateToContact()) {
//                     router.push("/contact");
//                   } else if (displayCard?.externalUrl) {
//                     window.open(displayCard.externalUrl, "_blank");
//                   }
//                 }}
//               >
//                 Visit Website
//               </button>
//             </div>
//           )}
//         </Box>
//       </Modal>

//       <style jsx>{`
//         .coming-soon-badge {
//           position: absolute;
//           top: 8px;
//           right: 8px;
//           background: #ff4081;
//           color: white;
//           font-size: 12px;
//           font-weight: bold;
//           padding: 4px 10px;
//           border-radius: 20px;
//           animation: pulseBadge 2s infinite;
//         }

//         @keyframes pulseBadge {
//           0% {
//             transform: scale(1);
//             opacity: 1;
//           }
//           50% {
//             transform: scale(1.1);
//             opacity: 0.8;
//           }
//           100% {
//             transform: scale(1);
//             opacity: 1;
//           }
//         }

//         .coming-soon-container {
//           text-align: center;
//           padding: 20px;
//           border: 2px solid #007bff;
//           border-radius: 12px;
//           animation: pulse 6s infinite ease-in-out;
//         }
//         .coming-soon-text {
//           font-size: 16px;
//           font-weight: 500;
//           margin-bottom: 15px;
//         }
//         .coming-soon-button {
//           font-size: 20px;
//           font-weight: bold;
//           padding: 12px 24px;
//           animation: fadeColors 6s infinite ease-in-out;
//           border-radius: 8px;
//         }
//         .swiper-button-next,
//         .swiper-button-prev {
//           color: #007bff;
//           width: 28px;
//           height: 28px;
//           background: white;
//           border-radius: 50%;
//           box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
//         }
//         .swiper-button-next::after,
//         .swiper-button-prev::after {
//           font-size: 12px;
//         }
//         @keyframes fadeColors {
//           0% {
//             background: #e3f2fd;
//             color: #0d47a1;
//           }
//           25% {
//             background: #f1f8e9;
//             color: #33691e;
//           }
//           50% {
//             background: #fff3e0;
//             color: #e65100;
//           }
//           75% {
//             background: #fce4ec;
//             color: #880e4f;
//           }
//           100% {
//             background: #e3f2fd;
//             color: #0d47a1;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default OurProduct;




"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { OurProductsSection } from "@/data/Sections/Products/ProductsFirstSection";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";
import shape3 from "/public/images/shape3.svg";
import shape4 from "/public/images/shape4.svg";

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

const OurProduct: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<ProductCard | null>(null);
  const [selectedSubProject, setSelectedSubProject] =
    useState<SubProject | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

  const router = useRouter();

  const handleOpen = (card: ProductCard) => {
    setSelectedCard(card);
    setSelectedSubProject(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCard(null);
    setSelectedSubProject(null);
  };

  const isComingSoon = (card: ProductCard) => card.status === "coming-soon";

  const displayCard = selectedSubProject
    ? {
        ...selectedCard!,
        cardTitle: selectedSubProject.name,
        carouselImages: selectedSubProject.carouselImages,
        videoUrl: selectedSubProject.videoUrl,
        externalUrl: selectedSubProject.externalUrl,
      }
    : selectedCard;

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

  return (
    <>
      <div
        className="ml-services-area"
        style={{ paddingTop: "30px", paddingBottom: "80px" }}
      >
        <div className="container position-relative">
          {/* Section Title */}
          <div className="section-title" style={{ marginBottom: "10px" }}>
            <span className="sub-title">{OurProductsSection.subtitle}</span>
            <h2>{OurProductsSection.header}</h2>
            <div className="bar"></div>
            <p>{OurProductsSection.desc}</p>
          </div>

          {/* Blog Icon floating */}
          <div
            className="blog-icon-standalone"
            onClick={() =>
              window.open("https://blog.hithlakshsolutions.com", "_blank")
            }
          >
            <Image
              src="/images/BlogIcon.svg"
              alt="Blog"
              width={120}
              height={120}
              className="blog-icon-img"
            />
          </div>

          {/* Instruction */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              marginTop: "-20px",
              marginBottom: "20px",
              fontSize: "16px",
              fontWeight: 500,
              color: "#333",
            }}
          >
            <Image
              src="/images/services-image/Hand-pointer.gif"
              alt="pointer"
              width={40}
              height={40}
              style={{ objectFit: "contain" }}
            />
            <span>Click on the products for info</span>
          </div>

          {/* Product Cards */}
          <div className="row justify-content-center">
            {OurProductsSection.cards.map((card, idx) => (
              <div
                key={idx}
                className="col-lg-4 col-sm-6"
                data-aos="fade-up"
                data-aos-delay={100 * (idx + 1)}
              >
                <div
                  className="single-ml-services-box"
                  style={{
                    cursor: "pointer",
                    position: "relative",
                  }}
                  onClick={() => handleOpen(card)}
                >
                  {noButtonTitles.includes(card.cardTitle) && (
                    <div className="coming-soon-badge"></div>
                  )}

                  <div
                    className="image"
                    style={{
                      width: "100%",
                      height: "180px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: "10px",
                    }}
                  >
                    <Image
                      src={card.cardImage}
                      alt="card"
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{
                        maxHeight: card.cardTitle.includes(
                          "DMS - Document Management System"
                        )
                          ? "250px"
                          : "100%",
                        height: card.cardTitle.includes(
                          "DMS - Document Management System"
                        )
                          ? "250px"
                          : "100%",
                        maxWidth: "100%",
                        width: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <h3 style={{ textAlign: "center" }}>{card.cardTitle}</h3>
                  <p
                    style={{
                      textAlign: "center",
                      maxHeight: "60px",
                      overflowY: "auto",
                      padding: "0 10px",
                      fontSize: "14px",
                      lineHeight: "1.4",
                    }}
                  >
                    {card.cardDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {[shape1, shape2, shape3, shape4].map((shape, i) => (
          <div key={i} className={`shape${i + 1}`}>
            <Image src={shape} alt={`shape${i + 1}`} width={28} height={28} />
          </div>
        ))}
      </div>

      {/* MODAL */}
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
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: 10, right: 10 }}
          >
            <CloseIcon />
          </IconButton>

          <h2 style={{ textAlign: "center", marginBottom: 20 }}>
            {displayCard?.cardTitle}
          </h2>

          {/* Coming Soon */}
          {selectedCard && isComingSoon(selectedCard) && (
            <div className="coming-soon-container">
              <p className="coming-soon-text">
                This product is currently under development. Stay tuned!
              </p>
              <div className="coming-soon-button">COMING SOON</div>
            </div>
          )}

          {/* SubProjects */}
          {selectedCard?.subProjects && !selectedSubProject && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 20,
                flexWrap: "wrap",
                marginTop: 20,
              }}
            >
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

          {/* Carousel */}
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
                    <img
                      src={img}
                      alt={`slide-${i}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 10,
                  marginTop: 16,
                }}
              >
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

          {/* Demo Video */}
          {displayCard?.videoUrl && (
            <>
              <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                  overflow: "hidden",
                  borderRadius: "8px",
                  marginTop: "10px",
                }}
              >
                <iframe
                  src={displayCard.videoUrl}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                ></iframe>
              </div>
            </>
          )}

          {/* Visit Website */}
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

      <style jsx>{`
        .blog-icon-standalone {
          position: absolute;
          top: 0;
          right: 20px;
          cursor: pointer;
          animation: floatUpDown 2s ease-in-out infinite;
        }

        .blog-icon-img {
          transition: all 0.3s ease;
        }

        @media (max-width: 1024px) {
          .blog-icon-img {
            width: 90px !important;
            height: 90px !important;
          }
        }

        @media (max-width: 768px) {
          .blog-icon-standalone {
            right: 10px;
            top: 5px;
          }
          .blog-icon-img {
            width: 70px !important;
            height: 70px !important;
          }
        }

        @keyframes floatUpDown {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        // .coming-soon-badge {
        //   position: absolute;
        //   top: 8px;
        //   right: 8px;
        //   background: #ff4081;
        //   color: white;
        //   font-size: 12px;
        //   font-weight: bold;
        //   padding: 4px 10px;
        //   border-radius: 20px;
        //   animation: pulseBadge 2s infinite;
        // }

        @keyframes pulseBadge {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .coming-soon-container {
          text-align: center;
          padding: 20px;
          border: 2px solid #007bff;
          border-radius: 12px;
          animation: pulse 6s infinite ease-in-out;
        }
        .coming-soon-text {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 15px;
        }
        .coming-soon-button {
          font-size: 20px;
          font-weight: bold;
          padding: 12px 24px;
          animation: fadeColors 6s infinite ease-in-out;
          border-radius: 8px;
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

export default OurProduct;
