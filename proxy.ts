import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Nunca intercepta /login ou /register
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;

  if (!token) {
    console.log("Sem token no cookie, redirecionando para /login");
    return NextResponse.redirect(new URL("/login", req.url));
  }
  console.log("FRONTEND SECRET:", JSON.stringify(process.env.JWT_SECRET));
  try {
    console.log("FRONTEND SECRET:", JSON.stringify(process.env.JWT_SECRET));
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch (error) {
    console.log("Erro ao validar JWT:", error);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/tasks/:path*",
  ],
};
