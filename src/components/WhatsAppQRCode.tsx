import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BusinessConfig } from '../config/businessConfig';

interface WhatsAppQRCodeProps {
  size?: number;
  className?: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({
  size = 156,
  className = '',
}) => {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(BusinessConfig.whatsappUrl, {
      type: 'svg',
      width: size,
      margin: 1,
      color: {
        dark: '#0A0A0A',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        // Fallback handled silently
      });
    return () => {
      active = false;
    };
  }, [size]);

  return (
    <div
      className={`inline-flex items-center justify-center bg-[#FFFFFF] p-3 border border-[#E5E2DA] ${className}`}
      style={{ width: size + 24, height: size + 24 }}
      aria-label={`QR code for ${BusinessConfig.whatsappUrl}`}
    >
      {svgMarkup ? (
        <div
          className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="w-full h-full bg-[#FAF8F3]" />
      )}
    </div>
  );
};
