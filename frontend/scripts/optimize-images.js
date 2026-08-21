import fs from "fs";
import path from "path";
import sharp from "sharp";

const inputDir = path.resolve("src/assets");
const outputDir = path.resolve("src/assets/optimized");

fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(inputDir);

const imageFiles = files.filter((file) =>
  /\.(jpg|jpeg|png)$/i.test(file)
);

for (const file of imageFiles) {
  const inputPath = path.join(inputDir, file);

  const outputName =
    path.basename(file, path.extname(file)) + ".webp";

  const outputPath = path.join(outputDir, outputName);

  try {
    await sharp(inputPath)
      .resize({
        width: 1200,
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
      })
      .toFile(outputPath);

    const originalSize =
      fs.statSync(inputPath).size / 1024 / 1024;

    const newSize =
      fs.statSync(outputPath).size / 1024 / 1024;

    console.log(
      `${file} → ${outputName} | ${originalSize.toFixed(
        2
      )} MB → ${newSize.toFixed(2)} MB`
    );
  } catch (error) {
    console.error(`Failed: ${file}`);
    console.error(error.message);
  }
}

console.log("\nImage optimization complete!");