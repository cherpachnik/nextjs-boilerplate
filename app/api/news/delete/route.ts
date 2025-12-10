import { NextResponse } from 'next/server';

  const SECRET = process.env.ADMIN_SECRET || 'MineStates@2025';
  let news: any[] = [];

  export async function DELETE(req: Request) {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    const secret = url.searchParams.get('secret');
    if (secret !== SECRET) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    if (!id) return NextResponse.json({ error: 'missing id' }, { status: 400 });

    const before = news.length;
    news = news.filter(n => n.id !== id);
    if (news.length === before) return NextResponse.json({ error: 'not found' }, { status: 404 });

    return NextResponse.json({ ok: true });
  }
