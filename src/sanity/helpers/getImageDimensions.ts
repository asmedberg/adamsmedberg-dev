export function getImageDimensions(ref: string) {
  const dimensions = ref.split("-")[2];

  const [width, height] = dimensions.split("x").map((num: string) => parseInt(num, 10));
  const aspectRatio = width / height;

  return { width, height, aspectRatio };
}
