import LoadingSpinner from "../ui/LoadingSpinner";
import ErrorMessage from "../ui/ErrorMessage";
import {Link} from 'react-router-dom';


const ProductGallery = ({ products, onAddToCart, loading, error }) => {
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return (
    <div>
      <h2 className="mb-4">Nuestros Productos</h2>
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img src={product.image} className="card-img-top" alt={product.title} style={{ height: '200px', objectFit: 'contain', padding: '1rem' }} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{ minHeight: '3em' }}>
                  {product.title.length > 50 ? product.title.substring(0, 50) + '...' : product.title}
                </h5>
                <p className="card-text fw-bold fs-5">${product.price}</p>
                <button 
                  onClick={() => onAddToCart(product)} 
                  className="btn btn-success mt-auto"
                >
                  Agregar al Carrito
                </button>
                <Link 
                  to={`/producto/${product.id}`} 
                  className="btn btn-primary mt-2"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery