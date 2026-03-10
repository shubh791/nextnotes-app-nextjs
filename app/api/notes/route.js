import connectDB from "@/lib/db";
import Note from "@/models/Note";

export async function GET() {
  try {
    await connectDB();

    const notes = await Note.find().sort({ createdAt: -1 });

    return Response.json(notes);
  } catch (error) {
    return Response.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newNote = await Note.create({
      title: body.title,
      content: body.content,
    });

    return Response.json(newNote, { status: 201 });
  } catch (error) {
    return Response.json({ error: "Failed to create note" }, { status: 500 });
  }
}