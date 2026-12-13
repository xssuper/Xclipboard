export type XClipWebdavQrPayload = {
  v: 1;
  type: "tiez-webdav";
  webdav: {
    url: string;
    username: string;
    password: string;
    basePath: string;
  };
  e2eKey?: string;
};

export const buildWebdavConfigQrPayload = (input: {
  url: string;
  username: string;
  password: string;
  basePath: string;
  e2eKey?: string;
}): XClipWebdavQrPayload => ({
  v: 1,
  type: "tiez-webdav",
  webdav: {
    url: input.url.trim(),
    username: input.username.trim(),
    password: input.password,
    basePath: input.basePath.trim() || "xclip-sync",
  },
  ...(input.e2eKey?.trim() ? { e2eKey: input.e2eKey.trim() } : {}),
});

export const isWebdavConfigQrReady = (payload: XClipWebdavQrPayload) =>
  payload.webdav.url.length > 0;