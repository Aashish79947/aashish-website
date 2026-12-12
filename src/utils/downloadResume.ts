import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

function isValidPdfBytes(bytes: Uint8Array): boolean {
  return (
    bytes.length > 8 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46    // F
  );
}

function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Fetches the local resume PDF, validates its %PDF header (preventing HTML
 * proxy/auth redirects from being saved as broken .pdf files), and triggers a
 * reliable client-side Blob download.
 */
export async function downloadResume(): Promise<void> {
  const { resumeUrl, resumeFilename } = PORTFOLIO_CONFIG.profile;
  let pdfBytes: Uint8Array<ArrayBuffer> | null = null;

  try {
    const response = await fetch(resumeUrl, { credentials: 'include' });
    if (response.ok) {
      const buffer = await response.arrayBuffer();
      const candidate = new Uint8Array(buffer);
      if (isValidPdfBytes(candidate)) {
        pdfBytes = candidate;
      }
    }
  } catch {
    // Fall through to verified bundled fallback below
  }

  if (!pdfBytes) {
    const { RESUME_PDF_BASE64 } = await import('./resumeFallback');
    pdfBytes = base64ToUint8Array(RESUME_PDF_BASE64);
  }

  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = resumeFilename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 10000);
}
