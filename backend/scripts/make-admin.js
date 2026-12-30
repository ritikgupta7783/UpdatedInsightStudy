import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../src/model/User.models.js';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error('Usage: node scripts/make-admin.js user@example.com');
  process.exit(1);
}
if (!process.env.MONGO_URI) {
  console.error('MONGO_URI is required.');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOneAndUpdate({ email }, { $set: { role: 'admin' } }, { new: true }).select('email role');
  if (!user) throw new Error('No user found with that email.');
  console.log(`Admin role granted to ${user.email}.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
