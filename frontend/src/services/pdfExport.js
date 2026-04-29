import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Force-converts any CSS color string (including oklab, oklch, etc.)
 * to a hex #rrggbb string using the Canvas 2D API, which always
 * normalizes to sRGB.
 */
const _cvs = document.createElement('canvas');
_cvs.width = 1;
_cvs.height = 1;
const _ctx = _cvs.getContext('2d');

function toHex(cssColor) {
  if (!cssColor || cssColor === 'transparent' || cssColor === 'none' || cssColor === 'inherit' || cssColor === 'initial') {
    return cssColor;
  }
  try {
    _ctx.clearRect(0, 0, 1, 1);
    _ctx.fillStyle = '#000000'; // reset
    _ctx.fillStyle = cssColor;  // parse any color format
    _ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = _ctx.getImageData(0, 0, 1, 1).data;
    if (a === 0) return 'transparent';
    if (a < 255) return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
    return `rgb(${r}, ${g}, ${b})`;
  } catch {
    return cssColor; // fallback to original
  }
}

/**
 * Walks every element inside root, reads computed colors,
 * converts them to rgb via Canvas 2D, and inlines them so
 * html2canvas can parse them. Returns a cleanup function.
 */
const COLOR_PROPS = [
  'color', 'backgroundColor', 'borderColor',
  'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor',
  'outlineColor', 'textDecorationColor',
];

function bakeColorsToRgb(root) {
  const elements = [root, ...root.querySelectorAll('*')];
  const originals = [];

  elements.forEach(el => {
    const computed = getComputedStyle(el);
    const saved = {};
    let touched = false;

    COLOR_PROPS.forEach(prop => {
      const val = computed[prop];
      if (val && (val.includes('oklab') || val.includes('oklch') || val.includes('color(') || val.includes('lab('))) {
        saved[prop] = el.style.getPropertyValue(prop.replace(/([A-Z])/g, '-$1').toLowerCase()) || '';
        el.style[prop] = toHex(val);
        touched = true;
      }
    });

    // Also handle box-shadow which can contain oklab colors
    const shadow = computed.boxShadow;
    if (shadow && shadow !== 'none' && (shadow.includes('oklab') || shadow.includes('oklch') || shadow.includes('color('))) {
      saved['boxShadow'] = el.style.boxShadow || '';
      // Replace all oklab/oklch/color() occurrences in the shadow string
      el.style.boxShadow = shadow.replace(/(oklab|oklch|color)\([^)]+\)/gi, match => toHex(match));
      touched = true;
    }

    if (touched) originals.push({ el, saved });
  });

  return () => {
    originals.forEach(({ el, saved }) => {
      Object.entries(saved).forEach(([prop, val]) => {
        if (val === '') {
          el.style.removeProperty(prop.replace(/([A-Z])/g, '-$1').toLowerCase());
        } else {
          el.style[prop] = val;
        }
      });
    });
  };
}

/**
 * Captures a DOM element as a PDF and triggers download.
 * @param {HTMLElement} element - The element to capture
 * @param {string} filename - The PDF filename (without .pdf)
 */
export async function downloadAsPDF(element, filename) {
  if (!element) throw new Error('No element to capture');

  // 1. Convert all oklab/oklch colors → rgb so html2canvas can parse them
  const restore = bakeColorsToRgb(element);

  try {
    // 2. Render to canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    // 3. Build PDF with multi-page support
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210;        // A4 width mm
    const pageHeight = 297;      // A4 height mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const pdf = new jsPDF('p', 'mm', 'a4');

    if (imgHeight <= pageHeight - 20) {
      pdf.addImage(imgData, 'PNG', 0, 10, imgWidth, imgHeight);
    } else {
      let heightLeft = imgHeight;
      let position = 10;
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= (pageHeight - 10);
      while (heightLeft > 0) {
        position = -(imgHeight - heightLeft) + 10;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    pdf.save(`${filename}.pdf`);
  } finally {
    // 4. Always restore original DOM
    restore();
  }
}
