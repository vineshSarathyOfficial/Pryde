"use client";

import { useCallback } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { saveAs } from "file-saver";
import LOGO_PATH from "../assests/newLogo.png";

export function useLabelPdf() {
  const generatePdf = useCallback(async (data: any) => {
    const tempContainer = document.createElement("div");
    tempContainer.style.position = "fixed";
    tempContainer.style.left = "-10000px";
    tempContainer.style.top = "0";

    const logoUrl =
      typeof LOGO_PATH === "string" ? LOGO_PATH : (LOGO_PATH as any).src;

    // EXACT LAYOUT LOGIC
    tempContainer.innerHTML = `
      <div id="label-to-print" style="
        width: 432px; 
        height: 240px; 
        background-color: white; 
        display: flex; 
        flex-direction: column; 
        padding: 15px; 
        box-sizing: border-box; 
        font-family: Arial, sans-serif;
        color: black;
      ">
        <div style="display: flex; flex-direction: column; align-items: center; border-bottom: 2px solid black; padding-bottom: 5px;">
          <img src="${logoUrl}" style="height: 50px; width: auto;" />
        </div>

      <div style="display: flex; align-items: center; justify-content: center; padding-bottom: 30px;">
        <div style="
          margin: 0; 
          padding: 0; 
          line-height: 1; 
          font-size: 38px; 
          font-weight: 800;
        ">
          Order ID: ${data.orderId}
        </div>
      </div>

        <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 2px solid black;">
          <div style=" padding: 0px 12px;">
            <span style="font-size: 18px; font-weight: 900;">${data.zoneMain}</span>
          </div>
          <div style=" padding: 0px 12px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div style="padding: 0px 12px;">
            <span style="font-size: 18px; font-weight: 900;">${data.zoneSub}</span>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(tempContainer);

    try {
      const element = document.getElementById("label-to-print")!;

      // Ensure image is ready
      const img = element.querySelector("img") as HTMLImageElement;
      if (img) {
        await new Promise((resolve) => {
          if (img.complete) resolve(true);
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
        });
      }

      const canvas = await html2canvas(element, {
        scale: 2, // Keeps file size small (~200kb instead of 4MB)
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.9); // JPEG is much smaller than PNG
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "in",
        format: [4.5, 2.5],
      });

      pdf.addImage(imgData, "JPEG", 0, 0, 4.5, 2.5);
      // pdf.save(`label_${data.orderId}.pdf`); // Commented out PDF save for now

      canvas.toBlob(
        (blob) => {
          if (blob) {
            saveAs(blob, `label_${data.orderId}.jpeg`);
          }
        },
        "image/jpeg",
        0.9,
      );
    } finally {
      document.body.removeChild(tempContainer);
    }
  }, []);

  return { generatePdf };
}
