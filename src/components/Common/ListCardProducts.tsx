// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import IconButton from "@mui/material/IconButton";
// import CloseIcon from "@mui/icons-material/Close";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import SwiperCore from "swiper";
// import "swiper/css";
// import "swiper/css/navigation";

// // Shape Images
// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";
// import shape5 from "/public/images/shape5.png";

// interface Work {
//   imgLink: string;
//   title: string;
//   href: string;
//   content: string;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
// }

// interface ListofSolutionsProps {
//   works: Work[];
// }

// const ListCardProducts: React.FC<ListofSolutionsProps> = ({ works }) => {
//   const router = useRouter();
//   const [open, setOpen] = useState(false);
//   const [selectedWork, setSelectedWork] = useState<Work | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

//   const handleOpen = (work: Work) => {
//     setSelectedWork(work);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedWork(null);
//   };

//   const isComingSoon = (work: Work) => work.status === "coming-soon";

//   const handleActionClick = () => {
//     if (selectedWork?.externalUrl) {
//       window.open(selectedWork.externalUrl, "_blank");
//     } else {
//       router.push("/contact");
//     }
//   };

//   return (
//     <>
//       <div className="solutions-area ptb-80">
//         <div className="container">
//           <div className="works-area pb-50">
//             <div className="container">
//               <div className="row justify-content-center">
//                 {works?.map((work) => (
//                   <div className="col-lg-4 col-md-6" key={work.title}>
//                     <div
//                       className="single-works"
//                       style={{ cursor: 'pointer' }}
//                       onClick={() => handleOpen(work)}
//                     >
//                       <div
//                         className="image-container"
//                         style={{
//                           display: "flex",
//                           justifyContent: "center",
//                           alignItems: "center",
//                           height: "300px",
//                           width: "100%",
//                         }}
//                       >
//                         <Image
//                           src={work.imgLink}
//                           alt="image"
//                           width={500}
//                           height={300}
//                           style={{
//                             objectFit: "contain",
//                             width: "70%",
//                             height: "80%",
//                             alignItems: "center",
//                           }}
//                         />
//                       </div>

//                       <div className="works-content">
//                         <h3>
//                           <p className="works-para-title">{work.title}</p>
//                         </h3>
                       
//                           <p className="works-para-desc">{work.content}</p>
                      
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Shape Images */}
//             <div className="shape8 rotateme">
//               <Image src={shape2} alt="shape" width={22} height={22} />
//             </div>
//             <div className="shape2 rotateme">
//               <Image src={shape2} alt="shape" width={22} height={22} />
//             </div>
//             <div className="shape7">
//               <Image src={shape4} alt="shape" width={21} height={20} />
//             </div>
//             <div className="shape4">
//               <Image src={shape4} alt="shape" width={21} height={20} />
//             </div>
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
//         <div className="shape5">
//           <Image src={shape5} alt="shape" width={182} height={146} />
//         </div>
//         <div className="shape6 rotateme">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape7">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape8 rotateme">
//           <Image src={shape2} alt="shape" width={22} height={22} />
//         </div>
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
//             {selectedWork?.title}
//           </h2>

//           {selectedWork && isComingSoon(selectedWork) && (
//             <div className="coming-soon-container">
//               <p className="coming-soon-text">This product is currently under development. Stay tuned!</p>
//               <div className="coming-soon-button">COMING SOON</div>
//             </div>
//           )}

//           {!!selectedWork?.carouselImages?.length && (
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
//                 {selectedWork.carouselImages.map((img, i) => (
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
//                 {selectedWork.carouselImages.map((_, i) => (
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

//           {selectedWork?.videoUrl && (
//             <>
//               <h3 style={{ textAlign: "center", marginTop: 30 }}>Demo Video</h3>
//               <video
//                 width="100%"
//                 height="400"
//                 controls
//                 style={{ objectFit: "contain", display: "block", margin: "0 auto" }}
//               >
//                 <source src={selectedWork.videoUrl} type="video/mp4" />
//               </video>
//             </>
//           )}

