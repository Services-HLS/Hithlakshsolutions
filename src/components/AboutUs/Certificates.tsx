"use client";

import React from "react";
const images = [
  {
    src: "/images/certificate/hithlaksh_iso.png",
    title: "ISO 9001:2015",
    description:
      "Our ISO 9001:2015 certification reflects our commitment to maintaining a world-class quality management system. It ensures that our processes are streamlined, efficient, and continuously improving to meet customer expectations and regulatory requirements.",
  },
  {
    src: "/images/certificate/hithlaksh_startup.png",
    title: "Startup India Certificate",
    description:
      "Being recognized under the Startup India initiative is a testament to our innovative approach and entrepreneurial spirit. This certification empowers us with numerous benefits and support from the government to drive growth, innovation, and employment opportunities.",
  },
  {
    src: "/images/certificate/hithlaksh_msme.png",
    title: "Udyam Registration Certificate",
    description:
      "Our Udyam Registration Certificate establishes us as a recognized Micro, Small, or Medium Enterprise (MSME), enabling us to leverage various government schemes, subsidies, and financial assistance to foster business growth and sustainability.",
  },
];

const Certificates = () => {
  return (
    <div
      style={{ backgroundColor: "#e8f6ff" }}
      className="solutions-area ptb-80 "
    >
      <div className="container">
        <div className="section-title">
          <h2>Certificates</h2>
          <div className="bar"></div>
          <p>
            Explore our certifications that demonstrate our commitment to
            excellence, compliance, and industry standards.
          </p>
        </div>
      </div>

      <section className="certificate-section">
        <div className="certificate-row">
          {images.map((image, index) => (
            <figure
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
              data-aos-duration="700"
              data-aos-once="true"
              className="certificate-figure"
              key={index}
            >
              <img src={image.src} alt={image.title} />
              <div>
                <h3>
                  {image.title}
                  <span>{image.description}</span>
                  <a
                    href={image.src}
                    download={image.title.replace(/\s/g, "_") + ".png"}
                  >
                    Download
                  </a>
                </h3>
                <a href="#"></a>
              </div>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Certificates;
