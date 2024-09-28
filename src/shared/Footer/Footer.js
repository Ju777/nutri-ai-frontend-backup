import React from "react";
import FooterContact from "./components/FooterContact";
import FooterSocial from "./components/FooterSocial";
import FooterLinks from "./components/FooterLinks";
import FooterLegals from "./components/FooterLegals";
import FooterNewsletter from "./components/FooterNewsletter";
import FooterSitemap from "./components/FooterSitemap";
import FooterCertifications from "./components/FooterCertifications";
import FooterTeamContact from "./components/FooterTeamContact";
import FooterDevContact from "./components/FooterDevContact";

const Footer = () => {
  return (
    <footer>
      <div id="footer">
        <FooterContact />
        <FooterSocial />
        <FooterLinks />
        <FooterLegals />
        <FooterNewsletter />
        <FooterSitemap />
        <FooterCertifications />
        <FooterTeamContact />
        <FooterDevContact />
      </div>
    </footer>
  );
};

export default Footer;
