/** Supports YouTube and Google Drive links. Add a new provider by extending PROVIDERS. */
const YOUTUBE_ID = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/;
const DRIVE_ID = /\/d\/([^/?]+)/;

const PROVIDERS = {
  youtube: {
    thumbnail: (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    embed: (id) => `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
  },
  drive: {
    thumbnail: (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
    embed: (id) => `https://drive.google.com/file/d/${id}/preview?autoplay=1`,
  },
};

function parseVideo(url) {
  const youtubeId = url.match(YOUTUBE_ID)?.[1];
  if (youtubeId) return { provider: "youtube", id: youtubeId };
  const driveId = url.match(DRIVE_ID)?.[1];
  if (driveId) return { provider: "drive", id: driveId };
  return null;
}

export function getVideoThumbnail(url) {
  const video = parseVideo(url);
  return video ? PROVIDERS[video.provider].thumbnail(video.id) : null;
}

export function getVideoEmbed(url) {
  const video = parseVideo(url);
  return video ? PROVIDERS[video.provider].embed(video.id) : null;
}