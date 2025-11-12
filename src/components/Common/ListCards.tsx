"use client";

import React from "react";
import Link from "next/link";
import * as Icon from "react-feather";
import Image, { StaticImageData } from "next/image";

// Shape Images
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";
import shape3 from "/public/images/shape3.svg";
import shape4 from "/public/images/shape4.svg";
import shape5 from "/public/images/shape5.png";

interface Work {
  imgLink: string;
  title: string;
  href: string;
  content: string;
}

interface ListofSolutionsProps {
  works: Work[];
}

const ListCards: React.FC<ListofSolutionsProps> = ({ works }) => {
    console.log("Works data:", works); 
  return (
    <>
      <div className="solutions-area ptb-80">
        <div className="container">
          <>
            <div className="works-area  pb-50">
              <div className="container">
                <div className="row justify-content-center">
                  {works?.map(({ imgLink, title, content }) => {
                    return (
                      <div className="col-lg-4 col-md-6" key={title}>
                        <div className="single-works">
                          <div
                            className="image-container"
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "300px", // Specify container height
                              width: "100%",
                            }}
                          >
                            <Image
                              src={imgLink}
                              alt="image"
                              width={500} 
                              height={300} 
                              style={{
                                objectFit: "contain",
                                width: "70%",
                                height: "70%",
                                alignItems: "center",
                              }}
                            />
                          </div>

                          <div className="works-content">
                            <h3>
                              <p className="works-para-title">{title}</p>
                            </h3>
                            <p  className="works-para-desc">{content}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Shape Images */}
              <div className="shape8 rotateme">
                <Image src={shape2} alt="shape" width={22} height={22} />
              </div>
              <div className="shape2 rotateme">
                <Image src={shape2} alt="shape" width={22} height={22} />
              </div>
              <div className="shape7">
                <Image src={shape4} alt="shape" width={21} height={20} />
              </div>
              <div className="shape4">
                <Image src={shape4} alt="shape" width={21} height={20} />
              </div>
            </div>

            <style jsx>{`
              .image-container {
                position: relative;
                width: 100%;
                height: 350px; /* Fixed height for all images */
                overflow: hidden;
              }

              .single-works img {
                object-fit: cover;
                width: 100%;
                height: 100%;
              }
                .works-para-desc{
    overflow-y: auto;
    max-height: 80px; /* Adjust this value as needed */
   flex-grow: 1;
  }
            `}</style>
          </>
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

export default ListCards;
