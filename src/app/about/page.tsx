import React from "react";
import Navbar from "../../components/Layout/Navbar";
import Footer from "../../components/Layout/Footer";
import PageBanner from "../../components/Common/PageBanner";
import AboutUsContent1 from "../../components/AboutUs/AboutUsContent1";
import Certificates from "@/components/AboutUs/Certificates";
import EngagementModel from "@/components/Sections/EngagementModel";
import Partnerships from "@/components/AboutUs/Partnerships";

export default function Page() {
  return (
    <>
      <Navbar />

      <PageBanner pageTitle="About Us" />

      <AboutUsContent1 />

      {/* <Certificates /> */}

      {/* <EngagementModel /> */}

      {/* <Partnerships /> */}

      <Footer />
    </>
  );
}
