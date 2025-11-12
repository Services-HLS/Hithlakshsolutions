"use client";

import Image from "next/image";
import React from "react";
import * as Icon from "react-feather";


interface ContactInfoProps {
  scrollToForm?: () => void; // Add this prop
}


const ContactInfo : React.FC<ContactInfoProps> = ({ scrollToForm }) =>{
  
  return (
    <>
      <div className="contact-info-area ptb-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-6">
              {/* <div className="contact-info-box"> */}
                <div 
                className="contact-info-box"
                onClick={scrollToForm} // Add click handler
                style={{ cursor: "pointer" }} // Optional: Change cursor to pointer
              >
                <div className="icon" style={{ paddingRight: "10px" }}>
                  <Icon.Mail />
                </div>
                <h3>Mail Here</h3>
                <p>
                  <a href="mailto:services@hithlakshsolutions.com">
                    services@hithlakshsolutions.com
                  </a>
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="contact-info-box">
                <div className="icon">
                  <Icon.MapPin />
                </div>
                <h3>Visit Here</h3>
                <div className="address-container">
                  <div className="address-icon">
                    <Icon.MapPin />
                  </div>
                  <div className="address-text">
                    <p>
                      19-12-1/121, Kesavayanagunta, Tirupati, Andhra Pradesh -
                      517501
                    </p>
                  </div>
                </div>
                <div className="secondary-address-container">
                  <div className="flag-icon-container">
                    <Image
                      src="/images/canada_flag.png"
                      width={24}
                      height={24}
                      alt="Canada Flag"
                    />
                  </div>
                  <div className="address-subtext">
                    <p>238 Fleetwood Dr Oshawa, L1k3E7, Ontario, Canada</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="contact-info-box">
                <div className="icon">
                  <Icon.Phone />
                </div>
                <h3>Call Here</h3>
                <p>
                  <a href="tel:+917795791587">+(91) 77957 91587</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
