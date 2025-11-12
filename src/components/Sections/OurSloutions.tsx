"use client";

import React from "react";
import Image from "next/image";
import { OurSolutionsSection } from "@/data/Sections/OurSolutions/OurSolutions";

// Shape Images
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";
import shape3 from "/public/images/shape3.svg";
import shape4 from "/public/images/shape4.svg";

interface OurSolutionsProps {
  id?: string;
}


const OurSloutions: React.FC<OurSolutionsProps> = ({ id }) => {
  return (
    <>
      <div id={id} className="ml-services-area ptb-80">
        <div className="container">
          <div className="section-title">
            <span className="sub-title">{OurSolutionsSection.subtitle}</span>
            <h2>{OurSolutionsSection.header}</h2>
            <div className="bar"></div>
            <p>{OurSolutionsSection.desc}</p>
          </div>

          <div className="row justify-content-center">
            {OurSolutionsSection.cards.map((card, cardIdx) => {
              return (
                <div
                  key={cardIdx}
                  className="col-lg-4 col-sm-6"
                  data-aos="fade-up"
                  data-aos-delay={100 * (cardIdx + 1)}
                  data-aos-duration="700"
                  data-aos-once="true"
                >
                  <div
                    style={{
                      // Set fixed height for all cards
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                    className="single-ml-services-box"
                  >
                    <div
                      style={{ width: "295px", height: "180px" }}
                      className="image"
                    >
                      <Image
                        src={card.cardImage}
                        alt="image"
                        style={{
                          objectFit: "contain",
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    </div>
                    <h3>{card.cardTitle}</h3>
                    <p  style={{
                      textAlign: "center",
                      maxHeight: "60px",
                      overflowY: "auto",
                      padding: "0 10px",
                      fontSize: "14px",
                      lineHeight: "1.4",}}>{card.cardDesc}</p>
                  </div>
                </div>
              );
            })}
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
        <div className="shape7">
          <Image src={shape4} alt="shape" width={21} height={20} />
        </div>
        <div className="shape8 rotateme">
          <Image src={shape2} alt="shape" width={22} height={22} />
        </div>
      </div>
    </>
  );
};

export default OurSloutions;
