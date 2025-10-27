import { useState, useEffect, useCallback } from 'react';
import { GameGrid } from '@/components/GameGrid';
import { WordList } from '@/components/WordList';
import { CompletionModal } from '@/components/CompletionModal';
import { GameControls } from '@/components/GameControls';
import { LEVELS } from '@/data/levels';
import { 
  generateGrid, 
  calculateGridSize, 
  normalizeString,
  Coordinates,
  WordLocation 
} from '@/utils/gridGenerator';
import { useAudio } from '@/hooks/useAudio';
import { toast } from 'sonner';

const MAX_HELP = 2;

interface WordInfo {
  original: string;
  normalized: string;
}

const Index = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [grid, setGrid] = useState<string[][]>([]);
  const [wordsToFind, setWordsToFind] = useState<WordInfo[]>([]);
  const [wordLocations, setWordLocations] = useState<WordLocation>({});
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [selectedCells, setSelectedCells] = useState<Coordinates[]>([]);
  const [foundCells, setFoundCells] = useState<Set<string>>(new Set());
  const [revealedCells, setRevealedCells] = useState<Set<string>>(new Set());
  const [hintCell, setHintCell] = useState<Coordinates | null>(null);
  const [helpUsed, setHelpUsed] = useState(0);
  const [areAnswersRevealed, setAreAnswersRevealed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startCoords, setStartCoords] = useState<Coordinates | null>(null);

  const { initializeAudio, playSuccess, playSelect, playError } = useAudio();

  const startGame = useCallback((levelIndex: number) => {
    if (levelIndex >= LEVELS.length) {
      toast.success('Parabéns! Você completou todos os níveis!');
      return;
    }

    const level = LEVELS[levelIndex];
    const words = level.words.map(w => ({
      original: w,
      normalized: normalizeString(w)
    }));

    setCurrentLevel(levelIndex);
    setWordsToFind(words);
    setFoundWords(new Set());
    setFoundCells(new Set());
    setRevealedCells(new Set());
    setHelpUsed(0);
    setAreAnswersRevealed(false);
    setIsModalOpen(false);
    setSelectedCells([]);
    setHintCell(null);

    let success = false;
    let gridSize = calculateGridSize(words.map(w => w.normalized));
    
    while (!success) {
      const result = generateGrid(gridSize, words.map(w => w.normalized));
      if (result) {
        setGrid(result.grid);
        setWordLocations(result.locations);
        success = true;
      } else {
        gridSize++;
      }
    }
  }, []);

  useEffect(() => {
    startGame(0);
  }, [startGame]);

  const getCellKey = (r: number, c: number) => `${r},${c}`;

  const checkWord = useCallback((cells: Coordinates[]) => {
    if (cells.length < 2) return;

    const selectedWord = cells.map(({ r, c }) => grid[r][c]).join('');

    for (const word of wordsToFind) {
      if (foundWords.has(word.normalized)) continue;

      const wordCoords = wordLocations[word.normalized];
      if (!wordCoords) continue;

      const matches = 
        cells.length === wordCoords.length &&
        cells.every((cell, i) => 
          cell.r === wordCoords[i].r && cell.c === wordCoords[i].c
        );

      const matchesReverse =
        cells.length === wordCoords.length &&
        cells.every((cell, i) =>
          cell.r === wordCoords[wordCoords.length - 1 - i].r &&
          cell.c === wordCoords[wordCoords.length - 1 - i].c
        );

      if (matches || matchesReverse) {
        playSuccess();
        
        const newFoundWords = new Set(foundWords);
        newFoundWords.add(word.normalized);
        setFoundWords(newFoundWords);

        const newFoundCells = new Set(foundCells);
        cells.forEach(cell => {
          newFoundCells.add(getCellKey(cell.r, cell.c));
        });
        setFoundCells(newFoundCells);

        toast.success(`Encontrou: ${word.original}!`);

        if (newFoundWords.size === wordsToFind.length) {
          setTimeout(() => {
            playSuccess();
            setIsModalOpen(true);
          }, 500);
        }

        return true;
      }
    }

    playError();
    return false;
  }, [grid, wordsToFind, foundWords, wordLocations, foundCells, playSuccess, playError]);

  const getLineCells = (start: Coordinates, end: Coordinates): Coordinates[] => {
    const cells: Coordinates[] = [];
    const dr = Math.sign(end.r - start.r);
    const dc = Math.sign(end.c - start.c);

    let r = start.r;
    let c = start.c;

    while (true) {
      cells.push({ r, c });
      if (r === end.r && c === end.c) break;
      r += dr;
      c += dc;
    }

    return cells;
  };

  const handleSelectionStart = (coords: Coordinates) => {
    initializeAudio();
    playSelect();
    setIsDragging(true);
    setStartCoords(coords);
    setSelectedCells([coords]);
  };

  const handleSelectionMove = (coords: Coordinates) => {
    if (!isDragging || !startCoords) return;

    const dr = Math.abs(coords.r - startCoords.r);
    const dc = Math.abs(coords.c - startCoords.c);

    if (dr === 0 || dc === 0 || dr === dc) {
      const cells = getLineCells(startCoords, coords);
      setSelectedCells(cells);
    }
  };

  const handleSelectionEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    checkWord(selectedCells);
    setSelectedCells([]);
    setStartCoords(null);
  };

  const handleHelp = () => {
    if (helpUsed >= MAX_HELP) return;

    const unfoundWords = wordsToFind.filter(w => !foundWords.has(w.normalized));
    if (unfoundWords.length === 0) return;

    const randomWord = unfoundWords[Math.floor(Math.random() * unfoundWords.length)];
    const wordCoords = wordLocations[randomWord.normalized];

    if (wordCoords && wordCoords.length > 0) {
      const randomCell = wordCoords[Math.floor(Math.random() * wordCoords.length)];
      setHintCell(randomCell);
      setHelpUsed(helpUsed + 1);
      playSelect();
      toast.info(`Dica: Procure por "${randomWord.original}"`);

      setTimeout(() => {
        setHintCell(null);
      }, 2000);
    }
  };

  const handleShowAnswers = () => {
    if (areAnswersRevealed) return;

    const newRevealedCells = new Set<string>();
    
    wordsToFind.forEach(word => {
      if (!foundWords.has(word.normalized)) {
        const wordCoords = wordLocations[word.normalized];
        if (wordCoords) {
          wordCoords.forEach(coord => {
            newRevealedCells.add(getCellKey(coord.r, coord.c));
          });
        }
      }
    });

    setRevealedCells(newRevealedCells);
    setAreAnswersRevealed(true);
    playSelect();
    toast.info('Respostas reveladas!');
  };

  const handleNextLevel = () => {
    setIsModalOpen(false);
    startGame(currentLevel + 1);
  };

  const level = LEVELS[currentLevel];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-4xl md:text-6xl font-black text-primary mb-2">
            Caça-Palavras Nutritivo
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-primary/80">
            Nível {currentLevel + 1}: {level.title}
          </h2>
        </header>

        <main className="flex flex-col md:flex-row gap-6 md:gap-10">
          <div className="w-full md:w-2/3 flex flex-col items-center">
            <GameGrid
              grid={grid}
              selectedCells={selectedCells}
              foundCells={foundCells}
              revealedCells={revealedCells}
              hintCell={hintCell}
              onSelectionStart={handleSelectionStart}
              onSelectionMove={handleSelectionMove}
              onSelectionEnd={handleSelectionEnd}
            />
            <GameControls
              helpCount={helpUsed}
              maxHelp={MAX_HELP}
              onHelp={handleHelp}
              onShowAnswers={handleShowAnswers}
              areAnswersRevealed={areAnswersRevealed}
            />
          </div>

          <WordList words={wordsToFind} foundWords={foundWords} />
        </main>
      </div>

      <CompletionModal
        isOpen={isModalOpen}
        message={level.message}
        onNext={handleNextLevel}
      />
    </div>
  );
};

export default Index;
