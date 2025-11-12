"use client";

import React from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import PageBanner from "@/components/Common/PageBanner";
import ListCards from "@/components/Common/ListCards";
import { TechnologiesData } from "@/data/Technologies";

export default function TechnologiesPage() {
  return (
    <>
      <Navbar />

      <PageBanner pageTitle="Technologies" />

      <ListCards works={TechnologiesData} />

      <Footer />
    </>
  );
}
