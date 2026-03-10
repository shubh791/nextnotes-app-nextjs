import connectDB from "@/lib/db";
import Note from "@/models/Note";

export async function DELETE(req, { params }) {

  const { id } = await params;

  await connectDB();

  await Note.findByIdAndDelete(id);

  return Response.json({ message: "Note deleted" });
}

export async function PUT(req, { params }) {

  const { id } = await params;

  await connectDB();

  const body = await req.json();

  const note = await Note.findByIdAndUpdate(
    id,
    {
      title: body.title,
      content: body.content,
    },
    { new: true }
  );

  return Response.json(note);
}

export async function PATCH(req, { params }) {

  const { id } = await params;

  await connectDB();

  const body = await req.json();

  const note = await Note.findByIdAndUpdate(id, body, { new: true });

  return Response.json(note);
}