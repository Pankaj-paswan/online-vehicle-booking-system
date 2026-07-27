const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');

const app = express();
app.use(cors());
app.use(express.json());

const seedAdminUser = async () => {
  const adminEmail = 'admin@example.com';
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: 'Admin@1234',
      role: 'admin',
      phone: '1234567890',
      licenseNumber: 'ADMIN001'
    });
    console.log('Admin account created: admin@example.com / Admin@1234');
  } else {
    console.log('Admin account ready: admin@example.com');
  }
};

const seedVehicles = async () => {
  const sampleVehicles = [
    {
      name: 'City Cruiser',
      type: 'Car',
      model: 'Honda Civic',
      year: 2023,
      pricePerDay: 55,
      features: ['AC', 'GPS', 'Auto Transmission'],
      images: ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Metro Glide',
      type: 'Bike',
      model: 'Yamaha R15',
      year: 2022,
      pricePerDay: 20,
      features: ['Fuel Efficient', 'Easy Parking', 'Helmet Included'],
      images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80'],
      availableCount: 3,
      isAvailable: true
    },
    {
      name: 'Family Shuttle',
      type: 'Van',
      model: 'Toyota Hiace',
      year: 2021,
      pricePerDay: 70,
      features: ['Spacious Cabin', 'Luggage Space', 'Air Conditioning'],
      images: ['https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Skyline X',
      type: 'Car',
      model: 'Toyota Corolla',
      year: 2024,
      pricePerDay: 60,
      features: ['Hybrid', 'Bluetooth', 'Lane Assist'],
      images: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Urban Sprint',
      type: 'Bike',
      model: 'Honda CBR',
      year: 2023,
      pricePerDay: 25,
      features: ['Sporty', 'Quick Start', 'Helmet Included'],
      images: ['https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Trail Master',
      type: 'Jeep',
      model: 'Jeep Wrangler',
      year: 2022,
      pricePerDay: 85,
      features: ['Off-road', 'Roof Rack', '4WD'],
      images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Cargo Titan',
      type: 'Truck',
      model: 'Ford F-150',
      year: 2021,
      pricePerDay: 95,
      features: ['Heavy Duty', 'Cargo Bed', 'Towing Ready'],
      images: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Executive Lux',
      type: 'Car',
      model: 'Mercedes C-Class',
      year: 2024,
      pricePerDay: 110,
      features: ['Leather Seats', 'Sunroof', 'Premium Audio'],
      images: ['https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Adventure Pro',
      type: 'SUV',
      model: 'Toyota Fortuner',
      year: 2023,
      pricePerDay: 90,
      features: ['7 Seats', 'Cruise Control', 'High Ground Clearance'],
      images: ['https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'City Echo',
      type: 'Car',
      model: 'Hyundai Elantra',
      year: 2022,
      pricePerDay: 48,
      features: ['Fuel Efficient', 'Compact', 'Smart Key'],
      images: ['https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Roadster GT',
      type: 'Bike',
      model: 'BMW G310R',
      year: 2023,
      pricePerDay: 35,
      features: ['ABS', 'LED Lights', 'Sporty'],
      images: ['https://images.unsplash.com/photo-1568541034894-8f2c3174d1b1?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Family Max',
      type: 'Van',
      model: 'Mercedes Sprinter',
      year: 2022,
      pricePerDay: 105,
      features: ['Large Cabin', 'Comfort Seats', 'Rear AC'],
      images: ['https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Desert Rider',
      type: 'Bike',
      model: 'Royal Enfield Himalayan',
      year: 2021,
      pricePerDay: 30,
      features: ['Touring', 'Long Seat', 'Rugged'],
      images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Nexa Drive',
      type: 'Car',
      model: 'Suzuki Baleno',
      year: 2023,
      pricePerDay: 50,
      features: ['Economy', 'Touchscreen', 'Rear Camera'],
      images: ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Metro Cruiser',
      type: 'Car',
      model: 'Nissan Sunny',
      year: 2022,
      pricePerDay: 45,
      features: ['Easy Handling', 'Air Conditioning', 'Fuel Saver'],
      images: ['https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    },
    {
      name: 'Peak Voyager',
      type: 'SUV',
      model: 'Mahindra Thar',
      year: 2024,
      pricePerDay: 100,
      features: ['Rugged', 'Open Roof', 'Off-road'],
      images: ['https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Electric Glide',
      type: 'Car',
      model: 'Tesla Model 3',
      year: 2024,
      pricePerDay: 130,
      features: ['Electric', 'Autopilot', 'Fast Charge'],
      images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Harbor Hauler',
      type: 'Truck',
      model: 'Isuzu D-Max',
      year: 2023,
      pricePerDay: 88,
      features: ['Strong Pickup', 'Towing', 'Utility Bed'],
      images: ['https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Vista Luxe',
      type: 'SUV',
      model: 'Volkswagen Tiguan',
      year: 2023,
      pricePerDay: 82,
      features: ['Premium Cabin', 'Large Trunk', 'Smart Controls'],
      images: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80'],
      availableCount: 1,
      isAvailable: true
    },
    {
      name: 'Compact Nova',
      type: 'Car',
      model: 'Kia Rio',
      year: 2022,
      pricePerDay: 42,
      features: ['Compact', 'Budget Friendly', 'Modern Design'],
      images: ['https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'],
      availableCount: 2,
      isAvailable: true
    }
  ];

  for (const vehicle of sampleVehicles) {
    await Vehicle.updateOne(
      { name: vehicle.name, model: vehicle.model },
      { $setOnInsert: vehicle },
      { upsert: true }
    );
  }

  const totalVehicles = await Vehicle.countDocuments();
  console.log(`Seeded vehicles. Total vehicles available: ${totalVehicles}`);
};

const initializeData = async () => {
  await seedAdminUser();
  await seedVehicles();
};

connectDB()
  .then(() => initializeData())
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

app.get('/', (req, res) => {
  res.send('Vehicle booking system is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 5000;