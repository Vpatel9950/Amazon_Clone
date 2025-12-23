import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-amazon-light-blue text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-amazon-yellow">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-amazon-yellow">Careers</Link></li>
              <li><Link to="/press" className="hover:text-amazon-yellow">Press Releases</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Make Money with Us</h3>
            <ul className="space-y-2">
              <li><Link to="/sell" className="hover:text-amazon-yellow">Sell on Amazon</Link></li>
              <li><Link to="/affiliate" className="hover:text-amazon-yellow">Become an Affiliate</Link></li>
              <li><Link to="/advertise" className="hover:text-amazon-yellow">Advertise Your Products</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Amazon Payment</h3>
            <ul className="space-y-2">
              <li><Link to="/pay" className="hover:text-amazon-yellow">Amazon Business Card</Link></li>
              <li><Link to="/shop" className="hover:text-amazon-yellow">Shop with Points</Link></li>
              <li><Link to="/reload" className="hover:text-amazon-yellow">Reload Your Balance</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Let Us Help You</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="hover:text-amazon-yellow">Help Center</Link></li>
              <li><Link to="/shipping" className="hover:text-amazon-yellow">Shipping & Delivery</Link></li>
              <li><Link to="/returns" className="hover:text-amazon-yellow">Returns & Replacements</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Amazon Clone. This is a demo project for educational purposes.
          </p>
          <p className="text-xs mt-2 text-gray-400">
            Not the real Amazon.com. This is a React practice project.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;