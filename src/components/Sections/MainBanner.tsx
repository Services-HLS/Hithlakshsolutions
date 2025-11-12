// "use client";

// import React, { useRef, useState } from "react";
// import Slider from "react-slick";
// import Link from "next/link";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import Image from "next/image";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";

// const MainBanner: React.FC = () => {
//   const sliderRef = useRef<Slider>(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const handleIndicatorClick = (index: number) => {
//     if (sliderRef.current) {
//       sliderRef.current.slickGoTo(index); // Navigate to the clicked slide
//       setActiveIndex(index);
//     }
//   };

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     beforeChange: (oldIndex: number, newIndex: number) =>
//       setActiveIndex(newIndex),
//   };

//   return (
//     <>
//       <section
//         style={{
//           backgroundImage: "none",
//           backgroundColor: "#e8f6ff",
//         }}
//         className="ml-main-banner"
//       >
//         <div className="container">
//           <div className="justify-content-center row">
//             <div className="col-lg-10 col-md-12">
//               <h1
//                 className="fw-semibold"
//                 style={{ textAlign: "center", fontSize: "2.8rem" }}
//               >
//                 {mainBannerFirstSection.title}
//               </h1>
//               <h2
//                 className="fw-medium"
//                 style={{ textAlign: "center", fontSize: "2rem" }}
//               >
//                 {mainBannerFirstSection.subtitle}
//               </h2>
//             </div>
//             <div
//               style={{ textAlign: "center", fontSize: "1.2rem" }}
//               className="mt-2  col-lg-12"
//             >
//               <p
//                 className="Home_leadpara__OA60y"
//                 dangerouslySetInnerHTML={{
//                   __html: mainBannerFirstSection.description,
//                 }}
//               />
//               <button type="button" className="mt-2 mb-4 btn btn-primary">
//                 {mainBannerFirstSection.button}
//               </button>
//             </div>
//           </div>
//         </div>
//         <div className="mb-5 container">
//           <div className="justify-content-center row">
//             <div className="col-lg-12 col-md-12">
//               <div className="bannerCarousel carousel slide carousel-dark">
//                 <div className="carousel-indicators carousel-buttons">
//                   {mainBannerFirstSection.SliderImages.map((_, idx) => (
//                     <button
//                       key={idx}
//                       type="button"
//                       data-bs-target=""
//                       onClick={() => handleIndicatorClick(idx)} // Handle the click event
//                       aria-label={`Slide ${idx + 1}`}
//                       style={{
//                         backgroundColor: `${
//                           activeIndex === idx ? "#7e05ff" : "#aecde1"
//                         }`,
//                         height: "4px",
//                       }}
//                       className={`  ${
//                         idx === activeIndex ? "active px-4" : "px-4"
//                       }`}
//                     ></button>
//                   ))}
//                 </div>
//                 <div className="carousel-inner">
//                   <Slider {...settings} ref={sliderRef}>
//                     {mainBannerFirstSection.SliderImages.map(
//                       (slidImg, slidIdx) => {
//                         return (
//                           <div key={slidIdx} className="carousel-item">
//                             <span className="carousel-item-container">
//                               <div className="main-banner-image pt-10">
//                                 <Image
//                                   alt="Banner 1"
//                                   sizes="100vw"
//                                   src={slidImg}
//                                   width={3840}
//                                   height={2160}
//                                   decoding="async"
//                                   data-nimg="responsive"
//                                   style={{
//                                     objectFit: "cover",
//                                     width: "100%",
//                                     height: "100%",
//                                   }}
//                                 />
//                               </div>
//                             </span>
//                           </div>
//                         );
//                       }
//                     )}
//                   </Slider>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default MainBanner;



// "use client";

// import React, { useState } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
// import Swal from "sweetalert2";
// import withReactContent from "sweetalert2-react-content";

// const MySwal = withReactContent(Swal);

// const alertContent = () => {
//   MySwal.fire({
//     title: "Thank You!",
//     text: "Your demo request has been submitted. We'll contact you soon.",
//     icon: "success",
//     timer: 2000,
//     timerProgressBar: true,
//     showConfirmButton: false,
//   });
// };

// interface DemoFormState {
//   name: string;
//   company: string;
//   email: string;
//   phone: string;
//   message: string;
// }

// interface MainBannerProps {
//   id?: string;  // Add this line to declare the id prop
// }

// const INITIAL_STATE: DemoFormState = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   message: "",
// };

