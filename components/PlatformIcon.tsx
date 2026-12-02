const paths = {
  X: "M18.9 2h3.4l-7.4 8.5L23.6 22h-6.8l-5.4-7.1L5.2 22H1.8l8-9.2L1.4 2h7l4.9 6.5L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.3L17.7 20Z",
  YouTube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  TikTok: "M16.7 1c.4 2.8 2 4.7 5.1 4.9v3.7a9.1 9.1 0 0 1-5.1-1.6v8.1a7.2 7.2 0 1 1-7.2-7.2c.4 0 .8 0 1.2.1v3.9a3.4 3.4 0 1 0 2.2 3.2V1h3.8Z",
};

export function PlatformIcon({ platform }: { platform: keyof typeof paths }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" role="img" aria-label={platform} fill="currentColor">
      <title>{platform}</title>
      <path d={paths[platform]} fillRule="evenodd" />
    </svg>
  );
}
