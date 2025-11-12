// "use client";

// import React from "react";
// import Image from "next/image";

// import icon1 from "/public/images/technologies/tech1.png";
// import icon2 from "/public/images/technologies/tech2.png";
// import icon3 from "/public/images/technologies/tech3.png";
// import icon4 from "/public/images/technologies/tech4.png";
// import icon5 from "/public/images/technologies/tech5.png";
// import icon6 from "/public/images/bigdata-analytics/icon6.png";

// import rectangle from "/public/images/bigdata-analytics/rectangle.png";

// const Technologies: React.FC = () => {
//   return (
//     <>
//       <div className="bigdata-services-area ptb-80 bg-eef6fd">
//         <div className="container">
//           <div className="section-title">
//             <h2>Technologies</h2>
//             <div className="bar"></div>
//             <p>
//               Leverage cutting-edge technologies to accelerate innovation and
//               achieve your business goals.
//             </p>
//           </div>

//           <div className="row justify-content-center">
//             <div
//               className="col-lg-4 col-md-6 col-sm-12"
//               data-aos="fade-up"
//               data-aos-delay="100"
//               data-aos-duration="700"
//               data-aos-once="true"
//             >
//               <div className="single-services-box-item">
//                 <div className="icon">
//                   <Image src={icon1} alt="image" width={120} height={120} />
//                 </div>
//                 <h3>AI/ML</h3>
//                 <p>
//                   Revolutionize operations with intelligent automation and
//                   predictive analytics.
//                 </p>

//                 <div className="shape">
//                   <Image src={rectangle} alt="image" width={230} height={226} />
//                 </div>
//               </div>
//             </div>

//             <div
//               className="col-lg-4 col-md-6 col-sm-12"
//               data-aos="fade-up"
//               data-aos-delay="200"
//               data-aos-duration="700"
//               data-aos-once="true"
//             >
//               <div className="single-services-box-item">
//                 <div className="icon">
//                   <Image src={icon2} alt="image" width={120} height={120} />
//                 </div>
//                 <h3>Python</h3>
//                 <p>
//                   Build robust and versatile solutions with this dynamic
//                   programming language.
//                 </p>

//                 <div className="shape">
//                   <Image src={rectangle} alt="image" width={230} height={226} />
//                 </div>
//               </div>
//             </div>

//             <div
//               className="col-lg-4 col-md-6 col-sm-12"
//               data-aos="fade-up"
//               data-aos-delay="300"
//               data-aos-duration="700"
//               data-aos-once="true"
//             >
//               <div className="single-services-box-item">
//                 <div className="icon">
//                   <Image src={icon3} alt="image" width={120} height={120} />
//                 </div>
//                 <h3>Java</h3>
//                 <p>
//                   Develop scalable and secure applications for diverse business
//                   needs.
//                 </p>

//                 <div className="shape">
//                   <Image src={rectangle} alt="image" width={230} height={226} />
//                 </div>
//               </div>
//             </div>

//             <div
//               className="col-lg-4 col-md-6 col-sm-12"
//               data-aos="fade-up"
//               data-aos-delay="400"
//               data-aos-duration="700"
//               data-aos-once="true"
//             >
//               <div className="single-services-box-item">
//                 <div className="icon">
//                   <Image src={icon4} alt="image" width={120} height={120} />
//                 </div>
//                 <h3>Cloud Platforms</h3>
//                 <p>
//                   Adopt cloud technologies to improve operational agility,
//                   scalability, and cost efficiency.
//                 </p>

//                 <div className="shape">
//                   <Image src={rectangle} alt="image" width={230} height={226} />
//                 </div>
//               </div>
//             </div>

//             <div
//               className="col-lg-4 col-md-6 col-sm-12"
//               data-aos="fade-up"
//               data-aos-delay="500"
//               data-aos-duration="700"
//               data-aos-once="true"
//             >
//               <div className="single-services-box-item">
//                 <div className="icon">
//                   <Image src={icon5} alt="image" width={120} height={120} />
//                 </div>
//                 <h3>AWS</h3>
//                 <p>
//                   Streamline your operations with Amazon Web Services' unmatched
//                   cloud capabilities.
//                 </p>

