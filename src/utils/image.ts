import fs from 'fs';

const encodeImageToDataUrl = (
  filePath: string,
  mimeType = 'image/jpeg'
): string => {
  const imageBuffer = fs.readFileSync(filePath);
  const base64Image = imageBuffer.toString('base64');
  return `data:${mimeType};base64,${base64Image}`;
};

export { encodeImageToDataUrl };
