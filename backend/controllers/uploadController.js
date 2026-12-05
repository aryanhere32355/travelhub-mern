import asyncHandler from "express-async-handler";
import path from "path";

export const uploadFiles = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error("No files uploaded");
  }
  // Return accessible URLs (assuming server serves /uploads)
  const files = req.files.map(f => `/uploads/${f.filename}`);
  res.status(201).json({ files });
});
