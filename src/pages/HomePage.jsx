import ShoppingCart from "../components/cart/ShoppingCart";
import ProductGallery from "../components/products/ProductGallery";


const HomePage = ({ products, loading, error, onAddToCart }) => {
  return (
    <div className="row">
      <div className="col-12">
        <ProductGallery 
          products={products} 
          onAddToCart={onAddToCart}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
};

export default HomePage;