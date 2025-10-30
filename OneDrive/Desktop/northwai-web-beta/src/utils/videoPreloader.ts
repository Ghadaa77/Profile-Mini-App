interface PreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

interface PreloadOptions {
  onProgress?: (progress: PreloadProgress) => void;
  timeout?: number;
}

export const preloadVideos = async (
  videoUrls: string[],
  options: PreloadOptions = {}
): Promise<void> => {
  const { onProgress, timeout = 15000 } = options;
  const uniqueUrls = [...new Set(videoUrls)];
  
  let loadedCount = 0;
  const total = uniqueUrls.length;

  const updateProgress = () => {
    loadedCount++;
    const percentage = Math.round((loadedCount / total) * 100);
    onProgress?.({ loaded: loadedCount, total, percentage });
  };

  const preloadVideo = (url: string): Promise<void> => {
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'auto';
      video.muted = true;
      video.playsInline = true;

      // Timeout fallback
      const timeoutId = setTimeout(() => {
        cleanup();
        updateProgress();
        resolve();
      }, timeout);

      const onCanPlayThrough = () => {
        cleanup();
        updateProgress();
        resolve();
      };

      const onError = () => {
        cleanup();
        updateProgress();
        resolve(); // Continue even if one video fails
      };

      const cleanup = () => {
        clearTimeout(timeoutId);
        video.removeEventListener('canplaythrough', onCanPlayThrough);
        video.removeEventListener('error', onError);
      };

      video.addEventListener('canplaythrough', onCanPlayThrough);
      video.addEventListener('error', onError);
      video.src = url;
      video.load();
    });
  };

  await Promise.all(uniqueUrls.map(url => preloadVideo(url)));
};
