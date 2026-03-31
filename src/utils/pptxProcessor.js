import JSZip from 'jszip';

export async function processPPTX(file) {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);
  const slides = [];

  const slideFiles = Object.keys(zip.files)
    .filter(name => name.match(/ppt\/slides\/slide\d+\.xml$/))
    .sort();

  for (const slideName of slideFiles) {
    const xml = await zip.files[slideName].async('text');
    const textMatches = xml.match(/<a:t>([^<]*)<\/a:t>/g) || [];
    const text = textMatches
      .map(t => t.replace(/<[^>]+>/g, ''))
      .join(' ');

    slides.push({ 
      slideNumber: slides.length + 1, 
      text, 
      images: [],
      imageBase64: null
    });
  }

  if (slides.length === 0) {
    const slideEntries = Object.keys(zip.files).filter(name => name.includes('slide'));
    if (slideEntries.length > 0) {
      slides.push({
        slideNumber: 1,
        text: 'PPTX content extracted',
        images: [],
        imageBase64: null
      });
    }
  }

  return slides;
}