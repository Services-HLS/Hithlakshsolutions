"use client";

import React from "react";
import Link from "next/link";
import * as Icon from "react-feather";
import Image from "next/image";
import { WhatWeOfferSection } from "@/data/Sections/WhatWeOffer/WhatWeOfferSection";

// Shape Images
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";
import shape3 from "/public/images/shape3.svg";
import shape4 from "/public/images/shape4.svg";
import shape5 from "/public/images/shape5.png";

interface WhatWeOfferProps {
  id?: string;
}


const WhatWeOffer: React.FC<WhatWeOfferProps> = ({ id }) => {
  return (
    <>
      <div id={id}  className="solutions-area ptb-80">
        <div className="container">
          <div className="section-title">
            <span className="sub-title">{WhatWeOfferSection.subtitle}</span>
            <h2>{WhatWeOfferSection.header}</h2>
            <div className="bar"></div>
            <p>{WhatWeOfferSection.desc}</p>
          </div>

          <div className="row justify-content-center">
            {WhatWeOfferSection.cards.map((card, index) => (
              <div
                key={index}
                className="col-lg-3 col-sm-6 col-md-6"
                data-aos="fade-up"
                data-aos-delay={100 * (index + 1)} // Increment delay for each card
                data-aos-duration="700"
                data-aos-once="true"
              >
                <div className="single-solutions-box">
                  <div className="icon">
                    <Image
                      src={card.cardImage}
                      alt={card.cardTitle}
                      width={60}
                      height={60}
                    />
                  </div>
                  <h3>
                    <Link href="/services/service-details/">
                      {card.cardTitle}
                    </Link>
                  </h3>
                  <p>{card.cardDesc}</p>
                  {/* <Link
                    href="/services/service-details/"
                    className="learn-more-btn"
                  >
                    <Icon.PlusCircle /> Learn More
                  </Link> */}
                </div>
              </div>
            ))}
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
    </>
  );
};

export default WhatWeOffer;
