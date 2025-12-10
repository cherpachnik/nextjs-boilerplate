import { NextResponse } from 'next/server';

  const SECRET = process.env.ADMIN_SECRET || 'MineStates@2025';
  let news: any[] = [];

  export async function GET() {
    return NextResponse.json(news);
  }

  export async function POST(req: Request) {
    const body = await req.json();
    const { title, body: text, author, image, imageType, secret } = body;
    if (secret !== SECRET) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    if (!title || !text || !author || !image) return NextResponse.json({ error: 'bad input' }, { status: 400 });

    const item = {
      id: crypto.randomUUID(),
      title,
      body: text,
      author,
      image,
      imageType,
      date: new Date().toLocaleString('ru-RU'),
      createdAt: Date.now()
    };
    news = [item, ...news];
    return NextResponse.json(item);
  }
