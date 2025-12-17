import React from 'react';
import Tarjeta from '../componentes/Tarjeta';
// Consolidated Bootstrap imports for cleaner code
import { Container, Row, Col } from 'react-bootstrap'; 

import { useState, useEffect } from 'react';

// Default image to use if the product data has no 'imagen' field
const FALLBACK_IMAGE = 'https://placehold.co/400x400/1a2c24/4ade80?text=Planta';

function Galeria(){

    // State for storing the fetched product data
    const [productos, setProductos] = useState([]);

    // State for loading status
    const [cargando, setCargando] = useState(true); 
    // State for error handling
    const [error, setError] = useState(null); 

    // MockAPI URL (User provided)
    const API_URL = "https://694078f5993d68afba6c343f.mockapi.io/products";

    // Fetch product data on component mount
    useEffect(()=>{
        fetch(API_URL)
        .then((response)=>{
            // Check for API errors (non-2xx status)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then((data)=>{
            // Update product list and set loading to false
            setProductos(data);
            setCargando(false);
        })
        .catch((err) => { 
            // Handle network or data parsing errors
            console.error("API Fetch Error:", err);
            setError('There was a problem loading the products.'); 
            setCargando(false); 
        }); 

    },[])

    // Conditional rendering for loading state (Dark Botanical style)
    if (cargando) return (
        <div className="text-center py-5">
            {/* Loading text in white for dark background */}
            <h4 className="text-white">Loading products...</h4>
            {/* Accent green spinner */}
            <div className="spinner-border mt-4" style={{ color: '#4ade80' }} role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );
    
    // Conditional rendering for error state
    if (error) return (
        <div className="text-center py-5">
             {/* Error text in danger red */}
             <h4 className="text-danger">Error: {error}</h4>
             <p className="text-muted">Please check the API link or try again later.</p>
        </div>
    );

    return(
        // py-5 adds padding to the top and bottom
        <Container className="py-5">
            {/* Main title for the gallery in white and bold */}
            <h2 className='text-center mb-5 text-white fw-bold'>Nuestros productos</h2> 
            <Row className="g-4 justify-content-center">
                {productos.map(producto => 
                    <Col key={producto.id} xs={12} md={4} lg={3}>
                        
                        {/* NOTE: Tarjeta is used here, assuming the user resolves the import 
                        in their local environment by fixing the file path. */}
                        
                        {/* 3. Pass fallback image if 'imagen' is missing or null */}
                        <Tarjeta 
                            name={producto.name} 
                            // Check if producto.imagen is truthy, otherwise use fallback
                            imagen={producto.imagen || FALLBACK_IMAGE} 
                            descripcion={producto.descripcion} 
                            id={producto.id} 
                            price={producto.price}
                        />
                    </Col>
                )}
            </Row>
        </Container>
    ) 
}

export default Galeria;