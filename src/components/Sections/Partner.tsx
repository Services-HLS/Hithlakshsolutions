"use client";

import React from "react";
import { PartnerSection } from "@/data/Partner/PartnerSection";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const Partner: React.FC = () => {
  return (
    <>
      <div
        style={{
          backgroundColor: "#e8f6ff",
        }}
        className="mt-md-n500 "
      >
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h2
                style={{ fontSize: "30px", fontWeight: "400" }}
                className="fs-2 text-center"
              >
                These leading companies collaborated with Hithlaksh
              </h2>
              <h3
                style={{ fontWeight: "500" }}
                className="fs-1 tracking-wide text-center"
              >
                Move up to a new league of enterprise performance
              </h3>
            </div>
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
                            gradientColor="#e8f6ff"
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
                            gradientColor="#e8f6ff"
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

export default Partner;
