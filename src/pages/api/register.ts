import type { NextApiRequest, NextApiResponse } from 'next';
import { findUserByEmail, addUser } from '../../lib/users';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ 
        message: 'Name, email, and password are required' 
      });
    }

    if (password.length < 4) {
      return res.status(400).json({ 
        message: 'Password must be at least 4 characters' 
      });
    }

    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ 
        message: 'This email is already registered' 
      });
    }

    const newUser = addUser(name, email, password);
    return res.status(201).json({ 
      message: 'Registration successful! You can now login.', 
      userId: newUser.id 
    });
  } catch {
    return res.status(500).json({ 
      message: 'Something went wrong. Please try again.' 
    });
  }
}
