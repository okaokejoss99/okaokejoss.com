export const isVideoUrl = (url: string): boolean => {
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.flv', '.wmv', '.mkv']; // Added .mkv for broader support
  return videoExtensions.some(ext => url.toLowerCase().endsWith(ext));
};
