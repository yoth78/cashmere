import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { addBookingInternalNote, BookingStatus, updateBookingStatus } from '@/lib/db';

const VALID_STATUSES: BookingStatus[] = ['New', 'Contacted', 'Confirmed', 'Completed'];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const bookingId = Number(id);
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    return NextResponse.json({ error: 'Invalid booking ID' }, { status: 400 });
  }

  const body = await req.json();
  let updatedBooking = null;
  let addedNote = null;

  if (body.status) {
    if (!VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: 'Invalid booking status' }, { status: 400 });
    }
    updatedBooking = updateBookingStatus(bookingId, body.status);
    if (!updatedBooking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
  }

  if (body.note && String(body.note).trim()) {
    addedNote = addBookingInternalNote(
      bookingId,
      String(body.note).trim(),
      body.author ? String(body.author).trim() : 'Christina Mishell (Admin)'
    );
  }

  return NextResponse.json({ booking: updatedBooking, note: addedNote });
}
