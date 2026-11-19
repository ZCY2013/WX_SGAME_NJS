// WeChat uses the first canvas as the screen. Subsequent canvases are offscreen.
export const screenCanvas = wx.createCanvas();
GameGlobal.canvas = screenCanvas;
export const hudCanvas = wx.createCanvas();
const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
export const SCREEN_WIDTH = info.windowWidth || info.screenWidth;
export const SCREEN_HEIGHT = info.windowHeight || info.screenHeight;
export const PIXEL_RATIO = Math.min(info.pixelRatio || 1, 2);
screenCanvas.width = SCREEN_WIDTH;
screenCanvas.height = SCREEN_HEIGHT;
hudCanvas.width = SCREEN_WIDTH;
hudCanvas.height = SCREEN_HEIGHT;

// Native game canvases may omit the DOM event interface expected by Three.js.
if (!screenCanvas.addEventListener) screenCanvas.addEventListener = () => {};
if (!screenCanvas.removeEventListener) screenCanvas.removeEventListener = () => {};
