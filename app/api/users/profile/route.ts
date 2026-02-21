import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { executeQuery } from '@/lib/db';
import { profileSchema } from '@/lib/validation';

interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  profileImage?: string;
  createdAt: string;
}

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const users = await executeQuery<User>(
      'SELECT id, username, email, firstName, lastName, bio, profileImage, createdAt FROM users WHERE id = ?',
      [user.id]
    );

    if (users.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ user: users[0] }, { status: 200 });
  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json(
      { error: 'Failed to get profile' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validatedData = profileSchema.parse(body);

    // Update user profile
    const updates: string[] = [];
    const values: any[] = [];

    if (validatedData.firstName !== undefined) {
      updates.push('firstName = ?');
      values.push(validatedData.firstName);
    }
    if (validatedData.lastName !== undefined) {
      updates.push('lastName = ?');
      values.push(validatedData.lastName);
    }
    if (validatedData.bio !== undefined) {
      updates.push('bio = ?');
      values.push(validatedData.bio);
    }
    if (validatedData.profileImage !== undefined) {
      updates.push('profileImage = ?');
      values.push(validatedData.profileImage);
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    values.push(user.id);

    await executeQuery(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    const users = await executeQuery<User>(
      'SELECT id, username, email, firstName, lastName, bio, profileImage, createdAt FROM users WHERE id = ?',
      [user.id]
    );

    return NextResponse.json(
      { message: 'Profile updated successfully', user: users[0] },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Update profile error:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
