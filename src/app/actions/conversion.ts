'use server';

import { HtmlToPdfConverter } from '@/lib/html-to-pdf';

export const convertHtmlToPdfAction = async (content: string, options?: IConversionOptions) => {
  try {
    if (!content) {
      throw new Error('Content is required');
    }

    const converter = new HtmlToPdfConverter();
    const result = await converter.convert(content, options);

    // Return the data as a plain object that can be serialized
    // Uint8Array is serializable in Next.js Server Actions
    return {
      success: true,
      data: result.data,
      mimeType: result.mimeType,
      fileName: result.fileName,
    };
  } catch (error: any) {
    console.error('Server Action Error:', error);
    return {
      success: false,
      error: error.message || 'Failed to convert document',
    };
  }
};
