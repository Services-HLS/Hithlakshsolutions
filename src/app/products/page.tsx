import React from "react";
import Footer from "../../components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import PageBanner from "@/components/Common/PageBanner";
import ListCardProducts from "@/components/Common/ListCardProducts";
import { ProjectData } from "@/data/Products";

export default function Page() {
  return (
    <>
      <Navbar />

      <PageBanner pageTitle="Products" />

      <ListCardProducts works={ProjectData} />

      <Footer />
    </>
  );
}
// 'use client';
// import React, { useState } from "react";
// import Footer from "../../components/Layout/Footer";
// import Navbar from "@/components/Layout/Navbar";
// import PageBanner from "@/components/Common/PageBanner";
// import ListCards from "@/components/Common/ListCards";
// import { ProjectData } from "@/data/Products";
// import OurProduct from "@/components/Sections/OurProducts";

// export default function Page() {
//    const [modalOpen, setModalOpen] = useState(false);
//   return (
//     <>
//    {!modalOpen && <Navbar />}

//       <PageBanner pageTitle="Products" />

//       <OurProduct setModalOpen={setModalOpen} />

//       {!modalOpen && <Footer />}
//     </>
//   );
// }
