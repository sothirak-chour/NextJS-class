
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request:NextRequest) {

  const loginRequest = await request.json();
  
  const response = await fetch (`${process.env.ISHOP_API_URL}/auth/login` , {
    method: "POST",
    headers : {
      'Content-Type' : 'application/json'
    },
    body : JSON.stringify(loginRequest)
  })

  const data = await response.json();

  const refreshToken:string = data?.refreshToken;
  const tokenName = `${process.env.COOKIE_NAME}`;

  const cookieValue = await cookies(); cookieValue.set(tokenName, refreshToken,{
    httpOnly: true,
    sameSite: 'lax',
    // maxAge : 0
  })

  

  return NextResponse.json(data);

}

