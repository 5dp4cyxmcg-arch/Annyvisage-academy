export const sanitizeText = (value: string, maxLength: number) =>
  value.replace(/[<>]/g, '').trim().slice(0, maxLength);