//                 <div className="shape">
//                   <Image src={rectangle} alt="image" width={230} height={226} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Technologies;


"use client";

import React from "react";
import Image from "next/image";

// Technology Icons
import icon1 from "/public/images/technologies/tech1.png";
import icon2 from "/public/images/technologies/tech2.png";
import icon3 from "/public/images/technologies/tech3.png";
import icon4 from "/public/images/technologies/tech4.png";
import icon5 from "/public/images/technologies/tech5.png";
import icon6 from "/public/images/services-image/Generative_ai.gif";
import icon7 from "/public/images/services-image/IOT_LOGO.gif";
import icon8 from "/public/images/technologies/Flutter.png"

interface TechnologiesProps {
  id?: string;
}

const Technologies: React.FC<TechnologiesProps> = ({ id }) => {
  const techData = [
    {
      icon: icon6,
      title: "Generative AI",
      desc: "Revolutionize operations with intelligent automation and predictive analytics.",
    },
    {
      icon: icon2,
      title: "Python",
      desc: "Build robust and versatile solutions with this dynamic programming language.",
    },
    {
      icon: icon3,
      title: "Java",
      desc: "Develop scalable and secure applications for diverse business needs.",
    },
    {
      icon: icon4,
      title: "Cloud Platforms",
      desc: "Adopt cloud technologies to improve operational agility, scalability, and cost efficiency.",
    },
    // {
    //   icon: icon5,
    //   title: "Flutter",
    //   desc: "Streamline your operations with Amazon Web Services' unmatched cloud capabilities.",
    // },
    {
  icon: icon8,
  title: "Flutter",
  desc: "Build beautiful, fast, and cross-platform mobile, web, and desktop applications from a single codebase using Flutter.",
},
{
  icon: icon7,
  title: "IoT",
  desc: "Connect and control smart devices seamlessly to automate operations, enhance efficiency, and enable real-time data insights with IoT solutions.",
}
  ];

  return (
    <>
      <div  id={id}  className="ml-services-area ptb-80 bg-eef6fd">
        <div className="container">
          <div className="section-title">
            <span className="sub-title">Our Stack</span>
            <h2>Technologies</h2>
            <div className="bar"></div>
            <p>
              Leverage cutting-edge technologies to accelerate innovation and
              achieve your business goals.
            </p>
          </div>

          <div className="row justify-content-center">
            {techData.map((tech, index) => (
              <div
                key={index}
                className="col-lg-4 col-md-6 col-sm-12"
                data-aos="fade-up"
                data-aos-delay={100 * (index + 1)}
                data-aos-duration="700"
                data-aos-once="true"
              >
                <div className="single-ml-services-box text-center">
                  <div className="image" style={{ width: "295px", height: "180px", margin: "0 auto" }}>
                    <Image
                      src={tech.icon}
                      alt={tech.title}
                      style={{ objectFit: "contain", width: "100%", height: "100%" }}
                    />
                  </div>
                  <h3>{tech.title}</h3>
                  <p>{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .ml-services-area {
            background-color: #eef6fd;
          }

          .section-title {
            text-align: center;
            margin-bottom: 40px;
          }

          .section-title .bar {
            width: 60px;
            height: 4px;
            background-color: #007bff;
            margin: 10px auto;
          }

          .single-ml-services-box {
            background: #ffffff;
            padding: 25px;
            margin-top: 30px;
            border-radius: 10px;
            transition: 0.3s ease;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
          }

          .single-ml-services-box:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
          }

          .single-ml-services-box h3 {
            font-size: 20px;
            font-weight: 600;
            margin-top: 20px;
          }

          .single-ml-services-box p {
            font-size: 15px;
            line-height: 1.6;
            color: #666;
            margin-top: 10px;
          }

          @media (max-width: 767px) {
            .single-ml-services-box {
              padding: 20px;
            }

            .single-ml-services-box h3 {
              font-size: 18px;
            }

            .single-ml-services-box p {
              font-size: 14px;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default Technologies;

