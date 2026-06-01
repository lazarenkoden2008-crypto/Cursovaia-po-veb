import React, { useRef } from 'react';
import QRCodeCanvas from 'react-qr-code';
import { Card, Button } from 'react-bootstrap';
import { FaDownload } from 'react-icons/fa';

export default function QRCodeComponent() {
  const qrRef = useRef();

  const downloadQR = () => {
    const svg = qrRef.current.querySelector("svg");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      
      const downloadLink = document.createElement("a");
      downloadLink.download = "techrent-qr.png";
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <Card className="border-0 shadow-sm p-4 text-center h-100 d-flex flex-column align-items-center justify-content-center">
      <h5 className="fw-bold mb-3">Поделиться сайтом</h5>
      <p className="small text-muted mb-4">Сканируйте QR-код, чтобы открыть маркетплейс на мобильном устройстве</p>
      <div ref={qrRef} className="bg-white p-3 border rounded mb-3">
        <QRCodeCanvas value={window.location.origin} size={160} />
      </div>
      <Button variant="outline-dark" size="sm" className="d-flex align-items-center gap-2 mt-2" onClick={downloadQR}>
        <FaDownload /> Скачать QR код
      </Button>
    </Card>
  );
}