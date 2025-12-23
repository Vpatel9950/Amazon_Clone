import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaArrowRight } from 'react-icons/fa';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/UserContext';

const CartPage: React.FC = () => {
  const { state: cartState, clearCart } = useCart();
  const { state: authState } = useAuth();

  const subtotal = cartState.total;
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + tax + shipping;

  if (cartState.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4">Your Amazon Cart is empty</h2>
        <p className="text-gray-600 mb-6">
          Your shopping cart is waiting. Give it purpose – fill it with groceries, clothing, household supplies, electronics, and more.
        </p>
        <Link
          to="/"
          className="inline-flex items-center bg-amazon-yellow text-amazon-blue px-6 py-3 rounded-md font-semibold hover:bg-orange-400 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                {cartState.itemCount} {cartState.itemCount === 1 ? 'item' : 'items'}
              </h2>
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-800"
              >
                Clear Cart
              </button>
            </div>
            
            <div className="divide-y">
              {cartState.items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {authState.isAuthenticated ? (
              <Link
                to="/checkout"
                className="block w-full bg-amazon-yellow text-amazon-blue py-3 rounded-md font-semibold text-center hover:bg-orange-400 transition mb-4"
              >
                Proceed to Checkout
              </Link>
            ) : (
              <div className="mb-4">
                <Link
                  to="/login"
                  state={{ from: '/cart' }}
                  className="block w-full bg-amazon-yellow text-amazon-blue py-3 rounded-md font-semibold text-center hover:bg-orange-400 transition mb-2"
                >
                  Sign in to checkout
                </Link>
                <p className="text-sm text-gray-600 text-center">
                  You need to be signed in to proceed
                </p>
              </div>
            )}
            
            <Link
              to="/"
              className="block w-full border border-gray-300 text-gray-700 py-3 rounded-md font-semibold text-center hover:bg-gray-50 transition"
            >
              Continue Shopping
            </Link>
            
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold mb-2">Delivery Benefits</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Free shipping on orders over $50</li>
                <li>• Fast delivery in 2-3 business days</li>
                <li>• Easy returns within 30 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;