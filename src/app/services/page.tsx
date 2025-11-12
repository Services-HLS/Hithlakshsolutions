import React from "react";
import Navbar from "../../components/Layout/Navbar";
import Footer from "../../components/Layout/Footer";
import PageBanner from "../../components/Common/PageBanner";
import ListCards from "@/components/Common/ListCards";
import { ServicesData } from "@/data/Services";

export default function Page() {
  return (
    <>
      <Navbar />

      <PageBanner pageTitle="Services" />

      <ListCards works={ServicesData} />

      <Footer />
    </>
  );
}
