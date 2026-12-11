require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const exists = await User.findOne({ email: 'admin@harvee.com' });
  if (exists) {
    console.log('Admin already exists');
  } else {
    await User.create({
      name: 'Super Admin',
      email: 'admin@harvee.com',
      password: 'Admin@123',
      role: 'admin',
    });
    console.log('Admin created: admin@harvee.com / Admin@123');
  }
  process.exit(0);
};

seedAdmin();