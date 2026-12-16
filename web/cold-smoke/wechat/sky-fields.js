import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';

export async function readSkyFields() {
  const data = await new Promise((resolve, reject) => wx.getFileSystemManager().readFile({
    filePath: 'ski/sky-fields.bin', success: result => resolve(result.data), fail: reject,
  }));
  const plain = gunzipSync(new Uint8Array(data));
  if (plain.length !== (512 * 512 + 1024 * 512) * 4) throw Error('星云纹理尺寸异常');
  let offset = 0;
  return [512, 1024].map(width => {
    const pixels = width * 512, rgba = new Uint8Array(pixels * 4);
    for (let channel = 0; channel < 4; channel++) {
      for (let row = 0; row < pixels; row += width) {
        let previous = 0;
        for (let i = row; i < row + width; i++) {
          previous = (previous + plain[offset++]) & 255;
          rgba[i * 4 + channel] = previous;
        }
      }
    }
    return rgba;
  });
}
