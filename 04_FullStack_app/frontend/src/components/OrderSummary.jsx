const OrderSummary = ({ cart, setCart, setMessage }) => {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total })
      });

      const data = await res.json();
      setMessage(data.message);
      setCart([]);
      setTimeout(() => setMessage(""), 1500);
    } catch (err) {
      setMessage("Failed to place order");
      setTimeout(() => setMessage(""), 1500);
    }
  };

  return (
    <>
      <hr className="my-3" />
      <p className="font-bold">Total: ₹{total}</p>
      <button
        onClick={placeOrder}
        className="bg-green-600 text-white w-full mt-3 py-2 rounded"
      >
        Place Order
      </button>
    </>
  );
};

export default OrderSummary;
