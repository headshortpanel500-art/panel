import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { username, password } = await req.json();

    // ১. ইউজারটি ডাটাবেসে আছে কি না দেখা
    const user = await User.findOne({ username });

    if (!user) {
      return NextResponse.json({ message: "Invalid User" }, { status: 401 });
    }

    // ২. পাসওয়ার্ড চেক করা
    if (user.password !== password) {
      return NextResponse.json({ message: "Wrong Password" }, { status: 401 });
    }

    // ৩. ইউজার ব্যান কি না চেক করা
    if (user.isBanned) {
      return NextResponse.json({ message: "Account Banned" }, { status: 403 });
    }

    // ৪. সাবস্ক্রিপশন মেয়াদ (Expiry) চেক করা
    const currentDate = new Date();
    if (new Date(user.expiry) < currentDate) {
      return NextResponse.json({ message: "License Expired" }, { status: 403 });
    }

    // ৫. সব ঠিক থাকলে সাকসেস
    return NextResponse.json({ 
      success: true, 
      message: "Access Granted",
      maxWindows: user.maxWindows // এটি তোমার EXE-তে পিসি লিমিট চেক করতে লাগবে
    }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ message: "Server Connection Error" }, { status: 500 });
  }
}