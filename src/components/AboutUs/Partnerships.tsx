"use client";

import React from "react";
import { PartnerSection } from "@/data/Partner/PartnerSection";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const Partnerships: React.FC = () => {
  return (
    <>
      <div className="bg-f9f6f6 pt-80">
        <div className="container">
          <div className="section-title mb-0">
            <h2>Partnership </h2>
            <div className="bar"></div>
            <p>
              Collaboration is at the core of our success. Discover our trusted
              business partnerships that enable us to deliver exceptional value
              and innovative solutions, fostering long-term growth and mutual
              success.
            </p>
          </div>
          <div className="row">
            <div className="mt-5 mb-5 col-md-12">
              <div className="d-none d-md-block">
                <div className="Partners_partnersLogo___rQxj  row">
                  <div className="col-md-12">
                    <div className=" marquee-container">
                      <div className="overlay"></div>
                      <div className="marquee">
                        <ul className="list-inline">
                          <Marquee
                            pauseOnHover={true}
                            gradient={true}
                            gradientColor="#f9f6f6"
                          >
                            {PartnerSection.MarQueeFirstSection.map(
                              (marqeeLogo, marqeeIndx) => {
                                return (
                                  <li
                                    key={marqeeIndx}
                                    className="list-inline-item"
                                  >
                                    <a
                                      target="_blank"
                                      aria-hidden="true"
                                      href="#"
                                    >
                                      <span>
                                        <Image
                                          width={190}
                                          height={110}
                                          style={{
                                            width: "190px",
                                            height: "110px",
                                            objectFit: "contain",
                                          }}
                                          alt="Example"
                                          src={marqeeLogo}
                                        />
                                      </span>
                                    </a>
                                  </li>
                                );
                              }
                            )}
                          </Marquee>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="Partners_partnersLogo___rQxj row">
                  <div className="col-md-12">
                    <div className=" marquee-container">
                      <div className="overlay"></div>
                      <div className="marquee">
                        <ul className="list-inline">
                          <Marquee
                            direction={"right"}
                            pauseOnHover={true}
                            gradient={true}
                            gradientColor="#f9f6f6"
                          >
                            {PartnerSection.MarQueeFirstSection.map(
                              (marqeeLogo, marqeeIndx) => {
                                return (
                                  <li
                                    key={marqeeIndx}
                                    className="list-inline-item"
                                  >
                                    <a
                                      target="_blank"
                                      aria-hidden="true"
                                      href="#"
                                    >
                                      <span>
                                        <Image
                                          width={190}
                                          height={110}
                                          style={{
                                            objectFit: "contain",
                                          }}
                                          alt="Example"
                                          src={marqeeLogo}
                                        />
                                      </span>
                                    </a>
                                  </li>
                                );
                              }
                            )}
                          </Marquee>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-md-none">
                <div className="row">
                  {PartnerSection.MarQueeFirstSection.map(
                    (marqeeLogo, marqeeIndx) => {
                      return (
                        <div key={marqeeIndx} className="col-6">
                          <div className="Partners_partnerLogoXs__L0VEJ">
                            <a target="_blank" aria-hidden="true" href="#">
                              <span>
                                <Image
                                  alt="..."
                                  src={marqeeLogo}
                                  width={1200}
                                  height={100}
                                  decoding="async"
                                  data-nimg="fill"
                                  sizes="100vw"
                                />
                              </span>
                            </a>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Partnerships;
