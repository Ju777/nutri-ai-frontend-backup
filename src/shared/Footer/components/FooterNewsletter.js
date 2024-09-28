import React from "react";

const FooterNewsletter = () => {
  return (
    <div id="footer-newsletter">
      <p>Inscrivez-vous à notre newsletter :</p>
      <form>
        <input
          type="email"
          name="email"
          placeholder="Entrez votre email"
          required
        />
        <button type="submit">S'abonner</button>
      </form>
    </div>
  );
};

export default FooterNewsletter;
