import fs from 'fs';

export function encodeImageToDataUrl(
  filePath: string,
  mimeType = 'image/jpeg'
): string {
  const imageBuffer = fs.readFileSync(filePath);
  const base64Image = imageBuffer.toString('base64');
  return `data:${mimeType};base64,${base64Image}`;
}
