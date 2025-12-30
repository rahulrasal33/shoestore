const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

dotenv.config({ path: './server/.env' });
connectDB();

const products = [
  {
    name: 'Nike Air Max 270',
    slug: 'nike-air-max-270',
    description: 'The Nike Air Max 270 delivers a visible Air unit and modern comfort, blending iconic design with a new, progressive silhouette.',
    category: 'Running',
    images: [
      '/Nike Air Max 270.jpg',
    ],
    price: 150.00,
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 10,
  },
  {
    name: 'Adidas Ultraboost 22',
    slug: 'adidas-ultraboost-22',
    description: 'Experience incredible energy return and adaptive fit with the Adidas Ultraboost 22, designed for an elevated running experience.',
    category: 'Running',
    images: [
      '/Adidas Ultraboost 22.jpg',
    ],
    price: 180.00,
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    countInStock: 8,
  },
  {
    name: 'Puma Suede Classic',
    slug: 'puma-suede-classic',
    description: 'A timeless icon, the Puma Suede Classic boasts a rich suede upper and a comfortable stride, perfect for everyday style.',
    category: 'Casual',
    images: [
      '/Puma Suede Classic.jpg',
    ],
    price: 70.00,
    sizes: ['US 6', 'US 7', 'US 8', 'US 9', 'US 10'],
    countInStock: 15,
  },
  {
    name: 'Converse Chuck Taylor All Star',
    slug: 'converse-chuck-taylor-all-star',
    description: 'The definitive sneaker, the Chuck Taylor All Star remains a cultural icon, recognized globally for its unmistakable silhouette.',
    category: 'Casual',
    images: [
      '/Converse Chuck Taylor All Star.jpg',
    ],
    price: 60.00,
    sizes: ['US 5', 'US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 20,
  },
  {
    name: 'Vans Old Skool',
    slug: 'vans-old-skool',
    description: 'The Vans Old Skool, the first to bear the iconic sidestripe, is a low top, lace-up shoe with re-enforced toe caps to withstand repeated wear, padded collars for support and flexibility, and signature rubber waffle outsoles.',
    category: 'Skate',
    images: [
      '/Vans Old Skool.jpg',
    ],
    price: 65.00,
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 12,
  },
  {
    name: 'New Balance 990v5',
    slug: 'new-balance-990v5',
    description: 'Engineered for both performance and style, the New Balance 990v5 combines premium materials with exceptional comfort and support.',
    category: 'Running',
    images: [
      '/New Balance 990v5.avif',
    ],
    price: 175.00,
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    countInStock: 7,
  },
  {
    name: 'Jordan 1 Mid',
    slug: 'jordan-1-mid',
    description: 'Inspired by the original Air Jordan 1, the Jordan 1 Mid offers fans a chance to follow in the footsteps of greatness. Fresh color trims the clean, classic materials, injecting new energy into the familiar design.',
    category: 'Basketball',
    images: [
      '/Jordan 1 Mid.jpg',
    ],
    price: 130.00,
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 9,
  },
  {
    name: 'Reebok Club C 85',
    slug: 'reebok-club-c-85',
    description: 'Clean, simple, and iconic. The Reebok Club C 85 has been a staple since its debut, offering a timeless look and comfortable fit for any occasion.',
    category: 'Casual',
    images: [
      '/Reebok Club C 85.jpg',
    ],
    price: 75.00,
    sizes: ['US 6', 'US 7', 'US 8', 'US 9'],
    countInStock: 18,
  },
  {
    name: 'Asics GEL-Kayano 28',
    slug: 'asics-gel-kayano-28',
    description: 'The Asics GEL-Kayano 28 provides excellent stability and cushioning, making it a top choice for long-distance runners.',
    category: 'Running',
    images: [
      '/Asics GEL-Kayano 28.jpg',
    ],
    price: 160.00,
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 10,
  },
  {
    name: 'Brooks Ghost 14',
    slug: 'brooks-ghost-14',
    description: 'A runner-favorite, the Brooks Ghost 14 offers a smooth, balanced ride with soft cushioning for ultimate comfort.',
    category: 'Running',
    images: [
      '/Brooks Ghost 14.jpg',
    ],
    price: 130.00,
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    countInStock: 12,
  },
  {
    name: 'Hoka One One Clifton 8',
    slug: 'hoka-one-one-clifton-8',
    description: 'The Hoka One One Clifton 8 is a lightweight, everyday trainer with a plush feel and a smooth transition.',
    category: 'Running',
    images: [
      '/Hoka One One Clifton 8.jpg',
    ],
    price: 140.00,
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    countInStock: 9,
  },
  {
    name: 'Salomon Speedcross 5',
    slug: 'salomon-speedcross-5',
    description: 'Designed for rugged trails, the Salomon Speedcross 5 offers aggressive grip, precise foothold, and a comfortable fit.',
    category: 'Trail',
    images: [
      '/Salomon Speedcross 5.jpg',
    ],
    price: 130.00,
    sizes: ['US 9', 'US 10', 'US 11'],
    countInStock: 7,
  },
  // {
  //   name: 'Mizuno Wave Rider 25',
  //   slug: 'mizuno-wave-rider-25',
  //   description: 'The Mizuno Wave Rider 25 delivers a smooth and responsive ride with a new MIZUNO ENERZY foam for enhanced cushioning.',
  //   category: 'Running',
  //   images: [
  //     'https://picsum.photos/seed/mizuno-wave-rider-25/400/300',
  //     'https://picsum.photos/seed/mizuno-wave-rider-25-side/400/300',
  //   ],
  //   price: 135.00,
  //   sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
  //   countInStock: 11,
  // },
  // {
  //   name: 'Saucony Kinvara 12',
  //   slug: 'saucony-kinvara-12',
  //   description: 'The Saucony Kinvara 12 is a lightweight, flexible trainer that feels fast and responsive, perfect for up-tempo runs.',
  //   category: 'Running',
  //   images: [
  //     'https://picsum.photos/seed/saucony-kinvara-12/400/300',
  //     'https://picsum.photos/seed/saucony-kinvara-12-side/400/300',
  //   ],
  //   price: 110.00,
  //   sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
  //   countInStock: 14,
  // },
  {
    name: 'Altra Lone Peak 5',
    slug: 'altra-lone-peak-5',
    description: 'The Altra Lone Peak 5 is a versatile trail runner with a roomy toe box, zero-drop platform, and grippy outsole.',
    category: 'Trail',
    images: [
      '/Altra Lone Peak 5.jpg',
    ],
    price: 130.00,
    sizes: ['US 9', 'US 10', 'US 11', 'US 12'],
    countInStock: 8,
  },
  // {
  //   name: 'La Sportiva Bushido II',
  //   slug: 'la-sportiva-bushido-ii',
  //   description: 'The La Sportiva Bushido II is a technical trail running shoe with enhanced cushioning, a sticky outsole, and a secure fit.',
  //   category: 'Trail',
  //   images: [
  //     'https://picsum.photos/seed/la-sportiva-bushido-ii/400/300',
  //     'https://picsum.photos/seed/la-sportiva-bushido-ii-side/400/300',
  //   ],
  //   price: 130.00,
  //   sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
  //   countInStock: 6,
  // }
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    // Create an admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash: '123456', // Will be hashed by pre-save hook
      isAdmin: true,
      isVerified: true,
    });

    const sampleProducts = products.map((product) => {
      return { ...product };
    });

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
