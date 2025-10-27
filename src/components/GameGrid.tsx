import { useEffect, useRef } from 'react';
import { Coordinates } from '@/utils/gridGenerator';
import { cn } from '@/lib/utils';

interface GameGridProps {
  grid: string[][];
  selectedCells: Coordinates[];
  foundCells: Set<string>;
  revealedCells: Set<string>;
  hintCell: Coordinates | null;
  onSelectionStart: (coords: Coordinates) => void;
  onSelectionMove: (coords: Coordinates) => void;
  onSelectionEnd: () => void;
}

export function GameGrid({
  grid,
  selectedCells,
  foundCells,
  revealedCells,
  hintCell,
  onSelectionStart,
  onSelectionMove,
  onSelectionEnd
}: GameGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        onSelectionEnd();
      }
    };

    const handleTouchEnd = () => {
      if (isDragging.current) {
        isDragging.current = false;
        onSelectionEnd();
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSelectionEnd]);

  const getCellKey = (r: number, c: number) => `${r},${c}`;

  const isCellSelected = (r: number, c: number) =>
    selectedCells.some(cell => cell.r === r && cell.c === c);

  const isCellFound = (r: number, c: number) =>
    foundCells.has(getCellKey(r, c));

  const isCellRevealed = (r: number, c: number) =>
    revealedCells.has(getCellKey(r, c));

  const isCellHint = (r: number, c: number) =>
    hintCell !== null && hintCell.r === r && hintCell.c === c;

  const handleCellInteractionStart = (r: number, c: number, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    isDragging.current = true;
    onSelectionStart({ r, c });
  };

  const handleCellInteractionMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging.current) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const element = document.elementFromPoint(clientX, clientY) as HTMLElement;
    if (element && element.dataset?.r && element.dataset?.c) {
      const r = parseInt(element.dataset.r);
      const c = parseInt(element.dataset.c);
      onSelectionMove({ r, c });
    }
  };

  const size = grid.length;
  const cellSize = size <= 10 ? 'text-2xl md:text-3xl' : size <= 12 ? 'text-xl md:text-2xl' : 'text-lg md:text-xl';

  return (
    <div className="bg-card p-3 rounded-2xl shadow-lg w-full aspect-square">
      <div
        ref={gridRef}
        className="grid w-full h-full gap-1"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`
        }}
        onMouseMove={handleCellInteractionMove}
        onTouchMove={handleCellInteractionMove}
      >
        {grid.map((row, r) =>
          row.map((letter, c) => (
            <div
              key={getCellKey(r, c)}
              data-r={r}
              data-c={c}
              className={cn(
                'grid-cell',
                cellSize,
                isCellSelected(r, c) && 'selecting',
                isCellFound(r, c) && 'found',
                isCellRevealed(r, c) && 'revealed',
                isCellHint(r, c) && 'hint'
              )}
              onMouseDown={(e) => handleCellInteractionStart(r, c, e)}
              onTouchStart={(e) => handleCellInteractionStart(r, c, e)}
            >
              {letter}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
