import puppeteer from "puppeteer";

export class HtmlToPdfConverter implements IConvertor {
  sourceFormat = "html";
  targetFormat = "pdf";

  async convert(
    content: string,
    options?: IConversionOptions
  ): Promise<IConversionResult> {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    try {
      const page = await browser.newPage();
      if (/^https?:\/\//.test(content)) {
        await page.goto(content, { waitUntil: "networkidle0" });
      } else {
        await page.setContent(content, { waitUntil: "networkidle0" });
      }
      const pdfBuffer = await page.pdf({
        format: options?.format || "A4",
        printBackground: options?.printBackground ?? true,
        margin: options?.margin || {
          top: "20px",
          bottom: "20px",
          left: "20px",
          right: "20px",
        },
      });
      return {
        data: new Uint8Array(pdfBuffer),
        mimeType: "application/pdf",
        fileName: `${options?.title || "doxie-document"}.pdf`,
      };
    } finally {
      await browser.close();
    }
  }
}
