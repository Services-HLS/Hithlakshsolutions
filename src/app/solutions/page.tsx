import React from "react";
import Footer from "../../components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import PageBanner from "@/components/Common/PageBanner";
import ListCards from "@/components/Common/ListCards";

import { SolutionData } from "@/data/Solutions";

export default function Page() {
  return (
    <>
      <Navbar />

      <PageBanner pageTitle="Solutions" />

      <ListCards works={SolutionData} />

      <Footer />
    </>
  );
}
