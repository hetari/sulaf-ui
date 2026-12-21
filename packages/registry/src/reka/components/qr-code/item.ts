import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "qr-code",
  title: "QR Code",
  categories: ["data-display"],
  description:
    "A QR code with dot, square, rounded or diamond modules, a center logo and download.",
  devDependencies: ["@types/qrcode"],
  meta: {
    docs: {
      anatomy: `<QrCode>
  <QrCodeSvg>
    <QrCodeOverlay />
  </QrCodeSvg>
  <QrCodeDownload />
</QrCode>`,
      dataAttributes: [
        { part: "QrCode", name: "data-slot", values: "qr-code" },
        { part: "QrCode", name: "data-shape", values: "dots, square, rounded, diamond" },
        { part: "QrCodeSvg", name: "data-slot", values: "qr-code-frame" },
        { part: "QrCodeSvg", name: "data-slot", values: "qr-code-svg" },
        { part: "QrCodeOverlay", name: "data-slot", values: "qr-code-overlay" },
        { part: "QrCodeDownload", name: "data-slot", values: "qr-code-download" },
      ],
    },
  },
});