//           {selectedWork && !isComingSoon(selectedWork) && (
//             <div style={{ textAlign: "center", marginTop: 30 }}>
//               <button
//                 className="btn btn-primary"
//                 onClick={handleActionClick}
//               >
//                 {selectedWork.externalUrl ? "Visit Website" : "Visit Website"}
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
//           .works-para-desc{
//     overflow-y: auto;
//     max-height: 80px; /* Adjust this value as needed */
//    flex-grow: 1;
//   }
//       `}</style>
//     </>
//   );
// };

// export default ListCardProducts;


// "use client";

// import React from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";

// // Shape Images
// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";
// import shape5 from "/public/images/shape5.png";

// interface Work {
//   imgLink: string;
//   title: string;
//   content: string;
//   carouselImages?: string[];
//   videoUrl?: string;
//   externalUrl?: string;
//   status?: string;
// }

// interface ListofSolutionsProps {
//   works: Work[];
// }

// const ListCardProducts: React.FC<ListofSolutionsProps> = ({ works }) => {
//   const router = useRouter();

//   const handleCardClick = (work: Work) => {
//     // Convert title to URL-friendly slug
//     const slug = work.title
//       .toLowerCase()
//     .replace(/[^a-z0-9]+/g, ''); 
  
//   router.push(`/products/${slug}`);
//   };

//   const isComingSoon = (work: Work) => work.status === "coming-soon";

//   return (
//     <>
//       <div className="solutions-area ptb-80">
//         <div className="container">
//           <div className="works-area pb-50">
//             <div className="container">
//               <div className="row justify-content-center">
//                 {works?.map((work) => (
//                   <div className="col-lg-4 col-md-6" key={work.title}>
//                     <div
//                       className="single-works"
//                       style={{ cursor: 'pointer' }}
//                       onClick={() => !isComingSoon(work) && handleCardClick(work)}
//                     >
//                       <div
//                         className="image-container"
//                         style={{
//                           display: "flex",
//                           justifyContent: "center",
//                           alignItems: "center",
//                           height: "300px",
//                           width: "100%",
//                           position: 'relative'
//                         }}
//                       >
//                         <Image
//                           src={work.imgLink}
//                           alt={work.title}
//                           fill
//                           style={{
//                             objectFit: "contain",
//                             padding: '50px'
//                           }}
//                         />
//                         {isComingSoon(work) && (
//                           <div style={{
//                             position: 'absolute',
//                             top: 10,
//                             right: 10,
//                             backgroundColor: '#ffc107',
//                             color: '#000',
//                             padding: '4px 8px',
//                             borderRadius: '4px',
//                             fontSize: '12px',
//                             fontWeight: 'bold',
//                             zIndex: 2
//                           }}>
//                             COMING SOON
//                           </div>
//                         )}
//                       </div>

//                       <div className="works-content">
//                         <h3>
//                           <p className="works-para-title">{work.title}</p>
//                         </h3>
//                         <p className="works-para-desc">{work.content}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Shape Images */}
//             <div className="shape8 rotateme">
//               <Image src={shape2} alt="shape" width={22} height={22} />
//             </div>
//             <div className="shape2 rotateme">
//               <Image src={shape2} alt="shape" width={22} height={22} />
//             </div>
//             <div className="shape7">
//               <Image src={shape4} alt="shape" width={21} height={20} />
//             </div>
//             <div className="shape4">
//               <Image src={shape4} alt="shape" width={21} height={20} />
//             </div>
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
//         <div className="shape5">
//           <Image src={shape5} alt="shape" width={182} height={146} />
//         </div>
//         <div className="shape6 rotateme">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape7">
//           <Image src={shape4} alt="shape" width={21} height={20} />
//         </div>
//         <div className="shape8 rotateme">
//           <Image src={shape2} alt="shape" width={22} height={22} />
//         </div>
//       </div>

//       <style jsx>{`
       
        
        
//        .image-container {
//                 position: relative;
//                 width: 100%;
//                 height: 350px; /* Fixed height for all images */
//                 overflow: hidden;
//               }

