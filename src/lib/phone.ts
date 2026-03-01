export function normalizeTRPhone(input: string): string {
  const digits = (input || "").replace(/\D/g, "");
  if (!digits) return "";
  // Accept formats: 0XXXXXXXXXX, 90XXXXXXXXXX, +90XXXXXXXXXX, XXXXXXXXXX
  let d = digits;
  if (d.startsWith("90") && d.length === 12) d = d.slice(2);
  if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  // now should be 10 digits (5XXXXXXXXX)
  if (d.length !== 10) return "";
  return d;
}
