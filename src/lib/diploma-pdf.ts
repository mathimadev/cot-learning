/**
 * Generate a verifiable diploma PDF (pdf-lib) with embedded QR.
 */

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import QRCode from "qrcode";
import type { DiplomaView } from "@/lib/diplomas";
import { verificationUrl } from "@/lib/diplomas";

function formatDateEs(d: Date): string {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City",
  }).format(d);
}

export async function buildDiplomaPdf(
  diploma: DiplomaView,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  // Landscape A4
  const page = doc.addPage([842, 595]);
  const { width, height } = page.getSize();

  const font = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const ink = rgb(0.11, 0.1, 0.08);
  const muted = rgb(0.36, 0.34, 0.3);
  const accent = rgb(0.06, 0.42, 0.36);
  const border = rgb(0.85, 0.82, 0.75);

  // Outer frame
  page.drawRectangle({
    x: 28,
    y: 28,
    width: width - 56,
    height: height - 56,
    borderColor: accent,
    borderWidth: 2,
  });
  page.drawRectangle({
    x: 36,
    y: 36,
    width: width - 72,
    height: height - 72,
    borderColor: border,
    borderWidth: 1,
  });

  const centerX = width / 2;

  page.drawText("COT Learning", {
    x: centerX - fontBold.widthOfTextAtSize("COT Learning", 28) / 2,
    y: height - 90,
    size: 28,
    font: fontBold,
    color: accent,
  });

  page.drawText("Diploma de finalización", {
    x: centerX - font.widthOfTextAtSize("Diploma de finalización", 14) / 2,
    y: height - 120,
    size: 14,
    font,
    color: muted,
  });

  page.drawText("Se otorga a", {
    x: centerX - font.widthOfTextAtSize("Se otorga a", 12) / 2,
    y: height - 170,
    size: 12,
    font,
    color: muted,
  });

  const nameSize = Math.min(
    32,
    Math.max(18, 520 / Math.max(diploma.issuedName.length, 1) + 12),
  );
  page.drawText(diploma.issuedName, {
    x: centerX - fontBold.widthOfTextAtSize(diploma.issuedName, nameSize) / 2,
    y: height - 215,
    size: nameSize,
    font: fontBold,
    color: ink,
  });

  page.drawText("por completar el curso", {
    x: centerX - font.widthOfTextAtSize("por completar el curso", 12) / 2,
    y: height - 255,
    size: 12,
    font,
    color: muted,
  });

  const titleSize = Math.min(
    22,
    Math.max(14, 560 / Math.max(diploma.courseTitle.length, 1) + 8),
  );
  page.drawText(diploma.courseTitle, {
    x:
      centerX -
      fontBold.widthOfTextAtSize(diploma.courseTitle, titleSize) / 2,
    y: height - 290,
    size: titleSize,
    font: fontBold,
    color: ink,
  });

  if (diploma.instructor) {
    const line = `Instructor: ${diploma.instructor}`;
    page.drawText(line, {
      x: centerX - font.widthOfTextAtSize(line, 11) / 2,
      y: height - 320,
      size: 11,
      font,
      color: muted,
    });
  }

  const dateLine = `Emitido el ${formatDateEs(diploma.issuedAt)}`;
  page.drawText(dateLine, {
    x: centerX - font.widthOfTextAtSize(dateLine, 11) / 2,
    y: height - 350,
    size: 11,
    font,
    color: muted,
  });

  const idLine = `ID: ${diploma.verificationCode}`;
  page.drawText(idLine, {
    x: 60,
    y: 70,
    size: 10,
    font,
    color: muted,
  });

  const verify = verificationUrl(diploma.verificationCode);
  const qrPng = await QRCode.toBuffer(verify, {
    type: "png",
    width: 128,
    margin: 1,
    errorCorrectionLevel: "M",
  });
  const qrImage = await doc.embedPng(qrPng);
  const qrSize = 96;
  page.drawImage(qrImage, {
    x: width - 60 - qrSize,
    y: 55,
    width: qrSize,
    height: qrSize,
  });

  page.drawText("Verificar", {
    x: width - 60 - qrSize + (qrSize - font.widthOfTextAtSize("Verificar", 9)) / 2,
    y: 42,
    size: 9,
    font,
    color: muted,
  });

  return doc.save();
}
