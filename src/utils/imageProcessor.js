export async function processImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(',')[1];
      resolve({
        pageNumber: 1,
        text: '',
        imageBase64: base64,
        type: file.type
      });
    };
    reader.readAsDataURL(file);
  });
}