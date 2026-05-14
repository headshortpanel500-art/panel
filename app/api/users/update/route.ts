import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

export async function PUT(req: Request) {
  try {
    await dbConnect();
    const { id, isBanned } = await req.json();
    const updatedUser = await User.findByIdAndUpdate(id, { isBanned }, { new: true });
    return NextResponse.json(updatedUser);
  } catch (err) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}