//               .single-works img {
//                 object-fit: cover;
//                 width: 100%;
//                 height: 100%;
//               }
//                 .works-para-desc{
//     overflow-y: auto;
//     max-height: 80px; /* Adjust this value as needed */
//    flex-grow: 1;
//         .works-content {
//           padding: 20px;
//           background: white;
//           border-radius: 0 0 8px 8px;
//           flex-grow: 1;
//           border: 1px solid #eee;
//           border-top: none;
//         }
//         .works-para-title {
//           font-size: 1.25rem;
//           margin-bottom: 0.5rem;
//           color: #2f3676;
//         }
//       `}</style>
//     </>
//   );
// };

// export default ListCardProducts;


"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Modal,
  Box,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css";
import "swiper/css/navigation";

// Shape Images
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";
import shape3 from "/public/images/shape3.svg";
import shape4 from "/public/images/shape4.svg";
import shape5 from "/public/images/shape5.png";

// 👇 New type for subProjects
interface SubProject {
  title: string;
  content?: string;
  carouselImages?: string[];
  videoUrl?: string;
  externalUrl?: string;
}

interface Work {
  imgLink: string;
  title: string;
  content: string;
  carouselImages?: string[];
  videoUrl?: string;
  externalUrl?: string;
  status?: string;
  subProjects?: SubProject[];
}

interface ListofSolutionsProps {
  works: Work[];
}

