
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {

  const registerRequest = await request.json();

  const response = await fetch(`${process.env.ISHOP_API_URL}/auth/register`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(registerRequest)
  });

  const data = await response.json();

  return NextResponse.json(data, {
    status: response.status
  });

}
