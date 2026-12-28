import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function placeOrder() {
    clearCart();
    setOrdered(true);
  }

  if (cart.length === 0) {
    return (
      <section className="container text-center py-5">
          <h1 className="h4 fw-light mt-5">
            {ordered ? "Thank you, your order has been placed." : "Your cart is empty."}
          </h1>
          <Link to="/store" className="btn btn-outline-dark rounded-0 mt-3">Back to store</Link>
      </section>
    );
  }

  return (
    <section className="container py-5">
      <div className="checkout">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9 col-lg-7">
          <h1 className="h3 fw-light mt-4 mb-4">Checkout</h1>

          <ul className="list-group list-group-flush border-top border-bottom">
            {cart.map((item) => (
              <li key={item.id} className="list-group-item d-flex gap-3 px-0 py-4 bg-transparent">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width="72"
                  height="72"
                  className="object-fit-contain bg-light"
                />

                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between gap-3">
                    <span>{item.title}</span>
                    <span>Ksh {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <small className="text-body-secondary">Ksh {item.price} each</small>
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-secondary rounded-circle"
                        style={{ width: 32, height: 32 }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity === 1}
                        aria-label="Decrease quantity"
                      >−</button>
                      <span className="px-2">{item.quantity}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary rounded-circle"
                        style={{ width: 32, height: 32 }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="btn btn-sm btn-link text-secondary p-0"
                      onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between fs-5 my-4">
            <span>Total</span>
            <span className="fw-semibold">Ksh {total.toFixed(2)}</span>
          </div>

          <button className="btn btn-dark w-100 rounded-0 py-2" onClick={placeOrder}>
            Place order
          </button>
          <div className="text-center mt-3">
            <Link to="/store" className="link-secondary">Continue shopping</Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}