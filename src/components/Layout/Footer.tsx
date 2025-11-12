




"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "react-feather";

import logo from "/public/images/Logo.svg";
import map from "/public/images/map.png";

// Shape Images
import shape1 from "/public/images/shape1.png";
import shape2 from "/public/images/shape2.svg";

import isoLogo from '/public/images/iso.jpg';
import msmeLogo from '/public/images/Msme.png';
import startupLogo from '/public/images/Startup.png';

import "./Footer.css"; // ✅ External CSS

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
    { href: "/technologies", label: "Technologies" },
    { href: "/solutions", label: "Solutions" },
    { href: "/", label: "Domains", section: "domains" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const contactInfo = [
    {
      icon: <Icon.MapPin />,
      text: "19-12-1/121, Kesavayanagunta, Tirupati, Andhra Pradesh – 517501",
    },
    {
      icon: <Icon.MapPin />,
      text: "238 Fleetwood Dr Oshawa, L1k3E7, Ontario, Canada",
    },
    {
      icon: <Icon.Mail />,
      text: "Email: ",
      link: "mailto:services@hithlakshsolutions.com",
      linkText: "services@hithlakshsolutions.com",
    },
    {
      icon: <Icon.PhoneCall />,
      text: "Phone: ",
      link: "tel:+917795791587",
      linkText: "+(91) 77957 91587",
    },
  ];

  const socialLinks = [
    {
      href: "https://www.facebook.com/profile.php?id=61572135762205",
      icon: <Icon.Facebook />,
      className: "facebook",
    },
    {
      href: "https://x.com/hithlaksh",
      icon: <Icon.Twitter />,
      className: "twitter",
    },
    {
      href: "https://www.instagram.com/hitlaksh?igsh=MXF4c2xubWliNGFuNQ%3D%3D&utm_source=qr",
      icon: <Icon.Instagram />,
      className: "instagram",
    },
    {
      href: "https://youtube.com/@hithlaksh_solutions?feature=shared",
      icon: <Icon.Youtube />,
      className: "youtube",
    },
  ];

  return (
    <footer className="footer-area bg-f7fafd">
      <div className="container">
        <div className="row">
          {/* Logo and Description */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-in"
            data-aos-delay="100"
            data-aos-duration="700"
            data-aos-once="true"
          >
             <div className="single-footer-widget">
              <div className="logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Link href="/" className="footer-logo-link">
                  <Image src={logo} alt="logo" width={50} height={50} />
                  <div className="footer-logo-text-block" style={{ textAlign: 'center' }}>
                    <p className="footer-logo-name">Hithlaksh Solutions</p>
                    <p className="footer-logo-tagline">
					Transforming Ideas into Reality
					</p>
													 
						
                  </div>
                </Link>
                <div
                  className="footer-logo-certifications"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px', // Increased gap for spacing
                    marginTop: '8px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <Image src={startupLogo} alt="Startup" width={80} height={80} />
                    <span style={{ fontSize: '9px', marginTop: '3px', display: 'block' }}>Startup Certified</span>
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <Image src={msmeLogo} alt="MSME Registered" width={75} height={75} />
                    <span style={{ fontSize: '9px', marginTop: '4px', display: 'block' }}>MSME Registered</span>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <Image src={isoLogo} alt="ISO Certified" width={40} height={40} />
                    <span style={{ fontSize: '9px', marginTop: '4px', display: 'block' }}>ISO Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-in"
            data-aos-delay="200"
            data-aos-duration="700"
            data-aos-once="true"
          >
            <div className="single-footer-widget ps-5">
              <h3>Quick Links</h3>
              <ul className="list">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Empty Column (Support Links placeholder) */}
          <div
            className="col-lg-2 col-md-6"
            data-aos="fade-in"
            data-aos-delay="300"
            data-aos-duration="700"
            data-aos-once="true"
          >
            <div className="single-footer-widget">
              <h3>Forums</h3>
              <ul className="list">
                <li>
                  <Link href="https://blog.hithlakshsolutions.com" legacyBehavior>
                    <a target="_blank" rel="noopener noreferrer">Blogs</a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div
            className="col-lg-4 col-md-6"
            data-aos="fade-in"
            data-aos-delay="400"
            data-aos-duration="700"
            data-aos-once="true"
          >
            <div className="single-footer-widget">
              <h3>Address</h3>
              <ul className="footer-contact-info">
                {contactInfo.map((info, index) => (
                  <li key={index}>
                    {info.icon} {info.text}
                    {info.link && <a href={info.link}>{info.linkText}</a>}
                  </li>
                ))}
              </ul>

              <ul className="social-links">
                {socialLinks.map((social, index) => (
                  <li key={index}>
                    <a
                      href={social.href}
                      className={social.className}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="col-lg-12 col-md-12">
            <div className="copyright-area">
              <p>
                Copyright &copy; 2024 Hithlaksh. All rights reserved by
                Hithlaksh Solutions Pvt Ltd.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Image src={map} className="map" alt="map" width={910} height={443} />

      {/* Shape Images */}
      <div className="shape1">
        <Image src={shape1} alt="shape" width={202} height={202} />
      </div>
      <div className="shape8 rotateme">
        <Image src={shape2} alt="shape" width={22} height={22} />
      </div>
    </footer>
  );
};

export default Footer;
