import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css'
import interiorvivero from '../imagenes/interiorvivero.jpg';

const BeneficioCard = ({ icon, titulo, descripcion }) => (
  <Card className="h-100 border-0 shadow-sm bg-transparent">
    <Card.Body className="text-center p-4">
      <div className="mb-3 text-accent" style={{ fontSize: '2.5rem', color: '#4ade80' }}>
        <i className={`bi ${icon}`}></i>
      </div>
      <h5 className="fw-bold text-white mb-3">{titulo}</h5>
      <p className="text opacity-75 small">{descripcion}</p>
    </Card.Body>
  </Card>
);

function Descripcion() {
  return (
    <section className="py-5">
      <Container>
        
        {/* --- SECCIÓN HERO: TEXTO + IMAGEN --- */}
        <Row className="align-items-center mb-5 gx-5">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h6 className="text-uppercase fw-bold letter-spacing-2 mb-2" style={{ color: '#4ade80' }}>
              Nuestra Historia
            </h6>
            <h2 className="display-5 fw-bold text-white mb-4">
              Más de 30 años cultivando vida en Argentina
            </h2>
            <p className="lead text-light opacity-75 mb-4">
              Vivero Sur nació en Los Acantilados, Mar del Plata con una misión simple: 
              conectar a las personas con la naturaleza, sin importar dónde vivan.
            </p>
            <p className=" text-light opacity-50 mb-4">
              Lo que comenzó como un pequeño proyecto familiar hoy se ha convertido en un referente 
              botánico. Seleccionamos cuidadosamente cada ejemplar, desde las plantas de interior 
              más exóticas hasta los clásicos del jardín, asegurando que lleguen sanas y fuertes 
              a tu hogar. Creemos que una planta no es solo decoración, es un compañero vivo que 
              transforma tu espacio.
            </p>
            
            <div className="d-flex align-items-center gap-3 pt-2">
              <div className="border-start border-success border-4 ps-3">
                <h3 className="h1 fw-bold text-white m-0">15k+</h3>
                <span className="text small">Clientes Felices</span>
              </div>
              <div className="border-start border-success border-4 ps-3">
                <h3 className="h1 fw-bold text-white m-0">100%</h3>
                <span className="text small">Garantía de Calidad</span>
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="position-relative">
              <img 
                src={interiorvivero}
                alt="Interior del Vivero" 
                className="img-fluid rounded-4 shadow-lg"
                style={{ filter: 'brightness(0.9)' }}
              />
              <div className="position-absolute bottom-0 start-0 bg-dark p-3 rounded-top-4 ms-4 mb-n2 d-none d-md-block border border-success border-bottom-0">
                <span className="fw-bold" style={{ color: '#4ade80' }}>🌿 Pasión Botánica</span>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center mt-5 pt-5">
          <Col md={8} className="text-center mb-5">
            <h3 className="fw-bold text-white">¿Por qué elegirnos?</h3>
            <p className="text">Tenemos la experiencia de compra online pensada para tus plantas.</p>
          </Col>
        </Row>

        <Row className="g-4">
          <Col md={4}>
            <BeneficioCard 
              icon="bi-geo-alt-fill"
              titulo="Envíos a todo el país"
              descripcion="Desde Ushuaia hasta La Quiaca. Embalamos cada planta con tecnología anti-impacto para que llegue impecable a tu puerta."
            />
          </Col>
          <Col md={4}>
            <BeneficioCard 
              icon="bi-credit-card-2-front-fill"
              titulo="Todos los medios de pago"
              descripcion="Aboná seguro con tarjeta de crédito, débito o transferencia bancaria. Ofrecemos cuotas sin interés en productos seleccionados."
            />
          </Col>
          <Col md={4}>
            <BeneficioCard 
              icon="bi-truck"
              titulo="Entrega Flash 48hs"
              descripcion="Sabemos que la ansiedad gana. Trabajamos con logística prioritaria para que disfrutes de tu nueva 'hija verde' cuanto antes."
            />
          </Col>
        </Row>

      </Container>
    </section>
  );
}

export default Descripcion;