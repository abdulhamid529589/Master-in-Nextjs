import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ name: 'Abdul Hamid', age: 20, location: 'idk' })
}
