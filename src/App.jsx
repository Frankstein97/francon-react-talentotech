import './styles/darkboostrap.css';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import ProductoDetalle from './paginas/ProductoDetalle';
import { StrictMode} from 'react';
import { AuthProvider} from './context/AuthContext';
import Ingresa from './paginas/Ingresa';
import  Inicio from './paginas/Inicio';
import  Productos from './paginas/Productos';
import ProtectedRoute from './componentes/ProtectedRoute.jsx'
import { CarritoProvider } from './context/CarritoContext';
import {BrowserRouter, Routes, Route } from 'react-router-dom'
import Administracion from './paginas/Administracion.jsx';
import  Carrito from './paginas/Carrito';
import NotFound from './paginas/NotFound.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

// Header, pages and rutes
function App()  {
  return (
    <>
        <StrictMode>
          <AuthProvider>
          <CarritoProvider> 
            <BrowserRouter > 
                  <Header/>
                  <div>
                    <Routes>
                      <Route  path="/" element={ <Inicio/>}/>
                      <Route  path="/productos" element={ <Productos/>}/>
                      <Route path="/productos/:id" element={<ProductoDetalle />} /> 
                      <Route  path="/ingresa" element= { <Ingresa/> } />
                      <Route  path="/carrito" element={ <ProtectedRoute soloUser={true}>  <Carrito/>  </ProtectedRoute>  }/>
                      <Route  path="/administracion" element={<ProtectedRoute soloAdmin={true}>  <Administracion/> </ProtectedRoute>}/>
                      <Route path="/*" element={<NotFound />} /> 
                    </Routes>
                  </div>
                  <Footer/>
              </BrowserRouter>
          </CarritoProvider>
          </AuthProvider>
        </StrictMode>

    </>
  )
}

export default App