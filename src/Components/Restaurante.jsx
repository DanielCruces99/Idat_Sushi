import React from 'react';
import './FondoRestaurante.css';

export const Restaurante = () => {
  const sedes = [
    {
      nombre: 'Sede Centro',
      direccion: 'Av. Larco 123, Lima',
      mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.8937180777234!2d-77.03130072418399!3d-12.119423943259388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c819e41f7d27%3A0x177cc5fd2c113cb8!2sAv.%20Jos%C3%A9%20Larco%20123%2C%20Miraflores%2015074!5e0!3m2!1ses-419!2spe!4v1772945976866!5m2!1ses-419!2spe" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
    },
    {
      nombre: 'Sede Miraflores',
      direccion: 'Av. Pardo 456, Lima',
      mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.9012954478226!2d-77.03550182418398!3d-12.118905643249684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c817fe560f01%3A0xa9b3810e37da53cc!2sAv.%20Jos%C3%A9%20Pardo%20456%2C%20Miraflores%2015074!5e0!3m2!1ses-419!2spe!4v1772946045443!5m2!1ses-419!2spe" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
    },
    {
      nombre: 'Sede San Isidro',
      direccion: 'Av. Rivera Navarrete 789, Lima',
      mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.2528769677274!2d-77.02893812418446!3d-12.094833042799113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c865c42560a1%3A0xf6968b41f6303c7a!2sAv.%20Ricardo%20Rivera%20Navarrete%20789%2C%20San%20Isidro%2015046!5e0!3m2!1ses-419!2spe!4v1772946093581!5m2!1ses-419!2spe" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
    }
  ];

  return (
    <div className="restaurante-container">
      <div className="nosotros-section">
        <h2>NOSOTROS</h2>
        <p>
          En IDAT Asian Food creemos que la comida es una forma de viajar sin salir de la mesa. Nuestro restaurante nace con el objetivo de compartir los auténticos sabores de Asia, combinando tradición, frescura e innovación en cada plato.
Trabajamos con ingredientes seleccionados y técnicas inspiradas en la cocina oriental para ofrecer una experiencia gastronómica única. Desde sushi fresco hasta platos preparados al wok, cada receta está pensada para despertar los sentidos y conectar a nuestros clientes con la riqueza culinaria asiática.
Más que un restaurante, buscamos ser un espacio donde la cultura, el sabor y la buena compañía se encuentren para crear momentos inolvidables.
        </p>
      </div>
      <div className="sedes-section">
        <h2>NUESTRAS SEDES</h2>
        <div className="sedes-grid">
          {sedes.map((sede, index) => (
            <div key={index} className="sede-card">
              <h3>{sede.nombre}</h3>
              <p>{sede.direccion}</p>
              <iframe
                src={sede.mapaUrl}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${sede.nombre}`}
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
