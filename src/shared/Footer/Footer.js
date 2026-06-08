import React from "react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="border-t border-green-900/10 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* LEFT */}
        <div className="text-sm text-gray-500">
          © {new Date().getFullYear()} - Tous droits réservés
        </div>

        {/* CENTER */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/contact")}
            className="text-sm text-green-900 hover:text-green-700 transition"
          >
            Contact
          </button>

          <button
            onClick={() => navigate("/cgu")}
            className="text-sm text-green-900 hover:text-green-700 transition"
          >
            CGU
          </button>

          <button
            onClick={() => navigate("/privacy-policy")}
            className="text-sm text-green-900 hover:text-green-700 transition"
          >
            Confidentialité
          </button>
        </div>

        {/* RIGHT (optionnel zone future) */}
        <div className="text-sm text-gray-400">Nutri App</div>
      </div>
    </footer>
  );
};

export default Footer;
