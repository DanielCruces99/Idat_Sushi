import React from 'react'
import './Contacto.css'
import fondo from './assets/fondo_restaurante.jpg'

export const Contacto = () => {
  return (
    <div
      className="contacto-page"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="contacto-overlay" />
      <div className="contacto-content">
        <h1>CONTACTANOS</h1>
        <p>
          Estamos aquí para ayudarte. Si tienes alguna consulta, deseas realizar
          una reserva o conocer más sobre nuestro menú, no dudes en contactarnos.
        </p>

        <div className="contacto-info">
          <p>📍 Dirección:<br/>
            Av. Ejemplo 123, Lima, Perú</p><br/>
          <p>📞 Teléfono:<br/>
             +51 999 999 999</p><br/>
          <p>✉️ Correo electrónico:<br/>
             contacto@asianfood.com</p><br/>
          <p>🕒 Horario de atención:<br/>
             Lunes – Domingo: 12:00 pm – 10:00 pm</p>
        </div>
      </div>
    </div>
  )
}
