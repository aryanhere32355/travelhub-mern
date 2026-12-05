import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

// ES module dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @desc    Serve images from /private_assets/images
 * @route   GET /api/images/:imageName
 * @access  Public
 */
const serveImage = (req, res) => {
  const { imageName } = req.params;

  if (!imageName || imageName.includes("..")) {
    return res.status(400).send("Invalid image name");
  }

  const imagePath = path.resolve(__dirname, "..", "private_assets", "images", imageName);

  if (fs.existsSync(imagePath)) {
    res.sendFile(imagePath);
  } else {
    res.status(404).json({ success: false, message: "Image not found" });
  }
};

export { serveImage };
