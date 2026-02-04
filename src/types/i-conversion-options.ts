interface IConversionOptions {
  title?: string;
  margin?: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  format?: "Letter" | "A4" | "Legal";
  printBackground?: boolean;
}

interface IConversionResult {
  data: Uint8Array;
  mimeType: string;
  fileName: string;
}
