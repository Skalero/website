import { useEffect } from "react";
import Hls from "hls.js";

export function useHls(
  videoRef: React.RefObject<HTMLVideoElement>,
  src: string | undefined
) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: Hls | null = null;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (Hls.isSupported()) {
      hls = new Hls({ maxBufferLength: 12 });
      hls.loadSource(src);
      hls.attachMedia(video);
    } else {
      video.src = src;
    }

    const play = () => {
      video.play().catch(() => {
        /* autoplay blocked */
      });
    };
    video.addEventListener("canplay", play, { once: true });

    return () => {
      video.removeEventListener("canplay", play);
      if (hls) hls.destroy();
    };
  }, [videoRef, src]);
}
