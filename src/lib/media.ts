import { serverApi } from './config';

export function getMediaUrl(path?: string): string {
  if (!path) return '';
  if (/^(?:https?:)?\/\//i.test(path)) return path;

  const normalizedPath = path.replace(/\\/g, '/');
  const uploadsIndex = normalizedPath.toLowerCase().lastIndexOf('/uploads/');
  const relativePath =
    uploadsIndex >= 0
      ? normalizedPath.slice(uploadsIndex + 1)
      : normalizedPath.replace(/^\/+/, '');

  return `${serverApi}/${relativePath}`;
}
