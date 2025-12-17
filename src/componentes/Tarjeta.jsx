import { Card, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import React, { useContext } from 'react';
import Swal from 'sweetalert2'; // Import SweetAlert for notifications

// --- CONTEXT IMPORTS (Your actual context files) ---
import { CarritoContext } from '../context/CarritoContext';
import { useAuthContext } from '../context/AuthContext';
// import { useToast } from '../context/ToastContext'; // ERROR FIXED: Removed unresolvable import
// ---------------------------------------------------


function Tarjeta({ name, imagen, descripcion, price, id }){ 
    // Props are destructured: { name, imagen, descripcion, price, id }
    
    // Cart Context: Used for adding items
    const { agregarCarrito } = useContext(CarritoContext); 

    // Auth Context: Used for checking login status and user permission
    const { estaLogueado, permiso } = useAuthContext();
    
    const navigate = useNavigate();

    // Function to handle cart addition, checking permissions first
    const habilitarCarrito = () => {
        // 1. Check if logged in as a standard user
        if (estaLogueado && permiso === "user") {
            // Ensure ID is always treated as a string when passed to the context.
            agregarCarrito({
                name: name, 
                price: price, 
                id: id.toString(), // CRITICAL: Ensure ID is a string for context comparison
                cantidad: 1
            });
            
            // Show SweetAlert SUCCESS toast (Non-blocking visual confirmation)
            Swal.fire({
                title: "¡Agregado!",
                text: `${name} se añadió al carrito.`,
                icon: "success",
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 1500
            });

        // 2. Check if logged in as admin (prevent purchase)
        } else if (estaLogueado && permiso === "admin"){
            // Show SweetAlert WARNING toast for admin role
            Swal.fire({
                title: "Acceso Restringido",
                text: "Logged in as admin. Log out to purchase.",
                icon: "warning",
                confirmButtonText: "Entendido"
            });
            
        // 3. Not logged in (redirect to login)
        } else {
            // Show SweetAlert INFO dialog for login requirement
            Swal.fire({
                title: "Necesitas Iniciar Sesión",
                text: "Debes estar logueado como usuario para agregar productos.",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "Ir a Login"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/ingresa');
                }
            });
        }
    }

    return (
        // Apply custom card style (defined in custom.css) and shadow/hover effects
        <Card className="h-100 shadow-lg border-0 overflow-hidden">
            {/* Image Container: Fixed height for uniform card size */}
            <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
                <Card.Img 
                    variant="top" 
                    src={imagen} 
                    alt={name} 
                    // Make image cover container and stretch to fit
                    className="w-100 h-100 object-fit-cover"
                    // Fallback for broken image links
                    onError={(e) => { e.target.src = 'https://placehold.co/600x440/1a2c24/94a3b8?text=Vivero'; }}
                />
            </div>

            <Card.Body className="d-flex flex-column p-4">
                {/* Product Name (White text) */}
                <Card.Title className='fs-5 fw-bold text-white mb-2'>{name}</Card.Title>
                
                {/* Product Price (Accent color for high visibility) */}
                <Card.Text className='fs-4 fw-bolder text-accent mb-3 mt-auto'>
                    ${price} <small className="text-muted small">ARS</small>
                </Card.Text>
                
                {/* Action Buttons: Full width buttons */}
                <div className="d-grid gap-2">
                    {/* View Details Button (Secondary style, light outline) */}
                    {/* Pass the full product data via state for the detail page */}
                    <Link to={`/productos/${id}`} state={{ producto: { name, imagen, descripcion, price, id } }} className="d-grid text-decoration-none">
                        <Button variant="outline-light" className="fw-bold"> 
                            + Detalles
                        </Button> 
                    </Link>
                    
                    {/* Add to Cart Button (Primary style, accent green) */}
                    <Button variant="primary" onClick={habilitarCarrito} className="fw-bold">
                        Agregar al Carrito
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
} 


export default Tarjeta;