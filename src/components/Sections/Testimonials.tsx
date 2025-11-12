// "use client";

// import React from "react";
// import Image from "next/image";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Autoplay } from "swiper/modules";

// import shape1 from "/public/images/shape1.png";
// import shape2 from "/public/images/shape2.svg";
// import shape3 from "/public/images/shape3.svg";
// import shape4 from "/public/images/shape4.svg";

// const feedbackData = [
//   {
//     id: 1,
//     name: "Sarah Taylor",
//     position: "CEO at Envato",
//     image: "/images/client-image/client1.jpg",
//     feedback:
//       "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid ullam harum sit. Accusantium veritatis dolore ducimus illum, cumque excepturi, autem rerum illo amet placeat odit corporis!",
//     rating: 5,
//   },
//   {
//     id: 2,
//     name: "Steven Smith",
//     position: "CEO at Envato",
//     image: "/images/client-image/client2.jpg",
//     feedback:
//       "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid ullam harum sit. Accusantium veritatis dolore ducimus illum, cumque excepturi, autem rerum illo amet placeat odit corporis!",
//     rating: 3,
//   },
//   {
//     id: 3,
//     name: "James Eva",
//     position: "CEO at Envato",
//     image: "/images/client-image/client3.jpg",
//     feedback:
//       "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid ullam harum sit. Accusantium veritatis dolore ducimus illum, cumque excepturi, autem rerum illo amet placeat odit corporis!",
//     rating: 3,
//   },
// ];

// const Testimonials = () => {
//   return (
//     <div className="ml-feedback-area ptb-80">
//       <div className="container">
//         <div className="section-title">
//           <h2>Testimonials</h2>
//           <div className="bar"></div>
//           <p>
//           Hear from our satisfied clients about how Hithlaksh Solutions has transformed their business journeys.
//           </p>
//         </div>

//         <Swiper
//           pagination={{
//             clickable: true,
//           }}
//           autoplay={{
//             delay: 4000,
//             pauseOnMouseEnter: true,
//           }}
//           modules={[Pagination, Autoplay]}
//           className="ml-feedback-slides"
//         >
//           {feedbackData.map((client) => (
//             <SwiperSlide key={client.id}>
//               <div className="single-ml-feedback-item">
//                 <div className="client-info">
//                   <Image
//                     src={client.image}
//                     alt={client.name}
//                     width={95}
//                     height={95}
//                   />
//                   <h3>{client.name}</h3>
//                   <span>{client.position}</span>
//                 </div>
//                 <p>{client.feedback}</p>
//                 <div className="rating h-40 d-flex align-items-center gap-1">
//                   {/* {Array.from({ length: client.rating }, (_, i) => (
//                     <li
//                       key={i}
//                       className="bx bxs-star"
//                       style={{ color: "#ff612f", fontSize: "16px" }}
//                     ></li>
//                   ))} */}
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>

//       {/* Shape Images */}
//       <div className="shape1">
//         <Image src={shape1} alt="shape" width={202} height={202} />
//       </div>
//       <div className="shape2 rotateme">
//         <Image src={shape2} alt="shape" width={22} height={22} />
//       </div>
//       <div className="shape3">
//         <Image src={shape3} alt="shape" width={28} height={28} />
//       </div>
//       <div className="shape4">
//         <Image src={shape4} alt="shape" width={21} height={20} />
//       </div>
//       <div className="shape7">
//         <Image src={shape4} alt="shape" width={21} height={20} />
//       </div>
//       <div className="shape8 rotateme">
//         <Image src={shape2} alt="shape" width={22} height={22} />
//       </div>
//     </div>
//   );
// };

// export default Testimonials;

"use client";

import React from "react";
import Image from "next/image";
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";

interface TestimonialsProps {
  id?: string;
}

const feedbackData = [
  {
    id: 1,
    name: "Sravan Batchala",
    position: "Principal Manager, Godrej Infotech Ltd | Digital Transformation Leader",
    linkedin: "https://www.linkedin.com/in/sravan-batchala-aaa14310a/",
    image: "/images/Sravan.jpg",
    feedback: `In my years architecting enterprise solutions for global organizations, I've learned that the best technology partners are those who understand both the technical architecture and business impact. Hithlaksh Solutions delivers on both fronts. Their AI BI Agent transforms raw data into actionable insights, while their integrated ERP and automation solutions drive operational efficiency across the entire value chain. For organizations serious about digital transformation with measurable outcomes, Hithlaksh Solutions offers the expertise and technology stack needed to succeed.`,
  },
  {
    id: 2,
    name: "Kranthi Kumar",
    position:
      "Co-Founder & Chief Innovation Officer, JustPerform | Global EPM Expert",
    linkedin: "https://www.linkedin.com/in/kranthi-justperform/",
    image: "/images/Kranthi.jpg",
    feedback: `As Co-Founder and Chief Innovation Officer of JustPerform, and with over 17 years of experience in Enterprise Performance Management and digital transformation, I've partnered with hundreds of organizations across multiple continents. Hithlaksh Solutions represents exactly the kind of innovation-driven partner that enterprises need today. Their AI BI Agent platform aligns perfectly with the modern CFO's need to transform raw financial and operational data into actionable insights—a principle we champion at JustPerform.`,
  }
];

