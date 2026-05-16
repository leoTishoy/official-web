(function() {
  const DESKTOP_BASE_WIDTH = 1920;
  const MOBILE_BASE_WIDTH = 375;
  const BASE_FONT_SIZE = 16;
  const MOBILE_BREAKPOINT = 768;
  const MIN_FONT_SIZE = 12;
  const MAX_FONT_SIZE = 26;
  
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }
  
  function setFontSize() {
    const width = document.documentElement.clientWidth;
    const isMobile = width <= MOBILE_BREAKPOINT;
    let nextFontSize;
    
    if (isMobile) {
      nextFontSize = (width / MOBILE_BASE_WIDTH) * BASE_FONT_SIZE;
    } else {
      nextFontSize = clamp(
        (width / DESKTOP_BASE_WIDTH) * BASE_FONT_SIZE,
        MIN_FONT_SIZE,
        MAX_FONT_SIZE
      );
    }
    
    document.documentElement.style.fontSize = nextFontSize + 'px';
  }
  
  setFontSize();
})();
