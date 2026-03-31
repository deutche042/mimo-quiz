export const medicalSubjects = [
  'Anatomy',
  'Physiology',
  'Biochemistry',
  'Pathology',
  'Pharmacology',
  'Microbiology',
  'Surgery',
  'Internal Medicine',
  'Pediatrics',
  'Obstetrics & Gynecology',
  'Psychiatry',
  'Radiology'
];

export const labelMap = {
  mcqCount: 'MCQ',
  tfCount: 'True/False',
  saCount: 'Short Answer',
  fbCount: 'Fill in Blank'
};

export const errorMessages = {
  FILE_TOO_LARGE: 'File exceeds 20MB limit. Please compress and retry.',
  UNSUPPORTED_FORMAT: 'Unsupported file type. Use PDF, PPTX, DOCX, or images.',
  API_QUOTA: 'API quota reached. Please wait a moment and try again.',
  PARSE_ERROR: 'Could not parse AI response. Retrying...',
  NETWORK_ERROR: 'Network error. Check your connection.',
  NO_API_KEY: 'Please enter your OpenRouter API key in settings.',
  FILE_TOO_LARGE: 'File is too large. Maximum size is 20MB.'
};