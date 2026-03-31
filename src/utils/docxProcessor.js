import mammoth from 'mammoth';

export async function processDOCX(file) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  
  return {
    pageNumber: 1,
    text: result.value,
    imageBase64: null,
    type: 'text-only'
  };
}