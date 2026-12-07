import React, { useState } from 'react';
import Footer from '../Footer';


// Sample products data
const PRODUCTS = [
  { id: 1, name: 'Master Gen AI', price: 99.99, image: 'https://media.licdn.com/dms/image/v2/D4D12AQHy5pc780ZN4Q/article-cover_image-shrink_720_1280/B4DZxqeE8uKYAI-/0/1771312802062?e=2147483647&v=beta&t=bb64bvt1TIBA8Mskwbor9Wz3nzSr2xGfzBheTPLcV9I'},
  { id: 2, name: 'Digital Marketing', price: 149.99, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVk6cgFHKZeWlOjJI0xZMU0EIEG0GtMzXRwcCHu1fnScPZT2T1n6EsnmJc&s=10' },
  { id: 3, name: 'UI/UX Designing', price: 79.99, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAXiiyjBzErBbu3T4D5nvZlQQ8RfxsWbDANGHGlNMzpg&s=10' },
  { id: 4, name: 'MERN STACK + GEN AI', price: 56.99 , image: 'https://img-c.udemycdn.com/course/480x270/6797241_47a1_3.jpg?w=3840&q=75' },
  { id: 5, name: 'SOFTWARE TESTING', price: 56.99 , image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRikWYdj9qlV6pwy4Hssih2z4SHKY0BfsMKh6MlHnGlg0f4GNEaXvrO_OM&s=10" className="card-img-top rounded-top-4' },
  { id: 6, name: 'CYBER SECURITY + GEN AI', price: 56.99 , image: 'course-1.webp' },
  { id: 7, name: 'AUTOCAD', price: 56.99 , image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGUnAt9eOg0R7yb1MNfD2s7rl7j_8wzhb8GHE0bZCDGg&s=10' }
];

function CartPage() {
  const [cart, setCart] = useState([]);

  // Add item to cart or increment quantity if it already exists
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove item or decrease quantity
  const updateQuantity = (id, Ravi) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + Ravi;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter(Boolean) // Remove items with quantity <= 0
    );
  };

  // Completely remove an item from the cart
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className='container-fluid'>
    <div className="container d-flex flex-column py-3">
      <h2 className="mb-2 fw-bold">
      <span style={{ color: '#0b2046', fontSize:'2rem' ,fontWeight: '900px'}}>ADD TO</span>&nbsp;
      <span style={{ color: '#1fa2ff',fontSize:'3rem' ,fontWeight: '900px' }}>Cart</span></h2>
      <div className="row">
        {/* Products List Section */}
        <div className="col-lg-8 mb-4">
          <h4 className="mb-2">Products</h4>
          <div className="row">
            {PRODUCTS.map((product) => (
              <div className="col-md-4 mb-3" key={product.id}>
                <div className="card h-100 shadow-sm">
                  <img src={product.image} className="card-img-top" alt={product.name} />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text text-muted">${product.price.toFixed(2)}</p>
                    <button
                      className="btn btn-primary mt-auto"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary Section */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="card-title mb-3">Your Cart 🛒</h4>
              
              {cart.length === 0 ? (
                <p className="text-muted">Your cart is currently empty.</p>
              ) : (
                <>
                  <ul className="list-group list-group-flush mb-3">
                    {cart.map((item) => (
                      <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                        <div>
                          <h6 className="my-0">{item.name}</h6>
                          <small className="text-muted">${item.price.toFixed(2)} x {item.quantity}</small>
                        </div>

                        <div className="btn-group btn-group-sm" role="group">
                          <button 
                            className="btn btn-outline-secondary" 
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span className="btn btn-light disabled text-dark border">{item.quantity}</span>
                          <button 
                            className="btn btn-outline-secondary" 
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                          <button 
                            className="btn btn-outline-danger ms-2" 
                            onClick={() => removeFromCart(item.id)}
                          >
                            &times;
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between mb-3">
                    <h5>Total:</h5>
                    <h5>${totalPrice.toFixed(2)}</h5>
                  </div>

                  <button
                    className="btn btn-success w-100"
                    onClick={() => alert('Proceeding to checkout!')}
                  >
                    Proceed to Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer/>
    </div>
  );
}

export default CartPage