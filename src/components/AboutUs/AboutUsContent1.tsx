

"use client";

import React from "react";
import Image from "next/image";
import OurMissionIcon from "/public/images/OurMission.svg";
import OurVisionIcon from "/public/images/OurVision.svg";
import aboutImg from "/public/images/About_us.gif";

const AboutUsContent1 = () => {
  // const textStyle = { color: "#000" };

  return (
    <>
      <div className="about-area textStyle ptb-80" >
        <div className="container">
          {/* Image and Text Side by Side */}
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="about-image" 
              // style={{ display: "flex", justifyContent: "center" }}
              >
                <Image
                  src={aboutImg}
                  alt="About Us"
                  width={450}
                  height={350}
                 
                />
              </div>
            </div>

            <div className="col-lg-6 col-md-12">
              <div className="about-content textStyle" >
                <div className="section-title textStyle" >
                  <h2 className="textStyle">About the company</h2>
                  <div className="bar" 
                 
                  ></div>
                  <div className="about-content-text textStyle" >
                    <p className="mb-3 textStyle" >
                      At Hithlaksh Solutions, we solve your toughest business problems with custom IT solutions, innovative enterprise products, and dedicated technology services—all tailored to address your unique challenges and streamline your organization's growth.
                    </p>
                    <p className="mb-3 textStyle" >
                      Whether you need to enhance operational efficiency, modernize legacy workflows, or harness the power of AI and data analytics for smart decision-making, we deliver targeted technology you can trust.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What We Offer comes directly below */}
          <div className="row mt-5 textStyle" >
            <div className="col-12">
              <div className="about-content-text textStyle" >
                <h4 className="mt-4 mb-3 font-semibold textStyle" >What We Offer: Products & Services</h4>

                <h5 className="mt-3 mb-2 font-medium textStyle" >Our Products:</h5>
                <ul className="mb-4 pl-5 list-disc textStyle" >
                  <li className="mb-2"><strong>Payment Management Suite:</strong> Comprehensive platforms for mining and non-mining building registrations, ensuring compliance and transparency.</li>
                  <li className="mb-2"><strong>E-commerce Engine:</strong> Localized marketplaces with dynamic pricing, auction features, bulk deals, and real-time rewards to boost customer engagement.</li>
                  <li className="mb-2"><strong>InsightAI:</strong> An AI-powered analytics and business intelligence tool—turning raw data into dashboards, predictions, and actionable insights.</li>
                  <li className="mb-2"><strong>SmartDocs:</strong> Secure document management with version control, departmental access, and seamless integration.</li>
                  <li className="mb-2"><strong>Property360:</strong> End-to-end property management covering bookings, tenancy, billing, and in-depth analytics.</li>
                  <li className="mb-2"><strong>Offline Smart Ticketing:</strong> Digitized ticketing solution operable even without internet access.</li>
                  <li className="mb-2"><strong>Auction Tracker:</strong> Platform for transparent post-auction processes and revenue tracking.</li>
                </ul>

                <h5 className="mt-3 mb-2 font-medium textStyle" >Our Services:</h5>
                <ul className="mb-4 pl-5 list-disc textStyle" >
                  <li className="mb-2"><strong>Custom Web & Mobile Application Development:</strong> Using Flutter, React, Python, and more.</li>
                  <li className="mb-2"><strong>AI and Machine Learning Integration:</strong> Building predictive and automated features with advanced models (e.g., Gemini AI, NLP).</li>
                  <li className="mb-2"><strong>Cloud Migration & IoT Integration:</strong> Deploying on AWS, Azure, Google Cloud, and connecting smart devices for real-time insights.</li>
                  <li className="mb-2"><strong>Process Automation & Optimization:</strong> Automate repetitive tasks, optimize workflows, and improve productivity.</li>
                  <li className="mb-2"><strong>Consulting and Technology Strategy:</strong> End-to-end support from business analysis to digital transformation and IT modernization.</li>
                </ul>

                <h4 className="mt-4 mb-3 font-semibold textStyle" >Powered By Modern Technologies</h4>
                <p className="mb-3 textStyle" >
                  We leverage:
                </p>
                <ul className="mb-4 pl-5 list-disc textStyle" >
                  <li className="mb-2"><strong>Programming languages:</strong> Python, Flutter, Node.js, React</li>
                  <li className="mb-2"><strong>Cloud & DevOps:</strong> AWS, Azure, Google Cloud, Kubernetes, Docker</li>
                  <li className="mb-2"><strong>AI/ML:</strong> NLP, RAG, Gemini AI, data analytics platforms</li>
                  <li className="mb-2"><strong>Security:</strong> Enterprise-grade document and access management</li>
                </ul>

                <h4 className="mt-4 mb-3 font-semibold textStyle" >Expertise That Drives Results</h4>
                <p className="mb-3 textStyle" >
                  Krishna Chaitanya, founder & CEO, brings hands-on leadership from GE and Accenture—global leaders in technology and enterprise services. His background in delivering scalable solutions, cloud transformation, and AI-driven applications ensures clients receive world-class, future-ready technology that drives real business value.
                </p>

                <h4 className="mt-4 mb-3 font-semibold textStyle" >Why Hithlaksh Solutions?</h4>
                <ul className="mb-4 pl-5 list-disc textStyle" >
                  <li className="mb-2">Business-first, results-driven approach</li>
                  <li className="mb-2">Agile, scalable software products and IT solutions for multiple domains</li>
                  <li className="mb-2">Reliable, innovative partner in your digital transformation journey</li>
                  <li className="mb-2">From product ideation to deployment and ongoing support—we're with you at every stage</li>
                </ul>

                <p className="mb-3 textStyle" >
                  Let Hithlaksh Solutions take care of your business pain points with technology that's built for you. Rely on our expertise, trust our solutions, and experience the difference world-class IT products and services can make.
                </p>
              </div>
            </div>
          </div>

          {/* Mission and Vision */}
          <div className="about-inner-area textStyle" >
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="about-text textStyle">
                  <div className="about-text-submodal">
                    <div className="about-image-container">
                      <Image
                        className="about-text-image"
                        alt="Our Mission"
                        src={OurMissionIcon}
                      />
                    </div>
                    <h3 className="textStyle">Our Mission</h3>
                  </div>
                  <ul className="textStyle">
                    <li>To deliver value-driven products and services.</li>
                    <li>
                      To transform business operations with tailored <b>Process Automation</b> and <b>Technology Integration</b>.
                    </li>
                    <li>To provide reliable, scalable, and customer-centric solutions.</li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="about-text textStyle">
                  <div className="about-text-submodal">
                    <div className="about-image-container">
                      <Image
                        className="about-text-image"
                        alt="Our Vision"
                        src={OurVisionIcon}
                      />
                    </div>
                    <h3 className="textStyle">Our Vision</h3>
                  </div>
                  <p className="textStyle">
                    To become a global leader in providing technology-driven solutions, enabling businesses to achieve sustainable growth and innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUsContent1;