const ListCardProducts: React.FC<ListofSolutionsProps> = ({ works }) => {
  const [open, setOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);

  const handleCardClick = (work: Work) => {
    setSelectedWork(work);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedWork(null);
    setActiveIndex(0);
    setSwiperInstance(null);
  };

  const isComingSoon = (work: Work) => work.status === "coming-soon";

  return (
    <>
      <div className="solutions-area ptb-80">
        <div className="container">
          <div className="works-area pb-50">
            <div className="container">
              <div className="row justify-content-center">
                {works?.map((work) => (
                  <div className="col-lg-4 col-md-6" key={work.title}>
                    <div
                      className="single-works"
                      style={{
                        cursor: "pointer",
                        position: "relative",
                      }}
                      onClick={() => handleCardClick(work)}
                    >
                      {/* Coming Soon Badge */}
                      {isComingSoon(work) && (
                        <div className="coming-soon-badge"></div>
                      )}

                      <div
                        className="image-container"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: "300px",
                          width: "100%",
                          position: "relative",
                        }}
                      >
                        <Image
                          src={work.imgLink}
                          alt={work.title}
                          fill
                          style={{
                            objectFit: "contain",
                            padding: "50px",
                          }}
                        />
                      </div>

                      <div className="works-content">
                        <h3>
                          <p className="works-para-title">{work.title}</p>
                        </h3>
                        <p className="works-para-desc">{work.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shape Images */}
            <div className="shape8 rotateme">
              <Image src={shape2} alt="shape" width={22} height={22} />
            </div>
            <div className="shape2 rotateme">
              <Image src={shape2} alt="shape" width={22} height={22} />
            </div>
            <div className="shape7">
              <Image src={shape4} alt="shape" width={21} height={20} />
            </div>
            <div className="shape4">
              <Image src={shape4} alt="shape" width={21} height={20} />
            </div>
          </div>
        </div>

        {/* Shape Images */}
        <div className="shape1">
          <Image src={shape1} alt="shape" width={202} height={202} />
        </div>
        <div className="shape2 rotateme">
          <Image src={shape2} alt="shape" width={22} height={22} />
        </div>
        <div className="shape3">
          <Image src={shape3} alt="shape" width={28} height={28} />
        </div>
        <div className="shape4">
          <Image src={shape4} alt="shape" width={21} height={20} />
        </div>
        <div className="shape5">
          <Image src={shape5} alt="shape" width={182} height={146} />
        </div>
        <div className="shape6 rotateme">
          <Image src={shape4} alt="shape" width={21} height={20} />
        </div>
        <div className="shape7">
          <Image src={shape4} alt="shape" width={21} height={20} />
        </div>
        <div className="shape8 rotateme">
          <Image src={shape2} alt="shape" width={22} height={22} />
        </div>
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
            {selectedWork?.title}
          </h2>

          {/* Coming Soon Modal */}
          {selectedWork && isComingSoon(selectedWork) ? (
            <div className="coming-soon-container">
              <p className="coming-soon-text">
                This product is currently under development. Stay tuned!
              </p>
              <div className="coming-soon-button">COMING SOON</div>
            </div>
          ) : (
            <>
              <p style={{ textAlign: "center", marginBottom: 20 }}>
                {selectedWork?.content}
              </p>

              {/* Sub-projects */}
              {selectedWork?.subProjects?.length ? (
                <div>
                  {selectedWork.subProjects.map((sub, idx) => (
                    <Accordion key={idx}>
                      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <strong>{sub.title}</strong>
                      </AccordionSummary>
                      <AccordionDetails>
                        {sub.content && <p>{sub.content}</p>}

                        {/* Carousel */}
                        {!!sub.carouselImages?.length && (
                          <Swiper
                            modules={[Autoplay, Navigation]}
                            autoplay={{ delay: 3000 }}
                            loop
                            navigation
                            onSwiper={setSwiperInstance}
                            onSlideChange={(s) => setActiveIndex(s.realIndex)}
                            style={{
                              width: "100%",
                              height: "40vh",
                              marginTop: 20,
                            }}
                          >
                            {sub.carouselImages.map((img, i) => (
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
                        )}

                        {/* ✅ DEMO VIDEO TITLE */}
                        {sub.videoUrl && (
                          <h4 style={{ textAlign: "center", margin: "20px 0" }}>
                            DEMO VIDEO
                          </h4>
                        )}

                        {/* Video */}
                        {sub.videoUrl && (
                          <div style={{ marginTop: 10 }}>
                            <iframe
                              src={sub.videoUrl}
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              style={{
                                width: "100%",
                                height: "500px", // increased height
                                borderRadius: "8px",
                              }}
                            ></iframe>
                          </div>
                        )}

                        {/* External link */}
                        {sub.externalUrl && (
                          <div style={{ textAlign: "center", marginTop: 20 }}>
                            <a
                              href={sub.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary"
                            >
                              Visit Website
                            </a>
                          </div>
                        )}
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </div>
              ) : (
                <>
                  {/* Default Single Project UI */}
                  {!!selectedWork?.carouselImages?.length && (
                    <Swiper
                      modules={[Autoplay, Navigation]}
                      autoplay={{ delay: 3000 }}
                      loop
                      navigation
                      onSwiper={setSwiperInstance}
                      onSlideChange={(s) => setActiveIndex(s.realIndex)}
                      style={{ width: "100%", height: "45vh", marginTop: 20 }}
                    >
                      {selectedWork.carouselImages.map((img, i) => (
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
                  )}

                  {/* ✅ DEMO VIDEO TITLE */}
                  {selectedWork?.videoUrl && (
                    <h4 style={{ textAlign: "center", margin: "20px 0" }}>
                      DEMO VIDEO
                    </h4>
                  )}

                  {selectedWork?.videoUrl && (
                    <div style={{ marginTop: 10 }}>
                      <iframe
                        src={selectedWork.videoUrl}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{
                          width: "100%",
                          height: "500px", // increased height
                          borderRadius: "8px",
                        }}
                      ></iframe>
                    </div>
                  )}

                  {selectedWork?.externalUrl && (
                    <div style={{ textAlign: "center", marginTop: 30 }}>
                      <a
                        href={selectedWork.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        Visit Website
                      </a>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </Box>
      </Modal>

      <style jsx>{`
        .image-container {
          position: relative;
          width: 100%;
          height: 350px;
          overflow: hidden;
        }
        .single-works img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }
        .works-para-desc {
          overflow-y: auto;
          max-height: 80px;
          flex-grow: 1;
        }
        .works-content {
          padding: 20px;
          background: white;
          border-radius: 0 0 8px 8px;
          flex-grow: 1;
          border: 1px solid #eee;
          border-top: none;
        }
        .works-para-title {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: #2f3676;
        }

        // /* Coming Soon Styles */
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

export default ListCardProducts;
