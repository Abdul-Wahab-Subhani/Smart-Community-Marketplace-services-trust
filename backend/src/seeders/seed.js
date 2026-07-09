/**
 * Seed script — populates the database with demo users, products, services,
 * bookings, reviews, and notifications so the app is immediately explorable.
 *
 * Usage:
 *   npm run seed            (populate)
 *   npm run seed:destroy    (wipe all collections)
 */
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '../../.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Product = require('../models/Product');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Notification = require('../models/Notification');
const Favorite = require('../models/Favorite');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const Report = require('../models/Report');

const { LISTING_STATUS, BOOKING_STATUS, NOTIFICATION_TYPES } = require('../config/constants');

const destroyData = async () => {
  await Promise.all([
    User.deleteMany(), Product.deleteMany(), Service.deleteMany(), Booking.deleteMany(),
    Review.deleteMany(), Notification.deleteMany(), Favorite.deleteMany(),
    Conversation.deleteMany(), Message.deleteMany(), Report.deleteMany(),
  ]);
  console.log('[seed] All collections cleared');
};

const seedData = async () => {
  await destroyData();

  // ---------- Users ----------
  const admin = await User.create({
    name: 'Admin User', email: 'admin@smartcommunity.local', password: 'Admin@123', role: 'admin',
    bio: 'Platform administrator', location: { city: 'Lahore', country: 'Pakistan' },
  });

  const [amelia, ravi, sofia, daniel, priya] = await Promise.all([
    User.create({
      name: 'Amelia Chen', email: 'amelia@example.com', password: 'Password@123',
      bio: 'Freelance graphic designer with 6 years of experience crafting brand identities.',
      location: { city: 'San Francisco', country: 'USA' }, skills: ['Graphic Designing', 'Branding', 'Illustration'],
    }),
    User.create({
      name: 'Ravi Kumar', email: 'ravi@example.com', password: 'Password@123',
      bio: 'Full-stack web developer specializing in React and Node.js.',
      location: { city: 'Bengaluru', country: 'India' }, skills: ['Web Development', 'React', 'Node.js'],
    }),
    User.create({
      name: 'Sofia Martinez', email: 'sofia@example.com', password: 'Password@123',
      bio: 'Professional photographer covering events, portraits, and products.',
      location: { city: 'Austin', country: 'USA' }, skills: ['Photography', 'Photo Editing'],
    }),
    User.create({
      name: 'Daniel Okafor', email: 'daniel@example.com', password: 'Password@123',
      bio: 'Handyman and home services specialist. Reliable, insured, and punctual.',
      location: { city: 'Toronto', country: 'Canada' }, skills: ['Home Services', 'Plumbing', 'Electrical'],
    }),
    User.create({
      name: 'Priya Sharma', email: 'priya@example.com', password: 'Password@123',
      bio: 'Buyer and hobbyist collector looking for good local deals.',
      location: { city: 'Lahore', country: 'Pakistan' }, skills: [],
    }),
  ]);

  console.log('[seed] Users created');

  // ---------- Products ----------
  const products = await Product.insertMany([
    {
      seller: ravi._id, title: 'Mechanical Keyboard (Barely Used)',
      description: 'RGB backlit mechanical keyboard, hot-swappable switches, includes original box.',
      price: 65, category: 'Electronics', condition: 'used-like-new', status: LISTING_STATUS.ACTIVE,
      images: [], location: { city: 'Bengaluru', country: 'India' },
    },
    {
      seller: sofia._id, title: 'Canon 50mm f/1.8 Lens',
      description: 'Sharp portrait lens, minor cosmetic wear, works flawlessly.',
      price: 120, category: 'Electronics', condition: 'used-good', status: LISTING_STATUS.ACTIVE,
      images: [], location: { city: 'Austin', country: 'USA' },
    },
    {
      seller: amelia._id, title: 'Wooden Study Desk',
      description: 'Solid oak desk, 120x60cm, minimal scratches, great for a home office.',
      price: 90, category: 'Furniture', condition: 'used-good', status: LISTING_STATUS.ACTIVE,
      images: [], location: { city: 'San Francisco', country: 'USA' },
    },
    {
      seller: daniel._id, title: 'Cordless Drill Set',
      description: 'Complete drill set with multiple bits and a spare battery.',
      price: 45, category: 'Home & Garden', condition: 'used-like-new', status: LISTING_STATUS.PENDING,
      images: [], location: { city: 'Toronto', country: 'Canada' },
    },
    {
      seller: ravi._id, title: 'Standing Desk Converter',
      description: 'Adjustable height converter, fits dual monitor setup.',
      price: 75, category: 'Furniture', condition: 'new', status: LISTING_STATUS.ACTIVE,
      images: [], location: { city: 'Bengaluru', country: 'India' },
    },
  ]);
  console.log('[seed] Products created');

  // ---------- Services ----------
  const services = await Service.insertMany([
    {
      provider: amelia._id, title: 'Modern Logo & Brand Identity Design',
      description: 'I will design a modern, memorable logo plus a mini brand guide (colors, fonts, usage).',
      category: 'Graphic Designing', price: 150, priceType: 'fixed', deliveryTimeDays: 4,
      availability: 'available', status: LISTING_STATUS.ACTIVE, portfolioImages: [],
      location: { city: 'San Francisco', country: 'USA' }, ratingAvg: 4.8, ratingCount: 2,
    },
    {
      provider: ravi._id, title: 'Full-Stack Web App Development (React + Node)',
      description: 'End-to-end development of a responsive web application with a REST API backend.',
      category: 'Web Development', price: 800, priceType: 'fixed', deliveryTimeDays: 14,
      availability: 'available', status: LISTING_STATUS.ACTIVE, portfolioImages: [],
      location: { city: 'Bengaluru', country: 'India' }, ratingAvg: 5, ratingCount: 1,
    },
    {
      provider: sofia._id, title: 'Event & Portrait Photography Session',
      description: '2-hour photo session with 30+ edited high-resolution photos delivered.',
      category: 'Photography', price: 200, priceType: 'fixed', deliveryTimeDays: 3,
      availability: 'available', status: LISTING_STATUS.ACTIVE, portfolioImages: [],
      location: { city: 'Austin', country: 'USA' }, ratingAvg: 0, ratingCount: 0,
    },
    {
      provider: daniel._id, title: 'Home Repair & Handyman Services',
      description: 'General home repairs — plumbing, electrical fixtures, furniture assembly.',
      category: 'Home Services', price: 40, priceType: 'hourly', deliveryTimeDays: 1,
      availability: 'available', status: LISTING_STATUS.ACTIVE, portfolioImages: [],
      location: { city: 'Toronto', country: 'Canada' }, ratingAvg: 0, ratingCount: 0,
    },
    {
      provider: amelia._id, title: 'Social Media Content Pack (10 posts)',
      description: 'A set of 10 on-brand social media graphics ready to post.',
      category: 'Digital Marketing', price: 90, priceType: 'fixed', deliveryTimeDays: 5,
      availability: 'busy', status: LISTING_STATUS.PENDING, portfolioImages: [],
      location: { city: 'San Francisco', country: 'USA' },
    },
  ]);
  console.log('[seed] Services created');

  // ---------- Bookings ----------
  const booking1 = await Booking.create({
    service: services[0]._id, buyer: priya._id, provider: amelia._id,
    preferredDate: new Date(Date.now() + 5 * 86400000), preferredTime: '10:00 AM',
    notes: 'Need it for a startup launch next month.', priceAtBooking: services[0].price,
    status: BOOKING_STATUS.COMPLETED,
    statusHistory: [
      { status: BOOKING_STATUS.PENDING, note: 'Booking requested' },
      { status: BOOKING_STATUS.ACCEPTED, note: 'Accepted by provider' },
      { status: BOOKING_STATUS.COMPLETED, note: 'Marked complete' },
    ],
  });

  const booking2 = await Booking.create({
    service: services[1]._id, buyer: sofia._id, provider: ravi._id,
    preferredDate: new Date(Date.now() + 10 * 86400000), preferredTime: '2:00 PM',
    notes: 'Portfolio website with booking form.', priceAtBooking: services[1].price,
    status: BOOKING_STATUS.ACCEPTED,
    statusHistory: [
      { status: BOOKING_STATUS.PENDING, note: 'Booking requested' },
      { status: BOOKING_STATUS.ACCEPTED, note: 'Accepted by provider' },
    ],
  });

  await Booking.create({
    service: services[3]._id, buyer: priya._id, provider: daniel._id,
    preferredDate: new Date(Date.now() + 2 * 86400000), preferredTime: '9:00 AM',
    notes: 'Leaky kitchen faucet needs fixing.', priceAtBooking: services[3].price,
    status: BOOKING_STATUS.PENDING,
    statusHistory: [{ status: BOOKING_STATUS.PENDING, note: 'Booking requested' }],
  });

  console.log('[seed] Bookings created');

  // ---------- Reviews ----------
  await Review.create({
    reviewer: priya._id, targetUser: amelia._id, targetType: 'Service', targetId: services[0]._id,
    booking: booking1._id, rating: 5, comment: 'Amazing work! Delivered ahead of schedule and exceeded expectations.',
  });
  await Review.create({
    reviewer: daniel._id, targetUser: amelia._id, targetType: 'Service', targetId: services[0]._id,
    rating: 4.6 > 5 ? 5 : 5, comment: 'Great communication and solid design sense.',
  });
  await Review.create({
    reviewer: sofia._id, targetUser: ravi._id, targetType: 'Service', targetId: services[1]._id,
    rating: 5, comment: 'Ravi built exactly what I needed and explained everything clearly.',
  });

  amelia.ratingAvg = 4.8; amelia.ratingCount = 2; await amelia.save();
  ravi.ratingAvg = 5; ravi.ratingCount = 1; await ravi.save();

  console.log('[seed] Reviews created');

  // ---------- Favorites ----------
  await Favorite.create({ user: priya._id, targetType: 'Product', targetId: products[0]._id });
  await Favorite.create({ user: priya._id, targetType: 'Service', targetId: services[2]._id });

  // ---------- Conversation + Messages ----------
  const conversation = await Conversation.create({
    participants: [priya._id, amelia._id], relatedType: 'Service', relatedId: services[0]._id,
    lastMessage: "Sounds great, let's get started!", lastMessageAt: new Date(),
  });
  await Message.insertMany([
    { conversation: conversation._id, sender: priya._id, text: 'Hi! I love your portfolio, can we discuss the logo project?', readBy: [priya._id, amelia._id] },
    { conversation: conversation._id, sender: amelia._id, text: "Of course! I'd love to hear more about your brand.", readBy: [priya._id, amelia._id] },
    { conversation: conversation._id, sender: priya._id, text: "Sounds great, let's get started!", readBy: [priya._id] },
  ]);
  console.log('[seed] Conversation + messages created');

  // ---------- Notifications ----------
  await Notification.create({
    user: amelia._id, type: NOTIFICATION_TYPES.NEW_REVIEW, message: 'You received a new 5-star review',
    link: `/profile/${amelia._id}`,
  });
  await Notification.create({
    user: ravi._id, type: NOTIFICATION_TYPES.BOOKING_REQUEST, message: 'New booking request for "Full-Stack Web App Development (React + Node)"',
    link: `/bookings/${booking2._id}`,
  });

  console.log('[seed] Notifications created');
  console.log('\n[seed] Demo accounts (password for all non-admin users: Password@123):');
  console.log('  Admin:  admin@smartcommunity.local / Admin@123');
  console.log('  User:   amelia@example.com / Password@123 (designer)');
  console.log('  User:   ravi@example.com / Password@123 (web developer)');
  console.log('  User:   sofia@example.com / Password@123 (photographer)');
  console.log('  User:   daniel@example.com / Password@123 (handyman)');
  console.log('  User:   priya@example.com / Password@123 (buyer)');
};

const run = async () => {
  await connectDB();
  const shouldDestroy = process.argv.includes('--destroy');

  if (shouldDestroy) {
    await destroyData();
  } else {
    await seedData();
  }

  await mongoose.connection.close();
  console.log('[seed] Done. Connection closed.');
  process.exit(0);
};

run().catch((err) => {
  console.error('[seed] Error:', err);
  process.exit(1);
});
