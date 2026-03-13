import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <nav className="footer-nav">
          <Link to="/">INICIO</Link>
          <Link to="/restaurante">RESTAURANTE</Link>
          <Link to="/contacto">CONTACTOS</Link>
          <Link to="/reservar">RESERVA TU MESA</Link>
        </nav>

        <div className="footer-social">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>

          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>

          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaXTwitter />
          </a>

          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
            <FaTiktok />
          </a>
        </div>

        <h2 className="footer-title">
        Vive el sabor de Asia en cada bocado
        </h2>

        <p className="footer-description">
          Cada plato que servimos está preparado con pasión, respeto por la tradición y el deseo de llevarte a un viaje por los auténticos sabores de Asia. 
          Te esperamos para seguir compartiendo momentos, aromas y sabores que despiertan los sentidos.
        </p>

      </div>

      <div className="footer-bottom">
      IDAT ASIAN FOOD © 2026 - 2026 RESTAURANT IN ASIA
      </div>

    </footer>
  )
}
