import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { Navegacion } from './Components/Navegacion';
import { NuestraCarta } from './Components/NuestraCarta';
import { Inicio } from './Components/Inicio';
import { Footer } from './Components/Footer';
import { Nosotros } from './Components/Nosotros';
import Login from './Components/Login';
import { Panel } from './Components/Panel';
import { ReservarMesa } from './Components/ReservarMesa';
import LoginReservar from './Components/LoginReservar';
import { Pedidos }        from './Components/Pedidos';
import { PedidosProvider } from './Components/PedidosContext';
import { Carta } from './Components/Carta';
import { CartaProvider } from './Components/CartaContext';
import { Contacto } from './Components/Contacto';
import { Clientes } from './Components/Clientes';
import { Reportes } from './Components/Reportes';
import { ReservasProvider } from './Components/ReservasContext';
import { Restaurante } from './Components/Restaurante';
import { Valores } from './Components/Valores';

function Layout() {
  const location = useLocation();
  const esPanel  = location.pathname === "/panel"
    || location.pathname.startsWith("/admin");

  return (
    <>
      {!esPanel && <Navegacion />}
      <Routes>
        <Route path="/"                 element={<Inicio />} />
        <Route path="/carta"            element={<NuestraCarta />} />
        <Route path="/nosotros"         element={<Nosotros />} />
        <Route path="/login"            element={<Login />} />
        <Route path="/panel"            element={<Panel />} />
        <Route path="/reservar"         element={<ReservarMesa />} />
        <Route path="/admin/reservas"   element={<LoginReservar />} />
        <Route path="/admin/pedidos"    element={<Pedidos />} />
        <Route path="/admin/carta"      element={<Carta />} />
        <Route path="/contacto"         element={<Contacto />} />
        <Route path="/restaurante"      element={<Restaurante />} />
        <Route path="/admin/clientes"   element={<Clientes />} />
        <Route path="/admin/reportes"   element={<Reportes />} />
        <Route path="/valores"   element={<Valores />} />
      </Routes>
      {!esPanel && <Footer />}
    </>
  );
}

function App() {
  return (
    <ReservasProvider>
      <PedidosProvider>
        <CartaProvider>
          <Router>
            <Layout />
          </Router>
        </CartaProvider>
      </PedidosProvider>
    </ReservasProvider>
  );
}

export default App;