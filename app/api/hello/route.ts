import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    data: "hello",
    message: "Sample API response",
    timestamp: new Date().toISOString(),
  })
}
