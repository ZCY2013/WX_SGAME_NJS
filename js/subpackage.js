// A native download can stop reporting progress without completing. Each entry
// attempt owns its timer and callbacks, including when the user leaves early.
export function downloadSubpackage(name, onProgress) {
  let cancel;
  const promise = new Promise((resolve, reject) => {
    let timer, task, settled = false;
    let lastBytes = 0, lastPercent = 0;
    const finish = (action, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      action(value);
    };
    const armTimeout = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        finish(reject, new Error('分包下载超时'));
        task?.abort?.();
      }, 60000);
    };
    cancel = () => {
      if (settled) return;
      finish(resolve, false);
      task?.abort?.();
    };
    armTimeout();
    try {
      task = wx.loadSubpackage({
        name,
        success: () => finish(resolve, true),
        fail: error => finish(reject, error),
      });
      task?.onProgressUpdate?.(({ progress, totalBytesWritten }) => {
        if (settled) return;
        if (progress > lastPercent || totalBytesWritten > lastBytes) armTimeout();
        lastBytes = Math.max(lastBytes, totalBytesWritten || 0);
        lastPercent = Math.max(lastPercent, progress || 0);
        onProgress(lastPercent);
      });
    } catch (error) {
      finish(reject, error);
    }
  });
  return { promise, cancel };
}
