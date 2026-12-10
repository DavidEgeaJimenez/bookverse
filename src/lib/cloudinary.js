import { v2 as cloudinary } from "cloudinary";

function configureCloudinary() {
    const required = [
        "CLOUDINARY_CLOUD_NAME",
        "CLOUDINARY_API_KEY",
        "CLOUDINARY_API_SECRET"
    ];

    const missing = required.filter(
        (key) => !process.env[key]?.trim()
    );

    if (missing.length > 0) {
        throw new Error(
            `Faltan variables de Cloudinary: ${missing.join(", ")}`
        );
    }

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
        api_key: process.env.CLOUDINARY_API_KEY.trim(),
        api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
        secure: true
    });
}

export async function uploadImage(file, folder) {
    if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) {
        return null;
    }

    try {
        configureCloudinary();

        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
            "image/avif",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            throw new Error(`Formato no permitido: ${file.type}`);
        }

        if (file.size > 5 * 1024 * 1024) {
            throw new Error("La imagen supera los 5 MB.");
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        // Convertimos la imagen a Data URI.
        const dataUri =
            `data:${file.type};base64,${buffer.toString("base64")}`;

        // Subimos la imagen a Cloudinary.
        const result = await cloudinary.uploader.upload(dataUri, {
            folder: `bookverse/${folder}`,
            resource_type: "image",
            transformation: [
                {
                    quality: "auto",
                    fetch_format: "auto"
                }
            ]
        });

        return {
            url: result.secure_url,
            publicId: result.public_id
        };

    } catch (error) {
        console.error(
            "[CLOUDINARY] Error al subir imagen:",
            error.message,
            error.http_code || ""
        );

        throw error;
    }
}

export async function deleteImage(publicId) {
    if (!publicId) return;

    configureCloudinary();

    await cloudinary.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true
    });
}