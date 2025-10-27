export interface Coordinates {
  r: number;
  c: number;
}

export interface Direction {
  r: number;
  c: number;
}

export interface WordLocation {
  [word: string]: Coordinates[];
}

export interface GridResult {
  grid: string[][];
  locations: WordLocation;
}

const DIRECTIONS: Direction[] = [
  { r: 0, c: 1 }, { r: 0, c: -1 }, // Horizontal
  { r: 1, c: 0 }, { r: -1, c: 0 }, // Vertical
  { r: 1, c: 1 }, { r: -1, c: -1 }, // Diagonal \
  { r: 1, c: -1 }, { r: -1, c: 1 }  // Diagonal /
];

export function normalizeString(str: string): string {
  return str
    .replace(/\s/g, '')
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
}

export function calculateGridSize(words: string[]): number {
  const longestWord = Math.max(...words.map(w => w.length));
  return Math.max(longestWord, words.length) + 2;
}

function canPlaceWord(
  grid: string[][],
  word: string,
  r: number,
  c: number,
  dir: Direction
): boolean {
  const size = grid.length;
  for (let i = 0; i < word.length; i++) {
    const newRow = r + i * dir.r;
    const newCol = c + i * dir.c;
    if (newRow < 0 || newRow >= size || newCol < 0 || newCol >= size) return false;
    if (grid[newRow][newCol] !== '' && grid[newRow][newCol] !== word[i]) return false;
  }
  return true;
}

export function generateGrid(size: number, words: string[]): GridResult | null {
  const grid: string[][] = Array(size).fill(null).map(() => Array(size).fill(''));
  const locations: WordLocation = {};

  for (const word of words) {
    let placed = false;
    let attempts = 0;
    
    while (!placed && attempts < 100) {
      const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
      const startRow = Math.floor(Math.random() * size);
      const startCol = Math.floor(Math.random() * size);

      if (canPlaceWord(grid, word, startRow, startCol, dir)) {
        const wordCoords: Coordinates[] = [];
        for (let i = 0; i < word.length; i++) {
          const r = startRow + i * dir.r;
          const c = startCol + i * dir.c;
          grid[r][c] = word[i];
          wordCoords.push({ r, c });
        }
        locations[word] = wordCoords;
        placed = true;
      }
      attempts++;
    }
    
    if (!placed) return null;
  }

  // Fill empty cells with random letters
  const alphabet = "AAAAAABCDEEEEFGHIJKLMNOOOOPQRSTUUUVWXYZ";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  return { grid, locations };
}
