import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaCreditCard, FaTruck } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/UserContext';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { state: cartState, clearCart } = useCart();
  const { state: authState } = useAuth();
  
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const subtotal = cartState.total;
  const tax = subtotal * 0.08;
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + shipping;

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = () => {
    // In a real app, this would process the payment and create an order
    alert('Order placed successfully!');
    clearCart();
    navigate('/');
  };

  if (!authState.isAuthenticated) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

  if (cartState.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Checkout Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div className={`flex items-center ${step >= 1 ? 'text-amazon-blue' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 1 ? 'bg-amazon-blue text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="font-semibold">Shipping</span>
            </div>
            
            <div className="flex-1 h-1 mx-4 bg-gray-200">
              <div className={`h-full ${step >= 2 ? 'bg-amazon-blue' : ''}`} style={{ width: step >= 2 ? '100%' : '0%' }}></div>
            </div>
            
            <div className={`flex items-center ${step >= 2 ? 'text-amazon-blue' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 2 ? 'bg-amazon-blue text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="font-semibold">Payment</span>
            </div>
            
            <div className="flex-1 h-1 mx-4 bg-gray-200">
              <div className={`h-full ${step >= 3 ? 'bg-amazon-blue' : ''}`} style={{ width: step >= 3 ? '100%' : '0%' }}></div>
            </div>
            
            <div className={`flex items-center ${step >= 3 ? 'text-amazon-blue' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 3 ? 'bg-amazon-blue text-white' : 'bg-gray-200'}`}>
                3
              </div>
              <span className="font-semibold">Review</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <FaTruck className="mr-2" />
                  Shipping Address
                </h2>
                
                <form onSubmit={handleAddressSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={shippingAddress.fullName}
                        onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2">Country</label>
                      <select
                        value={shippingAddress.country}
                        onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Street Address</label>
                    <input
                      type="text"
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="block text-gray-700 mb-2">City</label>
                      <input
                        type="text"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2">State</label>
                      <input
                        type="text"
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-2">ZIP Code</label>
                      <input
                        type="text"
                        value={shippingAddress.zipCode}
                        onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                        required
                      />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-amazon-yellow text-amazon-blue py-3 rounded-md font-semibold hover:bg-orange-400 transition"
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <FaCreditCard className="mr-2" />
                  Payment Method
                </h2>
                
                <form onSubmit={handlePaymentSubmit}>
                  <div className="mb-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="payment"
                          value="credit-card"
                          checked={paymentMethod === 'credit-card'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-2"
                        />
                        Credit Card
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="payment"
                          value="paypal"
                          checked={paymentMethod === 'paypal'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-2"
                        />
                        PayPal
                      </label>
                    </div>
                    
                    {paymentMethod === 'credit-card' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Card Number</label>
                          <input
                            type="text"
                            value={cardDetails.cardNumber}
                            onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                            required
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-gray-700 mb-2">Expiry Date</label>
                            <input
                              type="text"
                              value={cardDetails.expiryDate}
                              onChange={(e) => setCardDetails({...cardDetails, expiryDate: e.target.value})}
                              placeholder="MM/YY"
                              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                              required
                            />
                          </div>
                          
                          <div>
                            <label className="block text-gray-700 mb-2">CVV</label>
                            <input
                              type="text"
                              value={cardDetails.cvv}
                              onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                              placeholder="123"
                              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-amazon-blue"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === 'paypal' && (
                      <div className="text-center py-8">
                        <p className="text-gray-600">You will be redirected to PayPal to complete your payment</p>
                      </div>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-amazon-yellow text-amazon-blue py-3 rounded-md font-semibold hover:bg-orange-400 transition"
                  >
                    Review Order
                  </button>
                </form>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <FaLock className="mr-2" />
                  Review Your Order
                </h2>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Shipping Address</h3>
                  <p className="text-gray-700">
                    {shippingAddress.fullName}<br />
                    {shippingAddress.address}<br />
                    {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                    {shippingAddress.country}
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="text-amazon-blue hover:text-amazon-light-blue mt-2"
                  >
                    Edit
                  </button>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Payment Method</h3>
                  <p className="text-gray-700">
                    {paymentMethod === 'credit-card' ? 'Credit Card ending in ' + cardDetails.cardNumber.slice(-4) : 'PayPal'}
                  </p>
                  <button
                    onClick={() => setStep(2)}
                    className="text-amazon-blue hover:text-amazon-light-blue mt-2"
                  >
                    Edit
                  </button>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Order Items</h3>
                  <div className="space-y-2">
                    {cartState.items.map((item) => (
                      <div key={item.product.id} className="flex justify-between">
                        <span className="text-gray-700">
                          {item.product.title} x {item.quantity}
                        </span>
                        <span className="font-semibold">
                          ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-amazon-orange text-white py-3 rounded-md font-semibold hover:bg-orange-600 transition"
                >
                  Place Your Order
                </button>
                
                <p className="text-sm text-gray-600 mt-4 text-center">
                  By placing your order, you agree to Amazon's Conditions of Use and Privacy Notice.
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items ({cartState.itemCount})</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Order Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold mb-2">Delivery Estimate</h3>
                <p className="text-sm text-gray-600">
                  Standard Delivery: 3-5 business days<br />
                  Express Delivery: 1-2 business days
                </p>
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <h3 className="font-semibold mb-2">Return Policy</h3>
                <p className="text-sm text-gray-600">
                  Easy returns within 30 days of delivery. Most items can be returned for free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;