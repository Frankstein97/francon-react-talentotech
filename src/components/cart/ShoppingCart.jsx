const ShoppingCart = ({ cartItems }) => {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    return (
        <div className="card shadow-sm p-4">
            <h2 className="mb-4">Resumen de mi Carrito</h2>
            {cartItems.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <ul className="list-group mb-3">
                    {cartItems.map((item, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            {item.title}
                            <span className="badge bg-primary rounded-pill">${item.price}</span>
                        </li>
                    ))}
                </ul>
            )}
            <h4 className="text-end">Total: ${total.toFixed(2)}</h4>
            {cartItems.length > 0 && (
              <button className="btn btn-lg btn-success mt-3">
                Finalizar Compra
              </button>
            )}
        </div>
    );
};

export default ShoppingCart
