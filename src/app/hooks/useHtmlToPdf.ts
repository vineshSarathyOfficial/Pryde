"use client";

import { useCallback } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/**
 * Utility: Detect whether a computed style contains an unsupported color function
 */
function hasUnsupportedColor(value: string | null) {
  if (!value) return false;
  // extend this list if needed
  return /oklch|oklab|lab\(|hwb\(|color\(/i.test(value);
}

/**
 * Create an offscreen clone of `sourceEl`, replace unsupported colors with fallbacks,
 * append to document, and return the clone + a cleanup function.
 */
function createCloneWithSafeColors(sourceEl: HTMLElement) {
  // deep clone
  const clone = sourceEl.cloneNode(true) as HTMLElement;

  // wrapping container to avoid layout shifts and to let html2canvas render accurately
  const wrap = document.createElement("div");
  wrap.style.position = "fixed";
  wrap.style.left = "-9999px";
  wrap.style.top = "0";
  wrap.style.zIndex = "99999";
  // keep width same as original to maintain layout ratio
  const rect = sourceEl.getBoundingClientRect();
  wrap.style.width = `${Math.ceil(rect.width)}px`;

  // append clone to wrapper then to body
  wrap.appendChild(clone);
  document.body.appendChild(wrap);

  // iterate original nodes and mirrored cloned nodes to copy safe colors
  const originals = sourceEl.querySelectorAll<HTMLElement>("*");
  const clones = clone.querySelectorAll<HTMLElement>("*");

  // Also handle root element
  const origRoot = sourceEl as HTMLElement;
  const cloneRoot = clone as HTMLElement;

  const pairs: Array<{ orig: HTMLElement; copy: HTMLElement }> = [];
  pairs.push({ orig: origRoot, copy: cloneRoot });
  for (let i = 0; i < originals.length; i++) {
    if (clones[i]) pairs.push({ orig: originals[i] as HTMLElement, copy: clones[i] as HTMLElement });
  }

  // For each pair, compute styles and apply safe inline styles on the clone
  pairs.forEach(({ orig, copy }) => {
    try {
      const cs = window.getComputedStyle(orig);
      // color
      let color = cs.color;
      if (hasUnsupportedColor(color)) color = "rgb(0,0,0)"; // fallback for unsupported color functions
      // background
      let bg = cs.backgroundColor;
      // If backgroundColor is 'transparent' and there's a background-image, try to use computed background-color of parent
      if (hasUnsupportedColor(bg)) bg = "rgb(255,255,255)"; // fallback white

      // border colors, box-shadow color might also use modern color functions — strip risky ones by forcing existing computed values
      let borderTopColor = cs.borderTopColor;
      if (hasUnsupportedColor(borderTopColor)) borderTopColor = "transparent";

      // Apply only the minimal styles required to avoid layout drift but ensure html2canvas can parse them.
      // We prefer to *preserve* fonts, sizes, paddings, margins so canvas looks same — but only override colors that are unsafe.
      const safeStyle: Partial<CSSStyleDeclaration> = {
        color,
        backgroundColor: bg,
        borderTopColor,
        borderRightColor: hasUnsupportedColor(cs.borderRightColor) ? "transparent" : cs.borderRightColor,
        borderBottomColor: hasUnsupportedColor(cs.borderBottomColor) ? "transparent" : cs.borderBottomColor,
        borderLeftColor: hasUnsupportedColor(cs.borderLeftColor) ? "transparent" : cs.borderLeftColor,
      };

      // Apply inline styles to copy — use !important to override CSS variables and theme tokens
      let styleText = copy.getAttribute("style") || "";
      if (safeStyle.color) styleText += `; color: ${safeStyle.color} !important;`;
      if (safeStyle.backgroundColor) styleText += `; background-color: ${safeStyle.backgroundColor} !important;`;
      if (safeStyle.borderTopColor) styleText += `; border-top-color: ${safeStyle.borderTopColor} !important;`;
      if (safeStyle.borderRightColor) styleText += `; border-right-color: ${safeStyle.borderRightColor} !important;`;
      if (safeStyle.borderBottomColor) styleText += `; border-bottom-color: ${safeStyle.borderBottomColor} !important;`;
      if (safeStyle.borderLeftColor) styleText += `; border-left-color: ${safeStyle.borderLeftColor} !important;`;

      // If element has background images that might use CSS variables with oklch, html2canvas may still have trouble — we can force background-image none
      if (cs.backgroundImage && cs.backgroundImage !== "none") {
        // keep background-image removed for safety; you can remove this line if you prefer
        styleText += `; background-image: none !important;`;
      }

      copy.setAttribute("style", styleText);
    } catch (e) {
      // ignore nodes that throw on getComputedStyle
    }
  });

  // Return wrapper (with clone inside) and cleanup function
  return {
    wrapper: wrap,
    cleanup: () => {
      if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
    },
  };
}

/**
 * Hook export
 */
export function useHtmlToPdf() {
  const generatePdf = useCallback(
    async (elementId: string, filename = "document.pdf") => {
      const sourceEl = document.getElementById(elementId);
      if (!sourceEl) {
        console.error("useHtmlToPdf: element not found", elementId);
        return;
      }

      // Clone + fix colors
      const { wrapper, cleanup } = createCloneWithSafeColors(sourceEl);

      // The clone is inside wrapper.firstChild
      const cloneEl = wrapper.firstElementChild as HTMLElement;
      if (!cloneEl) {
        cleanup();
        return;
      }

      try {
        // Give the browser a tick to apply styles
        await new Promise((r) => setTimeout(r, 50));

        // Render to canvas with html2canvas
        const canvas = await html2canvas(cloneEl, {
          scale: 2, // high DPI rendering
          useCORS: true,
          allowTaint: false,
          logging: false,
          windowWidth: document.documentElement.scrollWidth,
          windowHeight: document.documentElement.scrollHeight,
        });

        const imgData = canvas.toDataURL("image/png");

        // A4 dimensions in mm and conversion
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Determine image width/height in px from canvas
        const imgProps = pdf.getImageProperties(imgData);
        const imgW = imgProps.width;
        const imgH = imgProps.height;
        const imgRatio = imgW / imgH;

        // Fit image inside A4 while preserving aspect ratio
        let renderW = pageWidth;
        let renderH = renderW / imgRatio;

        if (renderH > pageHeight) {
          renderH = pageHeight;
          renderW = renderH * imgRatio;
        }

        const x = (pageWidth - renderW) / 2;
        const y = (pageHeight - renderH) / 2; // center vertically (or use top padding)

        pdf.addImage(imgData, "PNG", x, y, renderW, renderH);
        pdf.save(filename);
      } catch (err) {
        console.error("useA4PdfWithOklch error:", err);
        throw err;
      } finally {
        cleanup();
      }
    },
    []
  );

  return { generatePdf };
}
