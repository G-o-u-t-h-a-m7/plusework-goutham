import { Readable } from "node:stream";
import cloudinary, { isCloudinaryConfigured } from "../config/cloudinary.js";

export { isCloudinaryConfigured };

export const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    if (!isCloudinaryConfigured()) {
      const err = new Error("Cloudinary is not configured");
      err.statusCode = 503;
      return reject(err);
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "student_files" },
      (error, result) => {
        if (error) {
          const uploadErr = new Error(error.message || "Cloudinary upload failed");
          uploadErr.statusCode = 502;
          return reject(uploadErr);
        }
        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

export const deleteFromCloudinary = async (publicId) => {
  if (!publicId || !isCloudinaryConfigured()) {
    return null;
  }
  return cloudinary.uploader.destroy(publicId);
};
