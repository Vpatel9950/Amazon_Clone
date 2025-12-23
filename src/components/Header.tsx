import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/UserContext';

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state: cartState } = useCart();
  const { state: authState, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-amazon-blue text-white">
      <div className="container mx-auto px-4 py-2">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold text-amazon-yellow">amazon</div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="flex w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-grow px-4 py-2 text-black rounded-l-md focus:outline-none"
              />
              <button
                type="submit"
                className="bg-amazon-yellow px-4 py-2 rounded-r-md hover:bg-orange-400 transition"
              >
                <FaSearch className="text-amazon-blue" />
              </button>
            </div>
          </form>

          {/* Right Side Items */}
          <div className="flex items-center space-x-4">
            {/* User Account */}
            {authState.isAuthenticated ? (
              <div className="relative group hidden md:block">
                <div className="flex items-center cursor-pointer">
                  <FaUser className="mr-1" />
                  <span className="text-sm">Hello, {authState.user?.name.split(' ')[0]}</span>
                </div>
                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-2">
                    <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">Your Account</Link>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hidden md:block">
                <div className="flex flex-col">
                  <span className="text-xs">Hello, sign in</span>
                  <span className="text-sm font-bold">Account & Lists</span>
                </div>
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="relative">
              <div className="flex items-center">
                <FaShoppingCart className="text-2xl" />
                <span className="ml-1">{cartState.itemCount}</span>
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="mt-2 md:hidden">
          <div className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-grow px-4 py-2 text-black rounded-l-md focus:outline-none"
            />
            <button
              type="submit"
              className="bg-amazon-yellow px-4 py-2 rounded-r-md hover:bg-orange-400 transition"
            >
              <FaSearch className="text-amazon-blue" />
            </button>
          </div>
        </form>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="space-y-2">
              {authState.isAuthenticated ? (
                <>
                  <div className="py-2 border-b border-gray-700">
                    <span className="font-bold">Hello, {authState.user?.name}</span>
                  </div>
                  <Link to="/account" className="block py-2 hover:text-amazon-yellow">Your Account</Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left py-2 hover:text-amazon-yellow"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/login" className="block py-2 hover:text-amazon-yellow">Sign In</Link>
              )}
              <Link to="/" className="block py-2 hover:text-amazon-yellow">Home</Link>
              <Link to="/deals" className="block py-2 hover:text-amazon-yellow">Today's Deals</Link>
              <Link to="/orders" className="block py-2 hover:text-amazon-yellow">Orders</Link>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Bar */}
      <div className="bg-amazon-light-blue hidden md:block">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-6 py-2">
            <Link to="/" className="hover:text-amazon-yellow transition">Home</Link>
            <Link to="/deals" className="hover:text-amazon-yellow transition">Today's Deals</Link>
            <Link to="/electronics" className="hover:text-amazon-yellow transition">Electronics</Link>
            <Link to="/fashion" className="hover:text-amazon-yellow transition">Fashion</Link>
            <Link to="/home" className="hover:text-amazon-yellow transition">Home & Kitchen</Link>
            <Link to="/orders" className="hover:text-amazon-yellow transition">Orders</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;