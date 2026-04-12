import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function GET(request: Request) {
  // Developer endpoints should ideally only run in development.
  if (process.env.NODE_ENV !== 'development') {
    return new NextResponse('Not found', { status: 404 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return new NextResponse(
      'You must be logged in to promote your account. Please log in or sign up first.',
      { status: 401 }
    );
  }

  // Instantly promote to lawyer for testing
  const { error } = await supabase.from('profiles').update({ role: 'lawyer' }).eq('id', user.id);

  if (error) {
    return new NextResponse(error.message, { status: 500 });
  }

  // Revalidate to ensure the new role kicks in immediately
  revalidatePath('/portal', 'layout');

  // Redirect back to the portal where they will now see the firm dashboard
  const url = new URL('/portal', request.url);
  return NextResponse.redirect(url);
}