const Testimonials: React.FC<TestimonialsProps> = ({ id }) => (
  <div className="ml-feedback-area ptb-80" style={{ position: "relative" }} id={id}>
    <style>{`
  
  .testimonial-cards-container {
  width: 80vw;
  margin: 40px auto 0 auto;
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}
.testimonial-card {
  flex: 1 1 330px;
  min-width: 0;
  max-width: 40vw;
  background: #fff;
  border-radius: 20px;
  padding: 28px 18px 22px 18px;
  box-shadow: 0 6px 40px rgba(30,48,128,.08);
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 250px;
  margin: auto;
  transition: box-shadow 0.15s;
}
.testimonial-image {
  border-radius: 50%;
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
}
.testimonial-name {
  font-size: 1rem;
  font-weight: 700;
  color: #222;
  margin: 4px 0 2px 0;
  text-align: center;
}
.testimonial-name a {
  text-decoration: underline;
  color: #1a59a8;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.2s;
  word-break: break-word;
}
.testimonial-name a:hover,
.testimonial-name a:active,
.testimonial-name a:focus {
  color: #004080;
}
.testimonial-position {
  font-size: 0.95rem;
  color: #a78ec3;
  text-align: center;
  margin-bottom: 10px;
  white-space: pre-line;
}
.testimonial-feedback {
  font-style: italic;
  color: #344258;
  margin-top: 10px;
  font-size: 0.97rem;
  line-height: 1.6;
  text-align: left;
}

/* Tablet devices */
@media (max-width: 900px) {
  .testimonial-cards-container {
    flex-direction: column;
    width: 98vw;
    gap: 20px;
    padding-left: 0;
    padding-right: 0;
  }
  .testimonial-card {
    max-width: 99vw;
    padding: 16px 7vw;
    box-shadow: 0 3px 16px rgba(30,48,128,.12);
    min-height: 180px;
  }
  .testimonial-image {
    width: 70px;
    height: 70px;
  }
  .testimonial-name {
    font-size: 1rem;
  }
  .testimonial-feedback {
    font-size: 0.95rem;
  }
  .testimonial-position {
    font-size: 0.85rem;
  }
}



/* Mobile devices */
@media (max-width: 600px) {
  .testimonial-cards-container {
    width: 100%;
    max-width: 100%;
    padding-left: 12px;    /* add horizontal padding */
    padding-right: 12px;   /* add horizontal padding */
    box-sizing: border-box; /* ensure padding is included in width */
    flex-direction: column;
    gap: 16px;
  }
  .testimonial-card {
    max-width: 100%;
    padding: 20px 16px 18px 16px; /* increase horizontal padding */
    border-radius: 14px;
    min-height: unset;
    margin-left: auto;   /* center card in container */
    margin-right: auto;
    box-sizing: border-box;
  }
  .testimonial-image {
    width: 56px;
    height: 56px;
  }
  .testimonial-name {
    font-size: 0.98rem;
  }
  .testimonial-feedback {
    font-size: 0.93rem;
  }
  .testimonial-position {
    font-size: 0.82rem;
    margin-bottom: 7px;
  }
}


`}
</style>

    <div className="container">
      <div className="section-title" style={{ textAlign: "center" }}>
        <h2>Testimonials</h2>
        <div className="bar"></div>
        <p>
          Hear from our satisfied clients about how Hithlaksh Solutions has transformed their business journeys.
        </p>
      </div>
      <div className="testimonial-cards-container">
        {feedbackData.map((client) => (
          <div key={client.id} className="testimonial-card">
            <Image
              src={client.image}
              alt={client.name}
              width={100}
              height={100}
              className="testimonial-image"
            />
            <div className="testimonial-name">
              <a
                href={client.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {client.name}
              </a>
            </div>
            <div className="testimonial-position">{client.position}</div>
            <div className="testimonial-feedback">{client.feedback}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="shape1">
      <Image src={shape1} alt="shape" width={202} height={202} />
    </div>
    <div className="shape2 rotateme">
      <Image src={shape2} alt="shape" width={22} height={22} />
    </div>
    <div className="shape8 rotateme">
      <Image src={shape2} alt="shape" width={22} height={22} />
    </div>
  </div>
);

export default Testimonials;


