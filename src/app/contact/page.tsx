

"use client";

import React, { useRef } from "react";
import Navbar from "../../components/Layout/Navbar";
import Footer from "../../components/Layout/Footer";
import PageBanner from "../../components/Common/PageBanner";
import ContactInfo from "../../components/Contact/ContactInfo";
import GoogleMap from "../../components/Contact/GoogleMap";
import ContactForm from "../../components/Contact/ContactForm";
import WhatsAppButton from "@/components/Layout/WhatsAppButton";

export default function Page() {
  const contactFormRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    contactFormRef.current?.classList.add("highlight");
    contactFormRef.current?.scrollIntoView({ 
      behavior: "smooth" 
    });
    setTimeout(() => {
      contactFormRef.current?.classList.remove("highlight");
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <PageBanner pageTitle="Contact Us" />

      <ContactInfo scrollToForm={scrollToForm} />

      <GoogleMap />

      <div ref={contactFormRef}>
        <ContactForm />
      </div>

      <WhatsAppButton />

      <Footer />
    </>
  );
}
