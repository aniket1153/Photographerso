import React from "react";
import logo from "../assets/logo.svg";
import { Linkedin, Twitter, Instagram, Github } from "lucide-react";
import { Link } from "react-router-dom";
import "./footer.css"; // Import the custom CSS file
import facebook from "../assets/Facebook.svg";
import linkedIn from "../assets/Linkedin.svg";
import instagram from "../assets/Instagram.svg";
import pinterest from "../assets/pinterest.svg";
import twitter from "../assets/Twitter.svg";
import youtube from "../assets/Youtube.svg";

const socialLinks = [
  {
    path: "https://www.linkedin.com/company/theshutterstory/",
    icon: facebook,
  },
  {
    path: "https://www.instagram.com/wetheshutterstory/",
    icon: linkedIn,
  },
  {
    path: "https://github.com/hkirat/docker-roadmap",
    icon: instagram,
  },
  {
    path: "https://github.com/theshutterstory",
    icon: pinterest,
  },
  {
    path: "https://github.com/hkirat/docker-roadmap",
    icon: twitter,
  },
  {
    path: "https://github.com/theshutterstory",
    icon: youtube,
  },
];

const quickLinks01 = [
  {
    path: "/home",
    display: "Home",
  },
  {
    path: "/",
    display: "About Us",
  },
  {
    path: "/contactus",
    display: "Contact Us",
  },
  {
    path: "/",
    display: "Blog",
  },
];

const quickLinks02 = [
  {
    path: "/find-a-photographer",
    display: "Register - Photographer",
  },
  {
    path: "/",
    display: "Shutterstory for photographer",
  },
  {
    path: "/",
    display: "Contribute to project",
  },
];

const quickLinks03 = [
  {
    path: "/",
    display: "Donate",
  },
  {
    path: "/contact",
    display: "Privacy Policy",
  },
  {
    path: "/terms",
    display: "Terms",
  },
];

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <img className="" style={{ width: "60px" }} src={logo} alt="Logo" />
            <p className="footer-text">
              Copyright @{year}. The product by UncubeLabs. All Rights Reserved.
            </p>

            <div className="social-links">
              {socialLinks.map((link, index) => (
                <Link href={link.path} key={index}>
                  <img src={link.icon} alt="social icon" />
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <h2>Quick Links</h2>
            <ul>
              {quickLinks01.map((item, index) => (
                <li key={index}>
                  <Link href={item.path}>
                    <a>{item.display}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>I want to:</h2>
            <ul>
              {quickLinks02.map((item, index) => (
                <li key={index}>
                  <Link href={item.path}>
                    <a>{item.display}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>Support</h2>
            <ul>
              {quickLinks03.map((item, index) => (
                <li key={index}>
                  <Link href={item.path}>
                    <a>{item.display}</a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
