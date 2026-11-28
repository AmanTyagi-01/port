/**
 * 5x7 bitmap font used only to decode "AMAN TYAGI" out of the binary
 * rain background (Cyber Red theme's hidden feature, spec section 45).
 */
const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10101", "10011", "10001", "10001"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

export interface LitCell {
  col: number;
  row: number;
}

export interface LetterformMap {
  cells: LitCell[];
  totalCols: number;
  totalRows: number;
}

/** Builds a flat list of {col,row} lit cells for a word: 5-col glyphs (3 for space) + 1-col gap, 7 rows tall. */
export function buildLitCells(word: string): LetterformMap {
  const cells: LitCell[] = [];
  let colOffset = 0;
  for (const ch of word) {
    const glyph = GLYPHS[ch] ?? GLYPHS[" "];
    const width = glyph[0].length;
    for (let row = 0; row < glyph.length; row++) {
      for (let col = 0; col < width; col++) {
        if (glyph[row][col] === "1") {
          cells.push({ col: colOffset + col, row });
        }
      }
    }
    colOffset += width + 1;
  }
  return { cells, totalCols: colOffset - 1, totalRows: 7 };
}

export const DECODE_WORD = "AMAN TYAGI";
export const DECODE_MAP = buildLitCells(DECODE_WORD);
