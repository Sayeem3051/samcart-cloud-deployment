import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const bytes = Buffer.from(arrayBuffer);

  const contentType = file.type || "application/octet-stream";
  const ext = contentType.split("/")[1] || "bin";

  const safeBase = (file.name || "upload")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 60);

  const key = `${safeBase || "upload"}-${Date.now()}.${ext}`;

  // Store locally under /public/uploads (dev/demo). For AWS, replace this
  // with S3 pre-signed URL flow.
  const { writeFile, mkdir } = await import("node:fs/promises");
  const { join } = await import("node:path");

  const uploadDir = join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const filePath = join(uploadDir, key);
  await writeFile(filePath, bytes);

  const url = `/uploads/${key}`;
  return NextResponse.json({ ok: true, url, contentType, size: bytes.length });
}
