import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // In production: store in DB, notify providers via SMS/email, charge for lead, etc.
    // For now: log and confirm. Add Resend, Twilio, or Supabase later.
    console.log('New lead:', body);

    // TODO: route to partners in matching city
    // Example: if location includes 'Fort Lauderdale' send to partner list

    return NextResponse.json({ success: true, message: 'Lead captured' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process lead' }, { status: 500 });
  }
}
