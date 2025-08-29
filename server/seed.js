const mongoose = require('mongoose');
require('dotenv').config();
const Expense = require('./models/Expense');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Expense.deleteMany({});
  const now = new Date();
  const samples = [];
  // create simple 6-month sample
  for (let m=0; m<6; m++) {
    const d = new Date(now.getFullYear(), now.getMonth() - m, 10);
    samples.push({ amount: 6000, category: 'Rent', date: d, description: 'Rent' });
    samples.push({ amount: 3000 + (m*200), category: 'Food', date: d, description: 'Food orders' });
    samples.push({ amount: 500 + (m*50), category: 'Travel', date: d, description: 'Transport' });
    samples.push({ amount: 800 + (m*30), category: 'Entertainment', date: d, description: 'Outings' });
  }
  await Expense.insertMany(samples);
  console.log('seeded', samples.length);
  mongoose.disconnect();
};

seed().catch(console.error);
