import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
// import "bootstrap-icons/font/bootstrap-icons.css"; // Uncomment in your local project

function Footer() {
  return (
    // Footer container with dark botanical background and top border
    <footer 
      className="py-4 mt-auto" 
      style={{ backgroundColor: '#1a2c24', borderTop: '1px solid #2d4a3e', color: '#e2e8f0' }}
    >
      <Container>
        <Row className="align-items-center justify-content-between">
          
          {/* Column 1: Brand / Project Name */}
          <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
            <h6 className="fw-bold mb-0">Vivero Sur Tienda</h6>
          </Col>

          {/* Column 2: Version / Additional Info */}
          <Col md={4} className="text-center mb-3 mb-md-0 text-secondary">
            <small>Todos los derechos se pierden mientras avanza la derecha.</small>
            <span></span>
            <small className="text-secondary"> EntregaFinal © 2025© </small>

          </Col>

          {/* Column 3: Social Media Icons */}
          <Col md={4} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              {/* Facebook */}
              <a href="#" className="text-white text-decoration-none hover-scale">
                <i className="bi bi-facebook fs-5"></i>
              </a>
              
              {/* X (Twitter) */}
              <a href="#" className="text-white text-decoration-none hover-scale">
                <i className="bi bi-twitter-x fs-5"></i>
              </a>
              
              {/* TikTok */}
              <a href="#" className="text-white text-decoration-none hover-scale">
                <i className="bi bi-tiktok fs-5"></i>
              </a>
            </div>
          </Col>
        
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;