// const MainBanner: React.FC<MainBannerProps> = ({ id }) => {  // Add id to the props destructuring
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleCloseForm = () => {
//     setShowForm(false);
//     setFormData(INITIAL_STATE);
//   };

//   const handleShowForm = () => setShowForm(true);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const requestData = {
//         name: formData.name,
//         email: formData.email,
//         number: formData.phone,
//         subject: `Demo Request from ${formData.company || formData.name}`,
//         message: formData.message,
//         requestType: "demo",
//         company: formData.company
//       };

//       const response = await fetch("https://qa-api.nativebookings.com/api/auth/send", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to send demo request");
//       }

//       alertContent();
//       handleCloseForm();
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       MySwal.fire({
//         title: "Error",
//         text: "There was an error submitting your request. Please try again.",
//         icon: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <section 
//         id={id}  // Add the id prop here
//         style={{
//           backgroundImage: "none",
//           backgroundColor: "#e8f6ff",
//           paddingBottom: "30px",
//         }}
//         className="ml-main-banner"
//       >
//         <div className="container" style={{ maxWidth: "1140px" }}>
//           <div className="justify-content-center row">
//             <div className="col-lg-10 col-md-12">
//               <h1
//                 className="fw-semibold"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "2.2rem",
//                   marginBottom: "10px",
//                 }}
//               >
//                 {mainBannerFirstSection.title}
//               </h1>
//               <h2
//                 className="fw-medium"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "1.5rem",
//                   marginBottom: "8px",
//                 }}
//               >
//                 {mainBannerFirstSection.subtitle}
//               </h2>
//             </div>
//             <div
//               style={{
//                 textAlign: "center",
//                 fontSize: "1rem",
//                 marginTop: "8px",
//               }}
//               className="col-lg-12"
//             >
//               <p
//                 className="Home_leadpara__OA60y"
//                 style={{ marginBottom: "16px" }}
//                 dangerouslySetInnerHTML={{
//                   __html: mainBannerFirstSection.description,
//                 }}
//               />
//               <button 
//                 type="button" 
//                 className="btn btn-primary"
//                 onClick={handleShowForm}
//               >
//                 {mainBannerFirstSection.button}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Demo Form Modal */}
//       {showForm && (
//         <div className="modal" style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 1000
//         }}>
//           <div className="modal-content" style={{
//             backgroundColor: 'white',
//             padding: '2rem',
//             borderRadius: '8px',
//             maxWidth: '500px',
//             width: '100%'
//           }}>
//             <div style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '1.5rem'
//             }}>
//               <h3>Book a Demo</h3>
//               <button 
//                 onClick={handleCloseForm}
//                 style={{
//                   background: 'none',
//                   border: 'none',
//                   fontSize: '1.5rem',
//                   cursor: 'pointer'
//                 }}
//               >
//                 &times;
//               </button>
//             </div>
            
//             <form onSubmit={handleSubmit}>
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label">Name *</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   id="name" 
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required 
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="company" className="form-label">Company</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   id="company" 
//                   name="company"
//                   value={formData.company}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label">Email *</label>
//                 <input 
//                   type="email" 
//                   className="form-control" 
//                   id="email" 
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required 
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="phone" className="form-label">Phone</label>
//                 <input 
//                   type="tel" 
//                   className="form-control" 
//                   id="phone" 
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label">Message</label>
//                 <textarea 
//                   className="form-control" 
//                   id="message" 
//                   rows={3}
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 ></textarea>
//               </div>
//               <button 
//                 type="submit" 
//                 className="btn btn-primary"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? 'Submitting...' : 'Submit'}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;

// "use client";

// import React, { useState } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
// import Swal from "sweetalert2";
// import withReactContent from "sweetalert2-react-content";

// const MySwal = withReactContent(Swal);

// const alertContent = () => {
//   MySwal.fire({
//     title: "Thank You!",
//     text: "Your demo request has been submitted. We'll contact you soon.",
//     icon: "success",
//     timer: 2000,
//     timerProgressBar: true,
//     showConfirmButton: false,
//   });
// };

// interface DemoFormState {
//   name: string;
//   company: string;
//   email: string;
//   phone: string;
//   message: string;
// }

// const INITIAL_STATE: DemoFormState = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   message: "",
// };

// const MainBanner: React.FC = () => {
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleCloseForm = () => {
//     setShowForm(false);
//     setFormData(INITIAL_STATE);
//   };

//   const handleShowForm = () => setShowForm(true);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setIsSubmitting(true);

// //  try {
// //     const emailResponse = await fetch("/api/sendEmail", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         name: formData.name,
// //         company: formData.company, // Make sure this is included
// //         email: formData.email,
// //         number: formData.phone,
// //         subject: `Demo Request from ${formData.company || formData.name}`,
// //         message: formData.message,
// //         requestType: "demo"
// //       }),
// //     });

//       // Save to Google Sheets
//       // const sheetsResponse = await fetch("/api/saveToSheets", {
//       //   method: "POST",
//       //   headers: {
//       //     "Content-Type": "application/json",
//       //   },
//       //   body: JSON.stringify(formData),
//       // });
//   // || !sheetsResponse.ok
//   //     if (!emailResponse.ok ) {
//   //       throw new Error("Failed to submit form");
//   //     }

//   //     alertContent();
//   //     handleCloseForm();
//   //   } catch (error) {
//   //     console.error("Error submitting form:", error);
//   //     MySwal.fire({
//   //       title: "Error",
//   //       text: "There was an error submitting your request. Please try again.",
//   //       icon: "error",
//   //     });
//   //   } finally {
//   //     setIsSubmitting(false);
//   //   }
//   // };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       // Prepare data in the format expected by your backend
//       const requestData = {
//         name: formData.name,
//         email: formData.email,
//         number: formData.phone,
//         subject: `Demo Request from ${formData.company || formData.name}`,
//         message: formData.message,
//         requestType: "demo",
//          company: formData.company
//         // // Include company in the message if provided
//         // ...(formData.company && { company: formData.company })
//       };

//       const response = await fetch("https://qa-api.nativebookings.com/api/auth/send", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(requestData),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to send demo request");
//       }

//       alertContent();
//       handleCloseForm();
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       MySwal.fire({
//         title: "Error",
//         text: "There was an error submitting your request. Please try again.",
//         icon: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <section 
//         style={{
//           backgroundImage: "none",
//           backgroundColor: "#e8f6ff",
//           paddingBottom: "30px",
//         }}
//         className="ml-main-banner"
//       >
//         <div className="container" style={{ maxWidth: "1140px" }}>
//           <div className="justify-content-center row">
//             <div className="col-lg-10 col-md-12">
//               <h1
//                 className="fw-semibold"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "2.2rem",
//                   marginBottom: "10px",
//                 }}
//               >
//                 {mainBannerFirstSection.title}
//               </h1>
//               <h2
//                 className="fw-medium"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "1.5rem",
//                   marginBottom: "8px",
//                 }}
//               >
//                 {mainBannerFirstSection.subtitle}
//               </h2>
//             </div>
//             <div
//               style={{
//                 textAlign: "center",
//                 fontSize: "1rem",
//                 marginTop: "8px",
//               }}
//               className="col-lg-12"
//             >
//               <p
//                 className="Home_leadpara__OA60y"
//                 style={{ marginBottom: "16px" }}
//                 dangerouslySetInnerHTML={{
//                   __html: mainBannerFirstSection.description,
//                 }}
//               />
//               <button 
//                 type="button" 
//                 className="btn btn-primary"
//                 onClick={handleShowForm}
//               >
//                 {mainBannerFirstSection.button}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Demo Form Modal */}
//      {showForm && (
//         <div className="modal" style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 1000
//         }}>
//           <div className="modal-content" style={{
//             backgroundColor: 'white',
//             padding: '2rem',
//             borderRadius: '8px',
//             maxWidth: '500px',
//             width: '100%'
//           }}>
//             <div style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '1.5rem'
//             }}>
//               <h3>Book a Demo</h3>
//               <button 
//                 onClick={handleCloseForm}
//                 style={{
//                   background: 'none',
//                   border: 'none',
//                   fontSize: '1.5rem',
//                   cursor: 'pointer'
//                 }}
//               >
//                 &times;
//               </button>
//             </div>
            
//             <form onSubmit={handleSubmit}>
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label">Name *</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   id="name" 
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required 
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="company" className="form-label">Company</label>
//                 <input 
//                   type="text" 
//                   className="form-control" 
//                   id="company" 
//                   name="company"
//                   value={formData.company}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label">Email *</label>
//                 <input 
//                   type="email" 
//                   className="form-control" 
//                   id="email" 
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required 
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="phone" className="form-label">Phone</label>
//                 <input 
//                   type="tel" 
//                   className="form-control" 
//                   id="phone" 
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label">Message</label>
//                 <textarea 
//                   className="form-control" 
//                   id="message" 
//                   rows={3}
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   disabled={isSubmitting}
//                 ></textarea>
//               </div>
//               <button 
//                 type="submit" 
//                 className="btn btn-primary"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? 'Submitting...' : 'Submit'}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;

// "use client";

// import React, { useRef, useState } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";

// const MainBanner: React.FC = () => {
//   const [showForm, setShowForm] = useState(false);

//   const handleCloseForm = () => setShowForm(false);
//   const handleShowForm = () => setShowForm(true);

//   return (
//     <>
//       <section
//         style={{
//           backgroundImage: "none",
//           backgroundColor: "#e8f6ff",
//           paddingBottom: "30px",
//         }}
//         className="ml-main-banner"
//       >
//         <div className="container" style={{ maxWidth: "1140px" }}>
//           <div className="justify-content-center row">
//             <div className="col-lg-10 col-md-12">
//               <h1
//                 className="fw-semibold"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "2.2rem",
//                   marginBottom: "10px",
//                 }}
//               >
//                 {mainBannerFirstSection.title}
//               </h1>
//               <h2
//                 className="fw-medium"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "1.5rem",
//                   marginBottom: "8px",
//                 }}
//               >
//                 {mainBannerFirstSection.subtitle}
//               </h2>
//             </div>
//             <div
//               style={{
//                 textAlign: "center",
//                 fontSize: "1rem",
//                 marginTop: "8px",
//               }}
//               className="col-lg-12"
//             >
//               <p
//                 className="Home_leadpara__OA60y"
//                 style={{ marginBottom: "16px" }}
//                 dangerouslySetInnerHTML={{
//                   __html: mainBannerFirstSection.description,
//                 }}
//               />
//               <button 
//                 type="button" 
//                 className="btn btn-primary"
//                 onClick={handleShowForm}
//               >
//                 {mainBannerFirstSection.button}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Demo Form Modal */}
//       {showForm && (
//         <div className="modal" style={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 1000
//         }}>
//           <div className="modal-content" style={{
//             backgroundColor: 'white',
//             padding: '2rem',
//             borderRadius: '8px',
//             maxWidth: '500px',
//             width: '100%'
//           }}>
//             <div style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               marginBottom: '1.5rem'
//             }}>
//               <h3>Book a Demo</h3>
//               <button 
//                 onClick={handleCloseForm}
//                 style={{
//                   background: 'none',
//                   border: 'none',
//                   fontSize: '1.5rem',
//                   cursor: 'pointer'
//                 }}
//               >
//                 &times;
//               </button>
//             </div>
            
//             <form>
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label">Name</label>
//                 <input type="text" className="form-control" id="name" required />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="company" className="form-label">Company</label>
//                 <input type="text" className="form-control" id="company" />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label">Email</label>
//                 <input type="email" className="form-control" id="email" required />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="phone" className="form-label">Phone</label>
//                 <input type="tel" className="form-control" id="phone" />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label">Message</label>
//                 <textarea className="form-control" id="message" rows={3}></textarea>
//               </div>
//               <button type="submit" className="btn btn-primary">Submit</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;

// "use client";

// import React, { useRef, useState } from "react";
// import Slider from "react-slick";
// import Link from "next/link";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import Image from "next/image";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";

// const MainBanner: React.FC = () => {
//   const sliderRef = useRef<Slider>(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const handleIndicatorClick = (index: number) => {
//     if (sliderRef.current) {
//       sliderRef.current.slickGoTo(index);
//       setActiveIndex(index);
//     }
//   };

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     beforeChange: (oldIndex: number, newIndex: number) =>
//       setActiveIndex(newIndex),
//   };

//   return (
//     <>
//       <section
//         style={{
//           backgroundImage: "none",
//           backgroundColor: "#e8f6ff",
//           paddingBottom: "30px", // Reduced bottom space
//         }}
//         className="ml-main-banner"
//       >
//         <div className="container" style={{ maxWidth: "1140px" }}>
//           <div className="justify-content-center row">
//             <div className="col-lg-10 col-md-12">
//               <h1
//                 className="fw-semibold"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "2.2rem", // reduced from 2.8rem
//                   marginBottom: "10px",
//                 }}
//               >
//                 {mainBannerFirstSection.title}
//               </h1>
//               <h2
//                 className="fw-medium"
//                 style={{
//                   textAlign: "center",
//                   fontSize: "1.5rem", // reduced from 2rem
//                   marginBottom: "8px",
//                 }}
//               >
//                 {mainBannerFirstSection.subtitle}
//               </h2>
//             </div>
//             <div
//               style={{
//                 textAlign: "center",
//                 fontSize: "1rem", // reduced
//                 marginTop: "8px",
//               }}
//               className="col-lg-12"
//             >
//               <p
//                 className="Home_leadpara__OA60y"
//                 style={{ marginBottom: "16px" }}
//                 dangerouslySetInnerHTML={{
//                   __html: mainBannerFirstSection.description,
//                 }}
//               />
//               <button type="button" className="btn btn-primary">
//                 {mainBannerFirstSection.button}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default MainBanner;



// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
// import Swal from "sweetalert2";
// import withReactContent from "sweetalert2-react-content";

// const MySwal = withReactContent(Swal);

// const alertContent = () => {
//   MySwal.fire({
//     title: "Thank You!",
//     text: "Your demo request has been submitted. We'll contact you soon.",
//     icon: "success",
//     timer: 2000,
//     timerProgressBar: true,
//     showConfirmButton: false,
//   });
// };

// interface DemoFormState {
//   name: string;
//   company: string;
//   email: string;
//   phone: string;
//   message: string;
// }

// interface MainBannerProps {
//   id?: string;
// }

// const INITIAL_STATE: DemoFormState = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   message: "",
// };

// const MainBanner: React.FC<MainBannerProps> = ({ id }) => {
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [marginTop, setMarginTop] = useState("85px");
//   const [isMobile, setIsMobile] = useState(false);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   // Handle form visibility
//   const handleCloseForm = () => {
//     setShowForm(false);
//     setFormData(INITIAL_STATE);
//   };
//   const handleShowForm = () => setShowForm(true);

//   // Form input change handler
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const requestData = {
//         name: formData.name,
//         email: formData.email,
//         number: formData.phone,
//         subject: `Demo Request from ${formData.company || formData.name}`,
//         message: formData.message,
//         requestType: "demo",
//         company: formData.company,
//       };

//       const response = await fetch(
//         "https://qa-api.nativebookings.com/api/auth/send",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(requestData),
//         }
//       );

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || "Failed to send request");

//       alertContent();
//       handleCloseForm();
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       MySwal.fire({
//         title: "Error",
//         text: "There was an error submitting your request. Please try again.",
//         icon: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Responsive adjustments
//   useEffect(() => {
//     const updateResponsive = () => {
//       const isSmallScreen = window.innerWidth < 768;
//       setIsMobile(isSmallScreen);
//       setMarginTop(isSmallScreen ? "65px" : "85px");
//     };

//     updateResponsive();
//     window.addEventListener("resize", updateResponsive);
//     return () => window.removeEventListener("resize", updateResponsive);
//   }, []);

//   // Ensure video autoplays and loops smoothly
//   useEffect(() => {
//     const video = videoRef.current;
//     if (video) {
//       video.play().catch((error) => {
//         console.error("Autoplay failed:", error);
//       });
//     }
//   }, []);

//   return (
//     <>
//       <section
//         id={id}
//         className="ml-main-banner"
//         style={{
//           position: "relative",
//           overflow: "hidden",
//           width: "100%",
//           maxWidth: "1910px",
//           height: isMobile ? "300px" : "400px",
//           color: "#fff",
//           margin: "0 auto",
//           marginTop,
//         }}
//       >
//         {/* Dark overlay */}
//         <div
//           style={{
//             backgroundColor: "#000",
//             position: "absolute",
//             top: 0,
//             left: 0,
//             height: "100%",
//             width: "100%",
//             zIndex: 0,
//           }}
//         />

//         {/* Optimized background video */}
//         <video
//           ref={videoRef}
//           autoPlay
//           muted
//           playsInline
//           loop
//           preload="auto"
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             opacity: 0.25,
//             zIndex: 1,
//           }}
//         >
//           <source src="/Videos/background.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>

//         {/* Content */}
//         <div
//           className="container"
//           style={{
//             position: "relative",
//             zIndex: 2,
//             maxWidth: "1140px",
//             height: "100%",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             alignItems: "center",
//             textAlign: "center",
//             padding: "0 1rem",
//           }}
//         >
//           <h1
//             className="fw-bold"
//             style={{
//               fontSize: isMobile ? "1.5rem" : "2.2rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.title}
//           </h1>
//           <h2
//             className="fw-medium"
//             style={{
//               fontSize: isMobile ? "1rem" : "1.3rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.subtitle}
//           </h2>
//           <p
//             style={{
//               fontSize: "0.9rem",
//               maxWidth: "90%",
//               color: "#f1f1f1",
//               marginBottom: "12px",
//             }}
//             dangerouslySetInnerHTML={{ __html: mainBannerFirstSection.description }}
//           />
//           <button
//             type="button"
//             className="btn btn-light btn-sm"
//             onClick={handleShowForm}
//           >
//             {mainBannerFirstSection.button}
//           </button>
//         </div>
//       </section>

//       {/* Demo Request Modal */}
//       {showForm && (
//         <div
//           className="modal"
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 1000,
//           }}
//         >
//           <div
//             className="modal-content"
//             style={{
//               backgroundColor: "white",
//               padding: "2rem",
//               borderRadius: "8px",
//               maxWidth: "500px",
//               width: "100%",
//             }}
//           >
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
//               <h3>Book a Demo</h3>
//               <button
//                 onClick={handleCloseForm}
//                 style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}
//               >
//                 &times;
//               </button>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="mb-3">
//                 <label htmlFor="name" className="form-label">Name *</label>
//                 <input type="text" className="form-control" id="name" name="name" value={formData.name} onChange={handleChange} required disabled={isSubmitting} />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="company" className="form-label">Company</label>
//                 <input type="text" className="form-control" id="company" name="company" value={formData.company} onChange={handleChange} disabled={isSubmitting} />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="email" className="form-label">Email *</label>
//                 <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleChange} required disabled={isSubmitting} />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="phone" className="form-label">Phone</label>
//                 <input type="tel" className="form-control" id="phone" name="phone" value={formData.phone} onChange={handleChange} disabled={isSubmitting} />
//               </div>
//               <div className="mb-3">
//                 <label htmlFor="message" className="form-label">Message</label>
//                 <textarea className="form-control" id="message" rows={3} name="message" value={formData.message} onChange={handleChange} disabled={isSubmitting}></textarea>
//               </div>
//               <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
//                 {isSubmitting ? "Submitting..." : "Submit"}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;





// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
// import Swal from "sweetalert2";
// import withReactContent from "sweetalert2-react-content";

// const MySwal = withReactContent(Swal);

// const alertContent = () => {
//   MySwal.fire({
//     title: "Thank You!",
//     text: "Your demo request has been submitted. We'll contact you soon.",
//     icon: "success",
//     timer: 2000,
//     timerProgressBar: true,
//     showConfirmButton: false,
//   });
// };

// interface DemoFormState {
//   name: string;
//   company: string;
//   email: string;
//   phone: string;
//   message: string;
// }

// interface MainBannerProps {
//   id?: string;
// }

// const INITIAL_STATE: DemoFormState = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   message: "",
// };

// const MainBanner: React.FC<MainBannerProps> = ({ id }) => {
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [marginTop, setMarginTop] = useState("85px");
//   const [isMobile, setIsMobile] = useState(false);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   // Handle form visibility
//   const handleCloseForm = () => {
//     setShowForm(false);
//     setFormData(INITIAL_STATE);
//   };
//   const handleShowForm = () => setShowForm(true);

//   // Form input change handler
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const requestData = {
//         name: formData.name,
//         email: formData.email,
//         number: formData.phone,
//         subject: `Demo Request from ${formData.company || formData.name}`,
//         message: formData.message,
//         requestType: "demo",
//         company: formData.company,
//       };

//       const response = await fetch(
//         "https://qa-api.nativebookings.com/api/auth/send",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(requestData),
//         }
//       );

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || "Failed to send request");

//       alertContent();
//       handleCloseForm();
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       MySwal.fire({
//         title: "Error",
//         text: "There was an error submitting your request. Please try again.",
//         icon: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Responsive adjustments for header padding
//   useEffect(() => {
//     const updateResponsive = () => {
//       const isSmallScreen = window.innerWidth < 768;
//       setIsMobile(isSmallScreen);
//       setMarginTop(isSmallScreen ? "65px" : "85px");
//     };

//     updateResponsive();
//     window.addEventListener("resize", updateResponsive);
//     return () => window.removeEventListener("resize", updateResponsive);
//   }, []);

//   // Ensure video autoplays and loops smoothly
//   useEffect(() => {
//     const video = videoRef.current;
//     if (video) {
//       video.play().catch((error) => {
//         console.error("Autoplay failed:", error);
//       });
//     }
//   }, []);

//   // Close modal on scroll
//   useEffect(() => {
//     if (showForm) {
//       const handleScroll = () => {
//         handleCloseForm();
//       };

//       // Add a small delay to prevent the modal from closing on the
//       // initial mouse scroll action that opened it.
//       const timeoutId = setTimeout(() => {
//         window.addEventListener("scroll", handleScroll);
//       }, 300);

//       return () => {
//         clearTimeout(timeoutId);
//         window.removeEventListener("scroll", handleScroll);
//       };
//     }
//   }, [showForm]);

//   return (
//     <>
//       <section
//         id={id}
//         className="ml-main-banner"
//         style={{
//           position: "relative",
//           overflow: "hidden",
//           width: "100%",
//           maxWidth: "1910px",
//           height: isMobile ? "300px" : "400px",
//           color: "#fff",
//           margin: "0 auto",
//           marginTop,
//         }}
//       >
//         {/* Dark overlay */}
//         <div
//           style={{
//             backgroundColor: "#000",
//             position: "absolute",
//             top: 0,
//             left: 0,
//             height: "100%",
//             width: "100%",
//             zIndex: 0,
//           }}
//         />

//         {/* Optimized background video */}
//         <video
//           ref={videoRef}
//           autoPlay
//           muted
//           playsInline
//           loop
//           preload="auto"
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             opacity: 0.25,
//             zIndex: 1,
//           }}
//         >
//           <source src="/Videos/background.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>

//         {/* Content */}
//         <div
//           className="container"
//           style={{
//             position: "relative",
//             zIndex: 2,
//             maxWidth: "1140px",
//             height: "100%",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             alignItems: "center",
//             textAlign: "center",
//             padding: "0 1rem",
//           }}
//         >
//           <h1
//             className="fw-bold"
//             style={{
//               fontSize: isMobile ? "1.5rem" : "2.2rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.title}
//           </h1>
//           <h2
//             className="fw-medium"
//             style={{
//               fontSize: isMobile ? "1rem" : "1.3rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.subtitle}
//           </h2>
//           <p
//             style={{
//               fontSize: "0.9rem",
//               maxWidth: "90%",
//               color: "#f1f1f1",
//               marginBottom: "12px",
//             }}
//             dangerouslySetInnerHTML={{ __html: mainBannerFirstSection.description }}
//           />
//           <button
//             type="button"
//             className="btn btn-light btn-sm"
//             onClick={handleShowForm}
//           >
//             {mainBannerFirstSection.button}
//           </button>
//         </div>
//       </section>

//       {/* Demo Request Modal */}
//       {showForm && (
//         <div
//           className="modal"
//           style={{
//             position: "fixed",
//             top: 20,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 1000,
//             // Prevent scrolling on the body when modal is open
//             overflow: 'hidden',
//           }}
//         >
//           <div
//             className="modal-content-wrapper"
//             style={{
//               // This wrapper helps position the modal below the navbar
//               paddingTop: isMobile ? "65px" : "85px",
//               display: "flex",
//               alignItems: "flex-start", // This will position the modal at the top of the wrapper
//               justifyContent: "center",
//               width: "100%",
//               height: "100%",
//             }}
//           >
//             <div
//               className="modal-content"
//               style={{
//                 backgroundColor: "white",
//                 padding: "2rem",
//                 borderRadius: "8px",
//                 maxWidth: "500px",
//                 width: "calc(100% - 2rem)",
//                 boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//                 maxHeight: "calc(90vh - " + (isMobile ? "65px" : "85px") + ")", // Adjust max height based on navbar height
//                 overflowY: "auto",
//               }}
//             >
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
//                 <h3>Book a Demo</h3>
//                 <button
//                   onClick={handleCloseForm}
//                   style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer" }}
//                 >
//                   &times;
//                 </button>
//               </div>

//               <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                   <label htmlFor="name" className="form-label">Name *</label>
//                   <input type="text" className="form-control" id="name" name="name" value={formData.name} onChange={handleChange} required disabled={isSubmitting} />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="company" className="form-label">Company</label>
//                   <input type="text" className="form-control" id="company" name="company" value={formData.company} onChange={handleChange} disabled={isSubmitting} />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="email" className="form-label">Email *</label>
//                   <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleChange} required disabled={isSubmitting} />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="phone" className="form-label">Phone</label>
//                   <input type="tel" className="form-control" id="phone" name="phone" value={formData.phone} onChange={handleChange} disabled={isSubmitting} />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="message" className="form-label">Message</label>
//                   <textarea className="form-control" id="message" rows={3} name="message" value={formData.message} onChange={handleChange} disabled={isSubmitting}></textarea>
//                 </div>
//                 <button
//                   type="submit"
//                   className="btn btn-primary"
//                   disabled={isSubmitting}
//                   style={{
//                     backgroundColor: "#5446ff",
//                     color: "#fff",
//                     border: "none",
//                     padding: "0.5rem 1rem",
//                     borderRadius: "4px",
//                     cursor: "pointer",
//                     width: "100%",
//                     opacity: isSubmitting ? 0.7 : 1,
//                   }}
//                 >
//                   {isSubmitting ? "Submitting..." : "Submit"}
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;


"use client";

import React, { useEffect, useState, useRef } from "react";
import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const alertContent = () => {
  MySwal.fire({
    title: "Thank You!",
    text: "Your demo request has been submitted. We'll contact you soon.",
    icon: "success",
    timer: 2000,
    timerProgressBar: true,
    showConfirmButton: false,
  });
};

interface DemoFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

interface MainBannerProps {
  id?: string;
}

const INITIAL_STATE: DemoFormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

const MainBanner: React.FC<MainBannerProps> = ({ id }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [marginTop, setMarginTop] = useState("85px");
  const [isMobile, setIsMobile] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Handle form visibility
  const handleCloseForm = () => {
    setShowForm(false);
    setFormData(INITIAL_STATE);
  };
  const handleShowForm = () => setShowForm(true);

  // Form input change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const requestData = {
        name: formData.name,
        email: formData.email,
        number: formData.phone,
        subject: `Demo Request from ${formData.company || formData.name}`,
        message: formData.message,
        requestType: "demo",
        company: formData.company,
      };

      const response = await fetch(
        "https://qa-api.nativebookings.com/api/auth/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to send request");

      alertContent();
      handleCloseForm();
    } catch (error) {
      console.error("Error submitting form:", error);
      MySwal.fire({
        title: "Error",
        text: "There was an error submitting your request. Please try again.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Responsive adjustments for header padding
  useEffect(() => {
    const updateResponsive = () => {
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isSmallScreen);
      setMarginTop(isSmallScreen ? "65px" : "85px");
    };

    updateResponsive();
    window.addEventListener("resize", updateResponsive);
    return () => window.removeEventListener("resize", updateResponsive);
  }, []);

  // Play video only when in viewport
  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !videoStarted) {
          videoRef.current?.play()
            .then(() => setVideoStarted(true))
            .catch(() => console.log("Autoplay prevented"));
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [videoStarted]);

  // Pause video if user leaves tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (videoRef.current) {
        if (document.hidden) {
          videoRef.current.pause();
        } else if (videoStarted) {
          videoRef.current.play().catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [videoStarted]);

  // Close modal on scroll
  useEffect(() => {
    if (showForm) {
      const handleScroll = () => {
        handleCloseForm();
      };

      const timeoutId = setTimeout(() => {
        window.addEventListener("scroll", handleScroll);
      }, 300);

      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, [showForm]);

  return (
    <>
      <section
        ref={sectionRef}
        id={id}
        className="ml-main-banner"
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          maxWidth: "1910px",
          height: isMobile ? "300px" : "400px",
          color: "#fff",
          margin: "0 auto",
          marginTop,
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            backgroundColor: "#000",
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "100%",
            zIndex: 0,
          }}
        />

        {/* Optimized Background video */}
        <video
          ref={videoRef}
          muted
          playsInline
          loop
          preload="none"
          // poster="/Videos/background-poster.jpg" // Add a low-quality poster image
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.25,
            zIndex: 1,
          }}
        >
          {/* <source src="/Videos/background.webm" type="video/webm" /> */}
          <source src="/Videos/background.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Content */}
        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1140px",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "0 1rem",
          }}
        >
          <h1
            className="fw-bold"
            style={{
              fontSize: isMobile ? "1.5rem" : "2.2rem",
              color: "#ffffff",
              marginBottom: "6px",
            }}
          >
            {mainBannerFirstSection.title}
          </h1>
          <h2
            className="fw-medium"
            style={{
              fontSize: isMobile ? "1rem" : "1.3rem",
              color: "#ffffff",
              marginBottom: "6px",
            }}
          >
            {mainBannerFirstSection.subtitle}
          </h2>
          <p
            style={{
              fontSize: "0.9rem",
              maxWidth: "90%",
              color: "#f1f1f1",
              marginBottom: "12px",
            }}
            dangerouslySetInnerHTML={{
              __html: mainBannerFirstSection.description,
            }}
          />
          <button
            type="button"
            className="btn btn-light btn-sm"
            onClick={handleShowForm}
          >
            {mainBannerFirstSection.button}
          </button>
        </div>
      </section>

      {/* Demo Request Modal */}
      {showForm && (
        <div
          className="modal"
          style={{
            position: "fixed",
            top: 20,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          <div
            className="modal-content-wrapper"
            style={{
              paddingTop: isMobile ? "65px" : "85px",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <div
              className="modal-content"
              style={{
                backgroundColor: "white",
                padding: "2rem",
                borderRadius: "8px",
                maxWidth: "500px",
                width: "calc(100% - 2rem)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                maxHeight: "calc(90vh - " + (isMobile ? "65px" : "85px") + ")",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1.5rem",
                }}
              >
                <h3>Book a Demo</h3>
                <button
                  onClick={handleCloseForm}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "1.5rem",
                    cursor: "pointer",
                  }}
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="company" className="form-label">
                    Company
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email *
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  style={{
                    backgroundColor: "#5446ff",
                    color: "#fff",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    width: "100%",
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MainBanner;


// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import { mainBannerFirstSection } from "@/data/Sections/MainBanner/MainBannerFirstSection";
// import Swal from "sweetalert2";
// import withReactContent from "sweetalert2-react-content";

// const MySwal = withReactContent(Swal);

// const alertContent = () => {
//   MySwal.fire({
//     title: "Thank You!",
//     text: "Your demo request has been submitted. We'll contact you soon.",
//     icon: "success",
//     timer: 2000,
//     timerProgressBar: true,
//     showConfirmButton: false,
//   });
// };

// interface DemoFormState {
//   name: string;
//   company: string;
//   email: string;
//   phone: string;
//   message: string;
// }

// interface MainBannerProps {
//   id?: string;
// }

// const INITIAL_STATE: DemoFormState = {
//   name: "",
//   company: "",
//   email: "",
//   phone: "",
//   message: "",
// };

// const MainBanner: React.FC<MainBannerProps> = ({ id }) => {
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState<DemoFormState>(INITIAL_STATE);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [marginTop, setMarginTop] = useState("85px");
//   const [isMobile, setIsMobile] = useState(false);
//   const [showVideo, setShowVideo] = useState(false);
//   const [videoStarted, setVideoStarted] = useState(false);
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const sectionRef = useRef<HTMLElement>(null);

//   // Handle form visibility
//   const handleCloseForm = () => {
//     setShowForm(false);
//     setFormData(INITIAL_STATE);
//   };
//   const handleShowForm = () => setShowForm(true);

//   // Form input change handler
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       const requestData = {
//         name: formData.name,
//         email: formData.email,
//         number: formData.phone,
//         subject: `Demo Request from ${formData.company || formData.name}`,
//         message: formData.message,
//         requestType: "demo",
//         company: formData.company,
//       };

//       const response = await fetch(
//         "https://qa-api.nativebookings.com/api/auth/send",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(requestData),
//         }
//       );

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || "Failed to send request");

//       alertContent();
//       handleCloseForm();
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       MySwal.fire({
//         title: "Error",
//         text: "There was an error submitting your request. Please try again.",
//         icon: "error",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Responsive adjustments for header padding
//   useEffect(() => {
//     const updateResponsive = () => {
//       const isSmallScreen = window.innerWidth < 768;
//       setIsMobile(isSmallScreen);
//       setMarginTop(isSmallScreen ? "65px" : "85px");
//     };

//     updateResponsive();
//     window.addEventListener("resize", updateResponsive);
//     return () => window.removeEventListener("resize", updateResponsive);
//   }, []);

//   // Delay rendering the video by 5s
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowVideo(true);
//     }, 5000);

//     return () => clearTimeout(timer);
//   }, []);

//   // Play video only when in viewport
//   useEffect(() => {
//     if (!showVideo || !videoRef.current) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting && !videoStarted) {
//           videoRef.current?.play()
//             .then(() => setVideoStarted(true))
//             .catch(() => console.log("Autoplay prevented"));
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => observer.disconnect();
//   }, [showVideo, videoStarted]);

//   // Pause video if user leaves tab
//   useEffect(() => {
//     const handleVisibilityChange = () => {
//       if (videoRef.current) {
//         if (document.hidden) {
//           videoRef.current.pause();
//         } else if (videoStarted) {
//           videoRef.current.play().catch(() => {});
//         }
//       }
//     };

//     document.addEventListener("visibilitychange", handleVisibilityChange);
//     return () =>
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//   }, [videoStarted]);

//   // Close modal on scroll
//   useEffect(() => {
//     if (showForm) {
//       const handleScroll = () => {
//         handleCloseForm();
//       };

//       const timeoutId = setTimeout(() => {
//         window.addEventListener("scroll", handleScroll);
//       }, 300);

//       return () => {
//         clearTimeout(timeoutId);
//         window.removeEventListener("scroll", handleScroll);
//       };
//     }
//   }, [showForm]);

//   return (
//     <>
//       <section
//         ref={sectionRef}
//         id={id}
//         className="ml-main-banner"
//         style={{
//           position: "relative",
//           overflow: "hidden",
//           width: "100%",
//           maxWidth: "1910px",
//           height: isMobile ? "300px" : "400px",
//           color: "#fff",
//           margin: "0 auto",
//           marginTop,
//         }}
//       >
//         {/* Dark overlay */}
//         <div
//           style={{
//             backgroundColor: "#000",
//             position: "absolute",
//             top: 0,
//             left: 0,
//             height: "100%",
//             width: "100%",
//             zIndex: 0,
//           }}
//         />

//         {/* Optimized Background video */}
//         {showVideo && (
//           <video
//             ref={videoRef}
//             muted
//             playsInline
//             loop
//             preload="metadata"
//             // poster="/Videos/background-poster.jpg" // Add a low-quality poster image
//             style={{
//               position: "absolute",
//               top: 0,
//               left: 0,
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               opacity: 0.25,
//               zIndex: 1,
//             }}
//           >
//             {/* <source src="/Videos/background.webm" type="video/webm" /> */}
//             <source src="/Videos/background.mp4" type="video/mp4" />
//             Your browser does not support the video tag.
//           </video>
//         )}

//         {/* Content */}
//         <div
//           className="container"
//           style={{
//             position: "relative",
//             zIndex: 2,
//             maxWidth: "1140px",
//             height: "100%",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             alignItems: "center",
//             textAlign: "center",
//             padding: "0 1rem",
//           }}
//         >
//           <h1
//             className="fw-bold"
//             style={{
//               fontSize: isMobile ? "1.5rem" : "2.2rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.title}
//           </h1>
//           <h2
//             className="fw-medium"
//             style={{
//               fontSize: isMobile ? "1rem" : "1.3rem",
//               color: "#ffffff",
//               marginBottom: "6px",
//             }}
//           >
//             {mainBannerFirstSection.subtitle}
//           </h2>
//           <p
//             style={{
//               fontSize: "0.9rem",
//               maxWidth: "90%",
//               color: "#f1f1f1",
//               marginBottom: "12px",
//             }}
//             dangerouslySetInnerHTML={{
//               __html: mainBannerFirstSection.description,
//             }}
//           />
//           <button
//             type="button"
//             className="btn btn-light btn-sm"
//             onClick={handleShowForm}
//           >
//             {mainBannerFirstSection.button}
//           </button>
//         </div>
//       </section>

//       {/* Demo Request Modal */}
//       {showForm && (
//         <div
//           className="modal"
//           style={{
//             position: "fixed",
//             top: 20,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 1000,
//             overflow: "hidden",
//           }}
//         >
//           <div
//             className="modal-content-wrapper"
//             style={{
//               paddingTop: isMobile ? "65px" : "85px",
//               display: "flex",
//               alignItems: "flex-start",
//               justifyContent: "center",
//               width: "100%",
//               height: "100%",
//             }}
//           >
//             <div
//               className="modal-content"
//               style={{
//                 backgroundColor: "white",
//                 padding: "2rem",
//                 borderRadius: "8px",
//                 maxWidth: "500px",
//                 width: "calc(100% - 2rem)",
//                 boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//                 maxHeight: "calc(90vh - " + (isMobile ? "65px" : "85px") + ")",
//                 overflowY: "auto",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   marginBottom: "1.5rem",
//                 }}
//               >
//                 <h3>Book a Demo</h3>
//                 <button
//                   onClick={handleCloseForm}
//                   style={{
//                     background: "none",
//                     border: "none",
//                     fontSize: "1.5rem",
//                     cursor: "pointer",
//                   }}
//                 >
//                   &times;
//                 </button>
//               </div>

//               <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                   <label htmlFor="name" className="form-label">
//                     Name *
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                     disabled={isSubmitting}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="company" className="form-label">
//                     Company
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="company"
//                     name="company"
//                     value={formData.company}
//                     onChange={handleChange}
//                     disabled={isSubmitting}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="email" className="form-label">
//                     Email *
//                   </label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     id="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     disabled={isSubmitting}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="phone" className="form-label">
//                     Phone
//                   </label>
//                   <input
//                     type="tel"
//                     className="form-control"
//                     id="phone"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     disabled={isSubmitting}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label htmlFor="message" className="form-label">
//                     Message
//                   </label>
//                   <textarea
//                     className="form-control"
//                     id="message"
//                     rows={3}
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     disabled={isSubmitting}
//                   ></textarea>
//                 </div>
//                 <button
//                   type="submit"
//                   className="btn btn-primary"
//                   disabled={isSubmitting}
//                   style={{
//                     backgroundColor: "#5446ff",
//                     color: "#fff",
//                     border: "none",
//                     padding: "0.5rem 1rem",
//                     borderRadius: "4px",
//                     cursor: "pointer",
//                     width: "100%",
//                     opacity: isSubmitting ? 0.7 : 1,
//                   }}
//                 >
//                   {isSubmitting ? "Submitting..." : "Submit"}
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MainBanner;