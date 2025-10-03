import { users } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import bcrypt from 'bcryptjs';
import { generateToken } from '@/lib/jwt';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return apiResponse(400, 'Email and password are required.');
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return apiResponse(401, 'Invalid credentials.');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return apiResponse(401, 'Invalid credentials.');
    }
    
    const token = generateToken(user);

    // Remove password from user data before sending
    const { password: _, ...userWithoutPassword } = user;
    
    return apiResponse(200, 'Login successful.', { 
      token,
      user: userWithoutPassword 
    });

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}
