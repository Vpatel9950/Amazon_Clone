import React from 'react';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  const price = item.product.discountPrice || item.product.price;
  const total = price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-center border-b py-4">
      <div className="flex-shrink-0 w-32 h-32">
        <img
          src={item.product.image}
          alt={item.product.title}
          className="w-full h-full object-cover rounded-md"
        />
      </div>
      
      <div className="flex-grow mt-4 sm:mt-0 sm:ml-6">
        <h3 className="text-lg font-semibold">{item.product.title}</h3>
        <p className="text-gray-600 mt-1">{item.product.category}</p>
        
        <div className="flex items-center mt-2">
          <span className={`inline-block px-2 py-1 text-xs rounded-full ${item.product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {item.product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
      
      <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col items-end">
        <div className="text-xl font-bold mb-4">${total.toFixed(2)}</div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center border rounded-md">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="px-3 py-1 hover:bg-gray-100"
            >
              <FaMinus />
            </button>
            <span className="px-4 py-1">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="px-3 py-1 hover:bg-gray-100"
            >
              <FaPlus />
            </button>
          </div>
          
          <button
            onClick={() => removeFromCart(item.product.id)}
            className="text-red-500 hover:text-red-700"
          >
            <FaTrash />
          </button>
        </div>
        
        <div className="mt-2 text-sm text-gray-600">
          ${price.toFixed(2)} each
        </div>
      </div>
    </div>
  );
};

export default CartItem;