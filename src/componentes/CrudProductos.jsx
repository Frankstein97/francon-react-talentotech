import React, { useEffect, useState } from 'react';
// Import Bootstrap components used
import { Table, Button, Form, Modal } from 'react-bootstrap';
// Assuming useToast is imported from context
// import { useToast } from '../context/ToastContext'; 

// Mock useToast for compilation safety (REMOVE IN REAL PROJECT)
const useToast = () => ({ addToast: (msg, type) => console.log(`Toast (${type}): ${msg}`) });


// URL of the MockAPI resource
const API_URL = 'https://694078f5993d68afba6c343f.mockapi.io/products';

const CrudProductos = () => {
    // State for product list
    const [productos, setProductos] = useState([]);
    // State to control Modal visibility
    const [show, setShow] = useState(false);
    // State for form data (used for creation/editing)
    const [form, setForm] = useState({ name: '', descripcion: '', price: '', stock:'', imagen: '', id: '' });
    // State to track the ID of the product being edited (null for new product)
    const [editId, setEditId] = useState(null);
    
    const { addToast } = useToast();

    // Fetch data from MockAPI and update the product state
    const getProductos = async () => {
        try {
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            setProductos(data);
        } catch (error) {
            console.error("Fetch failed:", error);
            addToast("Error fetching products.", "error");
        }
    };

    // Clears the form and closes the modal
    const handleClose = () => {
        setShow(false);
        setForm({ name: '', descripcion: '', price: '',stock:'', imagen: '', id: ''});
        setEditId(null);
    };

    // Opens the modal for editing or creating a new product
    const handleShow = (producto) => {
        setShow(true);
        // If a product is passed, set form for editing
        if (producto) {
            setForm({
                ...producto,
                // Ensure price is numeric for the form input
                price: Number(producto.price) 
            });
            setEditId(producto.id);
        }
    };

    // Handles form input changes
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setForm({ 
            ...form, 
            [name]: type === 'number' ? Number(value) : value 
        });
    };

    // Submits the form data (PUT or POST)
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Data payload (price/stock already converted to number in handleChange)
        const productData = { ...form };

        // Determine method (PUT for edit, POST for new) and URL
        const method = editId ? 'PUT' : 'POST';
        const url = editId ? `${API_URL}/${editId}` : API_URL;
        
        try {
            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });
            
            // Show success notification
            addToast(`Product ${editId ? 'updated' : 'created'} successfully.`, "success");

        } catch (error) {
            addToast(`Error saving product: ${error.message}`, "error");
        }
        
        handleClose();
        getProductos(); // Refresh product list
    };

    // Deletes the item identified by ID
    const eliminarProducto = async (id) => {
        // NOTE: window.confirm is used here as per user's original code, 
        // but custom modals are preferred in production React.
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                addToast("Product deleted.", "info");
            } catch (error) {
                addToast(`Error deleting product: ${error.message}`, "error");
            }
            getProductos(); // Refresh product list
        }
    };

    // Load products on initial render
    useEffect(() => {
        getProductos();
    }, []);

    // Render component: Table view of all products and Modal form
    return (
        // Main container, applying custom dark background class 'bg-dark' 
        <div className="container py-5">
            {/* Title */}
            <h2 className='text-center text-white fw-bold'>ADMINISTRADOR PRODUCTOS CRUD</h2>
            
            {/* Button to add new product (Accent green) */}
            <Button 
                variant="primary" 
                className="mb-4 mt-3 fw-bold d-flex align-items-center gap-2" 
                onClick={() => handleShow()}
            >
                <i className="bi bi-plus-circle"></i> Add New Plant
            </Button>
            
            {/* Product Table (Dark variant) */}
            <Table responsive="md" variant="dark" className="shadow-lg">
                
                {/* Table Header */}
                <thead>
                    <tr style={{ color: '#4ade80' }}>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Imagen</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                
                {/* Table Body: Maps through products */}
                <tbody>
                    {productos.map(prod => (
                        <tr key={prod.id}>
                            <td>{prod.name}</td> 
                            <td className="text-muted small">{prod.descripcion.substring(0, 50)}...</td>
                            <td>
                                {/* Stock Badge for visual status */}
                                <span className={`badge bg-${prod.stock > 10 ? 'success' : prod.stock > 0 ? 'warning' : 'danger'}`}>
                                    {prod.stock}
                                </span>
                            </td>
                            <td className="fw-bold">${Number(prod.price).toFixed(2)}</td>
                            <td>
                                {/* Image preview */}
                                <img 
                                    src={prod.imagen} 
                                    alt={prod.name} 
                                    width={50} 
                                    height={50}
                                    className="object-fit-cover rounded"
                                    onError={(e) => { e.target.src = 'https://placehold.co/50x50/1a2c24/94a3b8?text=X'; }}
                                />
                            </td>
                            <td className="text-nowrap">
                                {/* Edit Button (Secondary style, light color) */}
                                <Button 
                                    size="sm" 
                                    variant="outline-light" 
                                    className='m-1' 
                                    onClick={() => handleShow(prod)}
                                >
                                    <i className="bi bi-pencil"></i> Editar
                                </Button>
                                {/* Delete Button (Danger red) */}
                                <Button 
                                    size="sm" 
                                    variant="danger" 
                                    className='m-1' 
                                    onClick={() => eliminarProducto(prod.id)}
                                >
                                    <i className="bi bi-trash"></i> Eliminar
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* Modal for Editing/Creating Products (Dark style) */}
            <Modal show={show} onHide={handleClose} dialogClassName="modal-dark">
                {/* Modal Header */}
                <Modal.Header 
                    closeButton 
                    className="border-bottom" 
                    style={{ backgroundColor: '#1a2c24', color: '#f8fafc', borderColor: '#2d4a3e' }}
                >
                    <Modal.Title>{editId ? 'Edit Product' : 'Add New Product'}</Modal.Title>
                </Modal.Header>
                
                {/* Modal Body */}
                <Modal.Body style={{ backgroundColor: '#0f1813', color: '#f8fafc' }}>
                    <Form onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <Form.Group className="mb-2">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        {/* Description Field */}
                        <Form.Group className="mb-2">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                name="descripcion"
                                as="textarea"
                                value={form.descripcion}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        {/* Price Field */}
                        <Form.Group className="mb-2">
                            <Form.Label>Price</Form.Label>
                            <Form.Control
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        {/* Stock Field */}
                        <Form.Group className="mb-2">
                            <Form.Label>Stock</Form.Label>
                            <Form.Control
                                type="number"
                                name="stock"
                                value={form.stock}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        {/* Image URL Field */}
                        <Form.Group className="mb-3">
                            <Form.Label>Image (URL)</Form.Label>
                            <Form.Control
                                name="imagen"
                                value={form.imagen}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        
                        {/* Submit Button (Accent green) */}
                        <Button type="submit" variant="primary" className="mt-3 fw-bold w-100">
                            {editId ? 'Save Changes' : 'Create Product'}
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default CrudProductos;