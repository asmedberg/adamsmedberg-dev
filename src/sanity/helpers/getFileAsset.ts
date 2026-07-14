import { dataset, projectId } from "../env";

export function getFileAsset(ref: string) {
  const [, id, extension] = ref.split("-");

  return {
    url: `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${extension}`,
    extension
  };
}
