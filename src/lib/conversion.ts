export type ConversionResult = {
  result: string | null;
  error: string | null;
};

/**
 * Converts binary code into UTF-8 text.
 * Supports space-separated bytes and continuous binary strings.
 */
export function binaryToText(input: string): ConversionResult {
  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { result: null, error: "Please enter binary code to convert." };
  }

  const digits = trimmed.replace(/\s/g, "");

  if (!/^[01]+$/.test(digits)) {
    return {
      result: null,
      error: "Invalid binary input. Use only 0s and 1s (spaces and line breaks are allowed).",
    };
  }

  if (digits.length % 8 !== 0) {
    return {
      result: null,
      error: "Incomplete binary byte. Every character must be encoded in exactly 8 bits.",
    };
  }

  const bytes = new Uint8Array(digits.length / 8);
  for (let i = 0; i < digits.length; i += 8) {
    bytes[i / 8] = parseInt(digits.slice(i, i + 8), 2);
  }

  return { result: new TextDecoder().decode(bytes), error: null };
}

/**
 * Converts text into UTF-8 binary.
 * Each byte is encoded as exactly 8 bits, separated by spaces.
 */
export function textToBinary(input: string): ConversionResult {
  if (input.trim().length === 0) {
    return { result: null, error: "Please enter text to convert." };
  }

  const bytes = new TextEncoder().encode(input);
  const binary = Array.from(bytes)
    .map((byte) => byte.toString(2).padStart(8, "0"))
    .join(" ");

  return { result: binary, error: null };
}
