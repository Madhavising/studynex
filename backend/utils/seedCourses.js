require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

const courses = [
  {
    title: 'First Aid at Work',
    slug: 'first-aid',
    description: 'Workplace first aid training that boosts employability and meets compliance standards.',
    price: 149.99,
    duration: '3 days',
  },
  {
    title: 'Door Supervisor Training',
    slug: 'door-supervisor',
    description: 'SIA-approved door supervisor training for licensed venue security roles.',
    price: 229.99,
    duration: '6 days',
  },
  {
    title: 'Security Guard Training',
    slug: 'security-guard',
    description: 'SIA-approved security guard training for licensed security roles.',
    price: 199.99,
    duration: '4 days',
  },
];

const seedCourses = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  for (const c of courses) {
    const exists = await Course.findOne({ slug: c.slug });
    if (exists) {
      console.log(`Skipped (already exists): ${c.slug}`);
      continue;
    }
    await Course.create(c);
    console.log(`Created: ${c.slug}`);
  }

  process.exit(0);
};

seedCourses();