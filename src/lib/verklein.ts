/** Verkleint een afbeelding in de browser tot maximaal `max` pixels, als jpg. Lukt dat niet, dan het origineel. */
export async function verklein(bestand: Blob, max = 2000, kwaliteit = 0.82): Promise<Blob> {
  try {
    const beeld = await createImageBitmap(bestand, { imageOrientation: "from-image" });
    const schaal = Math.min(1, max / Math.max(beeld.width, beeld.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(beeld.width * schaal);
    canvas.height = Math.round(beeld.height * schaal);
    canvas.getContext("2d")!.drawImage(beeld, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", kwaliteit));
    return blob ?? bestand;
  } catch {
    return bestand;
  }
}
