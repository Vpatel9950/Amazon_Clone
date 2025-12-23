import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    title: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 129.99,
    discountPrice: 99.99,
    rating: 4.5,
    reviewCount: 2345,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w-800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800'
    ],
    inStock: true,
    features: ['Noise Cancellation', '30-hour Battery', 'Wireless', 'Foldable']
  },
  {
    id: '2',
    title: 'Smart Watch Series 5',
    description: 'Advanced smartwatch with fitness tracking and heart rate monitor.',
    price: 299.99,
    rating: 4.3,
    reviewCount: 1890,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1579586337278-3fbd1c2b7c36?w=800'
    ],
    inStock: true,
    features: ['Fitness Tracking', 'Heart Rate Monitor', 'Water Resistant', 'GPS']
  },
  {
    id: '3',
    title: 'Laptop Backpack',
    description: 'Water-resistant backpack with USB charging port and laptop compartment.',
    price: 49.99,
    discountPrice: 39.99,
    rating: 4.7,
    reviewCount: 890,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1585916420730-d7f95e942d43?w=800'
    ],
    inStock: true,
    features: ['Water Resistant', 'USB Port', 'Laptop Compartment', 'Multiple Pockets']
  },
  {
    id: '4',
    title: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and built-in grinder.',
    price: 89.99,
    rating: 4.4,
    reviewCount: 1234,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
      'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800'
    ],
    inStock: true,
    features: ['Programmable', 'Thermal Carafe', 'Built-in Grinder', '24-hour Timer']
  },
  {
    id: '5',
    title: 'Fitness Tracker',
    description: 'Track your steps, calories, and sleep patterns with this advanced fitness tracker.',
    price: 79.99,
    discountPrice: 59.99,
    rating: 4.2,
    reviewCount: 4567,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=400',
    images: [
      'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=800',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
    ],
    inStock: true,
    features: ['Step Counter', 'Sleep Tracking', 'Heart Rate Monitor', 'Waterproof']
  },
  {
    id: '6',
    title: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    price: 34.99,
    rating: 4.6,
    reviewCount: 789,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=800'
    ],
    inStock: true,
    features: ['LED', 'Adjustable Brightness', 'Color Temperature Control', 'Touch Controls']
  },
  {
    id: '7',
    title: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh and cushioned soles.',
    price: 119.99,
    discountPrice: 89.99,
    rating: 4.8,
    reviewCount: 3456,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800'
    ],
    inStock: true,
    features: ['Lightweight', 'Breathable Mesh', 'Cushioned Soles', 'Non-slip']
  },
  {
    id: '8',
    title: 'External Hard Drive',
    description: '2TB portable external hard drive with USB 3.0 connectivity.',
    price: 69.99,
    rating: 4.4,
    reviewCount: 2345,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1581344986782-d1f8b8c2a6c3?w=400',
    images: [
      'https://images.unsplash.com/photo-1581344986782-d1f8b8c2a6c3?w=800',
      'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800'
    ],
    inStock: true,
    features: ['2TB Storage', 'USB 3.0', 'Portable', 'Plug & Play']
  }
];

export const categories = [
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Books',
  'Sports',
  'Beauty'
];