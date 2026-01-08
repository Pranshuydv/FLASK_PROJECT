import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";

const Cart = ({ cart, setCart, setMessage }) => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Cart</h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map(item => (
        <CartItem key={item.id} item={item} cart={cart} setCart={setCart} />
      ))}

      {cart.length > 0 && (
        <OrderSummary cart={cart} setCart={setCart} setMessage={setMessage} />
      )}
    </div>
  );
};

export default Cart;
