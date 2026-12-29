import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg+xml",
]);

const ALLOWED_RESOURCE_TYPES = new Set([
  ...ALLOWED_IMAGE_TYPES,
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/zip",
]);

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const bucketParam = String(formData.get("bucket") || "media");
    const bucket = bucketParam === "resources" ? "resources" : "media";
    const folder = String(formData.get("folder") || "uploads").replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const maxSize = bucket === "resources" ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: `File exceeds limit of ${bucket === "resources" ? "50MB" : "10MB"}` },
        { status: 400 }
      );
    }

    const allowed = bucket === "resources" ? ALLOWED_RESOURCE_TYPES : ALLOWED_IMAGE_TYPES;
    if (!allowed.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${file.type}` },
        { status: 400 }
      );
    }

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, "-")
      .replace(/-+/g, "-");
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const bytes = await file.arrayBuffer();

    const { error: uploadError } = await ctx.db.storage
      .from(bucket)
      .upload(storagePath, bytes, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: `Upload failed: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const {
      data: { publicUrl },
    } = ctx.db.storage.from(bucket).getPublicUrl(storagePath);

    await ctx.db.from("media_assets").insert({
      bucket,
      storage_path: storagePath,
      public_url: publicUrl,
      file_name: file.name,
      mime_type: file.type,
      size_bytes: file.size,
      uploaded_by: ctx.admin.userId,
    });

    return NextResponse.json({
      ok: true,
      url: publicUrl,
      storage_path: storagePath,
      file_name: file.name,
      size_bytes: file.size,
      mime_type: file.type,
    });
  } catch (err) {
    console.error("[POST /api/admin/upload] error:", err);
    return NextResponse.json({ error: "Upload error" }, { status: 500 });
  }
}
