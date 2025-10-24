import ShoppingCart from "./ShoppingCart";

const CartPage = ({ cartItems }) => {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <ShoppingCart cartItems={cartItems} />
      </div>
    </div>
  );
};

export default CartPage