import { Link, useParams,} from 'react-router-dom';



const ProductDetailPage = ({ products, onAddToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id == id);

  if (!product) {
    return (
      <div>
        <h2>Producto no encontrado</h2>
        <p>El producto que buscas no existe.</p>
        <Link to="/productos" className="btn btn-primary">Volver a Productos</Link>
      </div>
    );
  }
  return (
    <div className="card shadow-lg">
      <div className="row g-0">
        <div className="col-md-6 text-center p-4">
          <img 
            src={product.image} 
            alt={product.title} 
            className="img-fluid rounded-start" 
            style={{ maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>
        <div className="col-md-6">
          <div className="card-body p-4">
            <h2 className="card-title">{product.title}</h2>
            <p className="card-text text-muted text-capitalize">{product.category}</p>
            <p className="card-text fs-5">{product.description}</p>
            <h3 className="card-text fw-bold my-3">${product.price}</h3>
            <button 
              onClick={() => onAddToCart(product)}
              className="btn btn-success btn-lg me-2"
            >
              Agregar al Carrito
            </button>
            <Link to="/productos" className="btn btn-outline-primary btn-lg">
              Volver
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;