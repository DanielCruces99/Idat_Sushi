import React from "react";
import "./General.css";
import "./Hero.css";
import "./Presentacion.css";
import "./Platos.css";
import "./Sabores.css";
import "./Fondos.css";
import { Link } from "react-router-dom";

// importa tus imágenes desde assets
import sushiImg from "./assets/FONDO_DE_DESCRIPCION.jpg";
import tempuraImg from "./assets/TEMPURA.jpg";
import makiImg from "./assets/MAKIS.jpg";
import ramenImg from "./assets/RAMEN.jpg";
import teaImg from "./assets/TE_DE_JAZMIN.jpg";
import primdiv from "./assets/fondo_de_pagina.jpg";


export const Inicio = () => {
  return (
    <>
      {/* HERO */}
      <div className="hero">
        <img src={primdiv} className="hero-img" alt="Sushi" />

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">
            UN VIAJE A ASIA EN CADA BOCADO
          </h1>
        </div>

        <div className="hero-bar">
          <a href="/reservar">HAZ TU RESERVA</a>
          <a href="/contacto">DUDAS / CONSULTAS</a>
        </div>
      </div>

      {/* PRESENTACIÓN */}
      <section className="presentacion">
        <div className="presentacion-texto">
          <h2>IDAT ASIAN FOOD</h2>

          <p>
            Descubre el auténtico sabor de Asia en cada plato.
            🥢Una experiencia gastronómica donde la tradición oriental se fusiona con técnicas modernas para ofrecer aromas intensos, 
            ingredientes frescos y presentaciones cuidadosamente elaboradas. Desde exquisitos rolls hasta salteados al wok llenos de sabor, 
            cada bocado es un viaje que despierta los sentidos y celebra la riqueza de la cocina asiática.
          </p>

          <Link to="/carta" className="btn">VER CARTA</Link>
        </div>

        <div className="presentacion-img">
          <img src={sushiImg} alt="Sushi" />
        </div>
      </section>

      {/* PLATOS */}
      <section className="platos">
        <h2>¿Qué se come en Idat Asian Food?</h2>
        
        <p className="platos-desc">
          En nuestro restaurante disfrutarás lo mejor de la cocina asiática: sushi fresco, rolls especiales, arroces salteados al wok, noodles llenos de sabor, 
          sopas tradicionales y una variedad de platos preparados con especias, salsas y técnicas auténticas del Oriente. Cada receta combina tradición, 
          frescura y una presentación que despierta todos los sentidos.
        </p>

        <div className="platos-grid">
          <div className="plato">
            <img src={tempuraImg} alt="Tempura" />  
            <p>TEMPURA</p>
          </div>

          <div className="plato">
            <img src={makiImg} alt="Makis" />
            <p>MAKIS</p>
          </div>

          <div className="plato">
            <img src={ramenImg} alt="Ramen" />
            <p>RAMEN</p>
          </div>
        </div>
      </section>

      {/* SABORES */}
      <section className="sabores">
        <div className="sabores-img">
          <img src={teaImg} alt="Té asiático" />
        </div>

        <div className="sabores-texto">
          <h2>Sabores que refrescan</h2>

          <p>
            Déjate envolver por una selección de sabores ligeros y vibrantes inspirados en la frescura de Asia. 
            Desde rolls delicados y ensaladas crujientes hasta bebidas tradicionales y combinaciones cítricas, 
            cada opción está pensada para refrescar el paladar y equilibrar cada bocado con aromas naturales, 
            ingredientes frescos y ese toque oriental inconfundible.
          </p>

          <Link to="/carta" className="btn">VER CARTA</Link>
        </div>
      </section>
    </>
  );
};
