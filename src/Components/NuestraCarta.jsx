import React from "react";
import "./FondoCarta.css";
import fondo1 from "./assets/FONDO_DE_CARTA_2.jpg";
import fondo2 from "./assets/FONDO_DE_CARTA_3.jpg";

export const NuestraCarta = () => {
  return (
    <div className="carta-container">

      {/* FONDOS */}
      <div className="fondos">
        <img src={fondo1} alt="Fondo carta restaurante"/>
        <img src={fondo2} alt="Fondo carta restaurante"/>
      </div>

      {/* CONTENIDO */}
      <div className="menu">

        <h1 className="seccion">DIM SUM Y MÁS</h1>

        <div className="menu-grid">

            <div className="plato">
            <h3>SIU MAI DE WAGYU & FOIE GRAS</h3>
            <span>(4u)</span>
            </div>

            <div className="plato">
            <h3>SIU MAI DE LANGOSTINOS AL CURRY</h3>
            <p>Tartare de conchas & tobikko (4u)</p>
            </div>

            <div className="plato">
            <h3>SIU MAI DE WAGYU, TRUFA & MONTADITO DE HUEVO</h3>
            <span>(4u)</span>
            </div>

            <div className="plato">
            <h3>SIU MAI SURF & TURF</h3>
            <p>Entraña / Langostino / Blue cheese & Pecanas</p>
            </div>

            <div className="plato">
            <h3>SIU MAI DE LOMO ANGUS</h3>
            <p>Cebollas caramelizadas / Salsa Bearnesa (4u)</p>
            </div>

            <div className="plato">
            <h3>PUMPKIN PUFFS DE PATO</h3>
            <p>Calabacitas semi-crocantes “Sam Siu Koc” (3u)</p>
            </div>

            <div className="plato">
            <h3>SPRING ROLLS DE LOMO SALTADO</h3>
            <p>Salsa Thai y Wah Yiem</p>
            </div>

            <div className="plato">
            <h3>BLACK JA KAO DE LANGOSTINOS & SALMÓN</h3>
            <p>Bisqué de Langosta (4u)</p>
            </div>

            <div className="plato">
            <h3>SPRING ROLLS DE PATO</h3>
            <p>Salsa Hoisín / Thai Sweet & Sour</p>
            </div>

            <div className="plato">
            <h3>MIN PAOS DE HONGOS TRUFADOS</h3>
            <p>Queso crema y crumble de hongos (3u)</p>
            </div>

            <div className="plato">
            <h3>MIN PAO DE PULLED PORK</h3>
            <p>Hoisin / Cream Cheese (3u)</p>
            </div>

            <div className="plato">
            <h3>DUMPLINGS DE ASADO DE TIRA</h3>
            <p>Cebolla caramelizada / Queso crema (4u)</p>
            </div>

            <div className="plato">
            <h3>SHI-NUA “COC CHAI” COMBO</h3>
            <p>Pato / Pollo / Langostinos spicy / Mix verduras (8u)</p>
            </div>

            <div className="plato">
            <h3>OPEN WANTAN</h3>
            <p>
                Lomito saltado Angus / Verduritas al wok<br/>
                Tartare de salmón / Palta / Miel de tamarindo<br/>
                Entraña Angus / Chimichurri picante / Champiñones
            </p>
            </div>

            <div className="plato">
            <h3>BAO SLIDERS</h3>
            <p>
                Pato asado / Nabo encurtido / Berry hoisin<br/>
                Kobe burgers / Cheddar / Spicy mayo<br/>
                Cerdo Cha Siu / Estilo butifarra china
            </p>
            </div>

            <div className="plato">
            <h3>SIU KAO FRIED DUMPLINGS</h3>
            <p>Empanaditas fritas de langostino y cerdo (6u)</p>
            </div>

            <div className="plato">
            <h3>VEGGIE SPRING ROLLS</h3>
            <p>Verduras / Lemon Kai / Thai Sweet & Sour</p>
            </div>

        </div>



        <h1 className="seccion">ENTRADAS</h1>

        <div className="menu-grid">

            <div className="plato">
            <h3>LETTUCE WRAPS DE POLLO</h3>
            <p>Lechugas frescas / Pollo / Cashews y nueces</p>
            </div>

            <div className="plato">
            <h3>SHANGHAI HOT WINGS</h3>
            <p>Salsa Kintú / Ají limo / Peanut butter</p>
            </div>

            <div className="plato">
            <h3>LANGOSTINOS TEMPURA POP CORN</h3>
            <p>Langostinos crocantes / Spicy sweet & sour</p>
            </div>

            <div className="plato">
            <h3>GYOZA DE WAGYU TRUFADA</h3>
            <p>Wagyu / Aroma de trufas</p>
            </div>

            <div className="plato">
            <h3>CONCHITAS SHI-NUA</h3>
            <p>Mantequilla oriental / Ají limo / Tobikko</p>
            </div>

            <div className="plato">
            <h3>CLASSIC WANTAN</h3>
            <p>Cerdo / Pollo / Hongos Tonku (6u)</p>
            </div>

            <div className="plato">
            <h3>WANTAN MARINO</h3>
            <p>Langostinos / Pulpa de cangrejo (6u)</p>
            </div>

            <div className="plato">
            <h3>ENSALADA DE PATO SHI-NUÁ</h3>
            <p>Magret / Verdes mixtos / Vinagreta durazno</p>
            </div>

            <div className="plato">
            <h3>ENSALADA “BA”</h3>
            <p>Verdes mixtos / Avocado / Palmitos / Granada</p>
            </div>

            <div className="plato">
            <h3>SOPA SPICY WANTAN</h3>
            <p>Cha-Siu / Pollo / Pato / Langostinos</p>
            </div>

            <div className="plato">
            <h3>OPEN BAO “ABUTIFARRADO”</h3>
            <p>Angus beef / Verduras encurtidas (3u)</p>
            </div>

        </div>



        <h1 className="seccion">ARROCES Y TALLARINES</h1>

        <div className="menu-grid">

            <div className="plato">
            <h3>CHAUFA ESPECIAL</h3>
            <p>Pollo / Langostino / Cerdo</p>
            </div>

            <div className="plato">
            <h3>CHAUFA DE PATO PEKÍN TRUFADO</h3>
            </div>

            <div className="plato">
            <h3>CHAUFA DE ENTRAÑA ANGUS</h3>
            </div>

            <div className="plato">
            <h3>CHAUFA VEGETARIANO</h3>
            <p>Verduras / Huevo / Tofu</p>
            </div>

            <div className="plato">
            <h3>ARROZ MELOSO MIXTO</h3>
            <p>Mix de arroces / Pollo / Verduras</p>
            </div>

            <div className="plato">
            <h3>SAHOFAN FIDEO DE ARROZ CON CARNE</h3>
            <p>Fideos de arroz / Verduras salteadas</p>
            </div>

            <div className="plato">
            <h3>TALLARÍN LO MEIN ESTILO RAMEN</h3>
            <p>Pollo / Vegetales salteados</p>
            </div>

            <div className="plato">
            <h3>TALLARÍN SPICY SZECHUAN</h3>
            <p>Cerdo Cha Siu / Frejolito / Cebollita china</p>
            </div>

            <div className="plato">
            <h3>FALSO TALLARÍN DE ZUCCHINI</h3>
            <p>Zucchini / Zanahoria / Hongos / Tofu</p>
            </div>

        </div>


        <h1 className="seccion">PESCADOS Y MARISCOS</h1>

        <div className="menu-grid">

            <div className="plato">
            <h3>SALMÓN AL CURRY</h3>
            <p>Zucchini / Cebolla / Vegetales / Arroz infusionado</p>
            </div>

            <div className="plato">
            <h3>PESCADO IMPERIAL</h3>
            <p>Al vapor / Hongos Tonku / Cebolla china</p>
            </div>

            <div className="plato">
            <h3>PESCADO AL MISO</h3>
            <p>A la plancha / Falso tallarín de zanahoria y zucchini</p>
            </div>

            <div className="plato">
            <h3>PLANCHA DE MARISCOS AL TAUSÍ</h3>
            <p>Calamares / Conchas / Langostinos / Salmón</p>
            </div>

        </div>

        </div>
    </div>
    
    
  );
};