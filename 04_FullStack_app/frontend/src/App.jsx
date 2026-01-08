import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {message && (
        <p className="bg-green-100 text-green-700 p-2 mb-4 text-center rounded">
          {message}
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <ProductList cart={cart} setCart={setCart} setMessage={setMessage} />
        <Cart cart={cart} setCart={setCart} setMessage={setMessage} />
      </div>
    </div>
  );
};

export default App;
