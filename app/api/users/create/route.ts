import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect'; // তোমার ডাটাবেস কানেকশন ফাইল
import User from '@/models/User';

export async function POST(req: Request) {
  await dbConnect();
  const { username, password, days, maxWindows } = await req.json();

  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + days);

  try {
    const newUser = await User.create({
      username,
      password,
      maxWindows,
      expiry: expiryDate
    });
    return NextResponse.json(newUser, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }
}