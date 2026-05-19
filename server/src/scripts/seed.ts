import path from 'path';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
import { User } from '../models/User';
import { Lead } from '../models/Lead';
import type { LeadSource, LeadStatus } from '../types';

const DEFAULT_PASSWORD = 'password123';

const users = [
  { name: 'Admin User', email: 'admin@example.com', role: 'admin' as const },
  { name: 'Rahul Sales', email: 'rahul@example.com', role: 'sales' as const },
  { name: 'Priya Sales', email: 'priya@example.com', role: 'sales' as const },
];

const leadTemplates: {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  ownerIndex: number;
}[] = [
  { name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', status: 'Qualified', source: 'Instagram', ownerIndex: 1 },
  { name: 'Anita Verma', email: 'anita.verma@yahoo.com', status: 'New', source: 'Website', ownerIndex: 1 },
  { name: 'Vikram Patel', email: 'vikram.patel@outlook.com', status: 'Contacted', source: 'Referral', ownerIndex: 1 },
  { name: 'Sneha Reddy', email: 'sneha.reddy@gmail.com', status: 'Lost', source: 'Instagram', ownerIndex: 1 },
  { name: 'Arjun Mehta', email: 'arjun.mehta@company.com', status: 'Qualified', source: 'Website', ownerIndex: 1 },
  { name: 'Kavya Nair', email: 'kavya.nair@gmail.com', status: 'New', source: 'Referral', ownerIndex: 1 },
  { name: 'Rohan Gupta', email: 'rohan.gupta@hotmail.com', status: 'Contacted', source: 'Instagram', ownerIndex: 2 },
  { name: 'Meera Iyer', email: 'meera.iyer@gmail.com', status: 'Qualified', source: 'Website', ownerIndex: 2 },
  { name: 'Aditya Singh', email: 'aditya.singh@outlook.com', status: 'New', source: 'Instagram', ownerIndex: 2 },
  { name: 'Divya Joshi', email: 'divya.joshi@yahoo.com', status: 'Contacted', source: 'Referral', ownerIndex: 2 },
  { name: 'Karan Malhotra', email: 'karan.malhotra@gmail.com', status: 'Lost', source: 'Website', ownerIndex: 2 },
  { name: 'Isha Kapoor', email: 'isha.kapoor@company.com', status: 'Qualified', source: 'Referral', ownerIndex: 2 },
  { name: 'Nikhil Desai', email: 'nikhil.desai@gmail.com', status: 'New', source: 'Website', ownerIndex: 1 },
  { name: 'Pooja Bansal', email: 'pooja.bansal@outlook.com', status: 'Contacted', source: 'Instagram', ownerIndex: 2 },
  { name: 'Suresh Kumar', email: 'suresh.kumar@gmail.com', status: 'Qualified', source: 'Referral', ownerIndex: 1 },
  { name: 'Tanvi Agarwal', email: 'tanvi.agarwal@yahoo.com', status: 'New', source: 'Instagram', ownerIndex: 2 },
  { name: 'Manish Chopra', email: 'manish.chopra@company.com', status: 'Lost', source: 'Website', ownerIndex: 1 },
  { name: 'Neha Saxena', email: 'neha.saxena@gmail.com', status: 'Contacted', source: 'Referral', ownerIndex: 2 },
  { name: 'Amit Tiwari', email: 'amit.tiwari@hotmail.com', status: 'Qualified', source: 'Website', ownerIndex: 1 },
  { name: 'Ritu Pandey', email: 'ritu.pandey@gmail.com', status: 'New', source: 'Instagram', ownerIndex: 2 },
  { name: 'Deepak Rao', email: 'deepak.rao@outlook.com', status: 'Contacted', source: 'Website', ownerIndex: 1 },
  { name: 'Shreya Menon', email: 'shreya.menon@gmail.com', status: 'Qualified', source: 'Instagram', ownerIndex: 2 },
];

async function seed(): Promise<void> {
  const uri = SECRETS.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Copy .env.example to server/.env or project root .env');
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  await Promise.all([Lead.deleteMany({}), User.deleteMany({})]);
  console.log('Cleared existing users and leads');

  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  const createdUsers = await User.insertMany(
    users.map((u) => ({
      ...u,
      password: hashedPassword,
    }))
  );

  console.log(`Created ${createdUsers.length} users`);

  const salesUsers = createdUsers.filter((u) => u.role === 'sales');
  const getOwner = (ownerIndex: number) => {
    const salesIndex = ownerIndex - 1;
    return salesUsers[salesIndex]?._id ?? salesUsers[0]._id;
  };

  const leads = leadTemplates.map((lead) => ({
    name: lead.name,
    email: lead.email,
    status: lead.status,
    source: lead.source,
    createdBy: getOwner(lead.ownerIndex),
  }));

  const createdLeads = await Lead.insertMany(leads);
  console.log(`Created ${createdLeads.length} leads`);

  console.log('\n--- Seed complete ---\n');
  console.log('Login credentials (password for all):', DEFAULT_PASSWORD);
  console.log('');
  users.forEach((u) => {
    console.log(`  ${u.role.padEnd(5)} → ${u.email}`);
  });
  console.log('\nAdmin sees all leads. Sales users see only their own.\n');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
