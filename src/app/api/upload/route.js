import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { ensureAdminApi } from "@/lib/auth";
import { recordAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/request-info";
import { ensureVideoPortalApi } from "@/lib/video-portal-auth";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};
const MAX_FILE_SIZE_BYTES = 32 * 1024 * 1024;

async function saveLocally(buffer, sanitizedName, mimeType) {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) =>
    sanitizedName.toLowerCase().endsWith(ext)
  );
  const finalName = hasValidExt
    ? sanitizedName
    : `${sanitizedName}${MIME_TO_EXT[mimeType] || ".jpg"}`;

  const fileName = `${Date.now()}-${finalName}`;
  await writeFile(path.join(uploadsDir, fileName), buffer);

  return {
    url: `/uploads/${fileName}`,
    id: fileName,
  };
}

export async function POST(request) {
  try {
    const session = (await ensureAdminApi(request)) || (await ensureVideoPortalApi(request));
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "Image file is required" }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, or WebP images are allowed" },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Images must be 32 MB or smaller" },
        { status: 400 }
      );
    }

    const originalName = file.name || "upload.jpg";
    const extension = originalName.includes(".")
      ? `.${originalName.split(".").pop()}`.toLowerCase()
      : "";
    if (extension && !ALLOWED_EXTENSIONS.includes(extension)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, or WebP images are allowed" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const sanitizedName = originalName.replace(/[^a-z0-9.\-]/gi, "_") || "upload";

    let uploadedUrl = null;
    let uploadedId = null;
    let deleteUrl = null;
    let storage = "local";

    const apiKey = process.env.IMGBB_API_KEY;
    if (apiKey) {
      try {
        const base64Image = buffer.toString("base64");
        const upstreamFormData = new FormData();
        upstreamFormData.append("image", base64Image);
        upstreamFormData.append("name", sanitizedName.replace(/\.[^.]+$/, ""));

        const imgbbResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            body: upstreamFormData,
            signal: AbortSignal.timeout(10000),
          }
        );

        const payload = await imgbbResponse.json().catch(() => null);
        if (imgbbResponse.ok && payload?.success && payload?.data?.display_url) {
          uploadedUrl = payload.data.display_url;
          uploadedId = payload.data.id;
          deleteUrl = payload.data.delete_url || null;
          storage = "imgbb";
        } else {
          console.warn(
            "ImgBB upload failed, falling back to local storage:",
            payload?.error?.message || imgbbResponse.status
          );
        }
      } catch (imgbbError) {
        console.warn(
          "ImgBB unreachable, falling back to local storage:",
          imgbbError?.message || imgbbError
        );
      }
    }

    if (!uploadedUrl) {
      const localResult = await saveLocally(buffer, sanitizedName, file.type);
      uploadedUrl = localResult.url;
      uploadedId = localResult.id;
      storage = "local";
    }

    const ip = await getClientIp(request);
    await recordAudit("upload.image", {
      actor: session.sub,
      entity: "Upload",
      entityId: uploadedId,
      ip,
      metadata: {
        originalName,
        size: file.size,
        type: file.type,
        hostedUrl: uploadedUrl,
        storage,
      },
    });

    return NextResponse.json({
      url: uploadedUrl,
      deleteUrl,
      id: uploadedId,
      storage,
    });
  } catch (error) {
    console.error("POST /api/upload failed", error);
    return NextResponse.json({ error: "Unable to upload image" }, { status: 500 });
  }
}
