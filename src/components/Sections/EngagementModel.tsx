"use client";

import Image from "next/image";
import aboutImage from "/public/images/about4.png";
import Link from "next/link";
import React from "react";
const portfolio = [
  {
    image: "/images/product1.jpg",
    title: "Product One",
    description: "This is a brief description of Product One.",
    bullets: [
      "Feature 1: High quality",
      "Feature 2: Fast performance",
      "Feature 3: Long-lasting battery",
    ],
  },
  {
    image: "/images/product2.jpg",
    title: "Product Two",
    description: "This is a brief description of Product Two.",
    bullets: [
      "Feature A: User-friendly interface",
      "Feature B: Robust security features",
      "Feature C: Multi-device sync",
    ],
  },
  {
    image: "/images/product3.jpg",
    title: "Product Three",
    description: "This is a brief description of Product Three.",
    bullets: [
      "Feature X: Customizable settings",
      "Feature Y: High resolution display",
      "Feature Z: Affordable pricing",
    ],
  },
];

const EngagementModel = () => {
  return (
    <div className="team-area  pt-80">
      <div className="container">
        <div className="section-title">
          <h2>Engagement Model</h2>
          <div className="bar"></div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>

      <div className="pro-container pt-0">
        {portfolio.map((product, index) => {
          const isImageLeft = index % 2 === 0;
          return (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
              data-aos-duration="700"
              data-aos-once="true"
              className={`pro-product ${
                isImageLeft ? "pro-image-left" : "pro-image-right"
              } `}
            >
              <div className="pro-image-container">
                <Image
                  src={aboutImage}
                  alt={product.title}
                  className="pro-image"
                />
              </div>

              <div
                data-aos={`${isImageLeft ? "fade-left" : "fade-right"}`}
                data-aos-delay={100 * (index + 1)}
                data-aos-duration="700"
                data-aos-once="true"
                className="pro-text-container"
              >
                <h2 className="pro-title">{product.title}</h2>
                <p className="pro-description">{product.description}</p>
                <ul className="pro-bullet-list">
                  {product.bullets.map((bullet, idx) => (
                    <li key={idx} className="pro-bullet-item">
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link href="contact-us" className="theme-btn btn-style-one">
                  <span className="btn-title">
                    Contact Us <i className="icon icon-sm-arrow"></i>
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EngagementModel;
