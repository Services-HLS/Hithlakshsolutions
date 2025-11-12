// "use client";

// import React from "react";
// import Link from "next/link";

// const Custom404Content = () => {
//   return (
//     <>
//       <div className="error-area">
//         <div className="d-table">
//           <div className="d-table-cell">
//             <div className="container">
//               <div className="error-content">
//                 <div className="notfound-404">
//                   <h1>Oops!</h1>
//                 </div>
//                 <h3>404 - Page not found</h3>
//                 <p>
//                   The page you are looking for might have been removed had its
//                   name changed or is temporarily unavailable.
//                 </p>

//                 <Link href="/" className="btn btn-primary" >
//                   Go to Homepage
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Custom404Content;

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Custom404Content = () => {
  // useEffect(() => {
  //   // Optional: Track 404 page views with Google Analytics
  //   if (typeof window !== "undefined" && window.gtag) {
  //     window.gtag("event", "404_error", {
  //       page_path: window.location.pathname,
  //       page_title: "404 Not Found",
  //     });
  //   }
  // }, []);

  return (
    <div className="error-area" style={{ padding: "80px 20px", textAlign: "center" }}>
      {/* Hidden SEO heading */}
      <h2 className="visually-hidden">
        404 Error – Page Not Found | Hithlaksh
      </h2>

      {/* Illustration */}
      <Image
        src="/images/404.png"
        alt="Page not found illustration"
        width={300}
        height={300}
        priority
      />

      {/* Visible content */}
      <div className="error-content mt-4">
        <h2 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Oops!</h2>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>404 - Page not found</h3>
        <p style={{ fontSize: "1.1rem", marginBottom: "30px" }}>
          The page you’re looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </p>

        <Link href="/" className="btn btn-primary">
          Go to Homepage
        </Link>

        <div className="mt-3">
          <p>
            Need help? Visit our <Link href="/contact">Contact Page</Link> or try the{" "}
            {/* <Link href="/search">Search</Link> to find what you need. */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Custom404Content;
