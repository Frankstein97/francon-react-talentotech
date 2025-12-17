import { useContext } from 'react'; 
import { CarritoContext } from '../context/CarritoContext'; 
import { Row, Col, Container, Button, Table, Badge } from 'react-bootstrap';
import Swal from 'sweetalert2'; // Import SweetAlert for notifications

function Carrito() { 
    // Destructuring cart functions and data from Context
    const { carrito, agregarCarrito, decrementarCarrito, borrarItemCarrito, vaciarCarrito, totalCompra, totalItems } = useContext(CarritoContext); 

    // --- ALERT/CONFIRMATION LOGIC using SweetAlert2 ---
    
    // Function to confirm payment and simulate checkout
    const mensajeCompra = () => {
        Swal.fire({
            title: "¿Confirmar compra?",
            text: `Total a pagar: $${totalCompra.toFixed(2)}. ¿Deseas proceder?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: '#4ade80', // Custom accent color
            cancelButtonColor: '#dc3545', 
            confirmButtonText: "Sí, pagar",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                vaciarCarrito(); // Clear cart after payment
                Swal.fire({
                    title: "¡Compra Exitosa!",
                    text: "Gracias por tu compra. Pronto recibirás tus plantas.",
                    icon: "success"
                });
            }
        });
    }

    // Function to ask confirmation before clearing the entire cart
    const confirmVaciarCarrito = () => {
        Swal.fire({
            title: "¿Vaciar Carrito?",
            text: "Esta acción eliminará todos los productos de tu carrito.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: '#dc3545', 
            cancelButtonColor: '#6c757d', 
            confirmButtonText: "Sí, vaciar",
            cancelButtonText: "Mantener"
        }).then((result) => {
            if (result.isConfirmed) {
                vaciarCarrito();
            }
        });
    };

    // Function to ask confirmation before deleting a single item
    const confirmBorrarItem = (producto) => {
        Swal.fire({
            title: `¿Eliminar ${producto.name}?`,
            text: "Este producto será removido de tu carrito.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: '#dc3545', 
            cancelButtonColor: '#6c757d', 
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                borrarItemCarrito(producto);
            }
        });
    };
    // -----------------------------------------------------------


    return ( 
        <Container className="my-5">
            {/* Conditional rendering: Cart content or Empty message */}
            {carrito.length > 0 ? (
                <Container>
                    {/* Title */}
                    <h1 className="text-center text-white my-4 fw-bold">Tu Compra</h1> 
                    
                    {/* Cart Table (Dark theme) */}
                    <Table responsive variant="dark" hover className="shadow-lg">
                        <thead>
                            <tr className="text-accent" style={{ borderBottomColor: '#4ade80' }}>
                                <th style={{ width: '40%' }}>Nombre</th>
                                <th className="text-center" style={{ width: '20%' }}>Cantidad</th>
                                <th className="text-end" style={{ width: '15%' }}>Precio Unitario</th>
                                <th className="text-end" style={{ width: '15%' }}>Subtotal</th>
                                <th style={{ width: '10%' }}></th> {/* Empty for delete button */}
                            </tr>
                        </thead>
                        <tbody>
                            {carrito.map(producto => (
                                <tr key={producto.id}>
                                    {/* Product Name */}
                                    <td className="align-middle text-white fw-medium">{producto.name}</td> 
                                    
                                    {/* Quantity Controls */}
                                    <td className="align-middle text-center">
                                        <div className="d-flex justify-content-center align-items-center gap-2">
                                            {/* Decrement Quantity */}
                                            <Button 
                                                variant="outline-light" 
                                                size="sm" 
                                                onClick={() => decrementarCarrito(producto)}
                                            >
                                                -
                                            </Button>
                                            {/* Current Quantity */}
                                            <span className="text-white fw-bold">{producto.cantidad}</span>
                                            {/* Increment Quantity */}
                                            <Button 
                                                variant="outline-light" 
                                                size="sm" 
                                                onClick={() => agregarCarrito(producto)}
                                            > 
                                                +
                                            </Button>
                                        </div>
                                    </td>
                                    
                                    {/* Unit Price */}
                                    <td className="align-middle text-end text-muted">${producto.price}</td>
                                    
                                    {/* Subtotal */}
                                    <td className="align-middle text-end text-accent fw-bold">
                                        ${parseFloat(producto.price * producto.cantidad).toFixed(2)}
                                    </td>
                                    
                                    {/* Remove Item Button */}
                                    <td className="align-middle text-center">
                                        <Button 
                                            variant="danger" 
                                            size="sm" 
                                            onClick={() => confirmBorrarItem(producto)}
                                        >
                                            <i className="bi bi-x-lg"></i>
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        
                        {/* Total Summary Row */}
                        <tfoot>
                            <tr>
                                <td colSpan="3" className="text-end text-white fw-bold fs-5 border-0 pt-3">Total:</td>
                                <td className="text-end text-accent fw-bolder fs-4 border-0 pt-3">${totalCompra.toFixed(2)}</td>
                                <td className="border-0"></td>
                            </tr>
                        </tfoot>
                    </Table>
                    
                    {/* Summary of items */}
                    <div className="text-end text-muted small mt-2">
                        Total items in cart: <Badge bg="success">{totalItems}</Badge>
                    </div>

                    {/* Action Buttons: Clear Cart and Checkout */}
                    <Row className="my-4 g-3 justify-content-end">
                        <Col xs={12} md={4} className="d-grid">
                            {/* Clear Cart Button */}
                            <Button 
                                onClick={confirmVaciarCarrito} 
                                variant="outline-danger" 
                                className='fw-bold'
                            >
                                <i className="bi bi-trash"></i> Vaciar Carrito
                            </Button>
                        </Col>
                        <Col xs={12} md={4} className="d-grid">
                            {/* Checkout Button (Accent primary) */}
                            <Button 
                                onClick={mensajeCompra} 
                                variant="primary" 
                                className='fw-bold'
                            >
                                <i className="bi bi-credit-card"></i> Confirmar Compra
                            </Button>
                        </Col>
                    </Row>
                
                </Container>
            ) : ( 
                <Row className="text-center py-5"> 
                    <i className="bi bi-cart-x display-1 text-muted mb-4"></i>
                    <h1 className="text-white fw-bold">Tu Carrito Está Vacío</h1> 
                    <p className="text-muted mt-3">Añade algunas plantas para empezar a comprar.</p>
                </Row>
            )}
        </Container> 
    ); 
} 
export default Carrito;