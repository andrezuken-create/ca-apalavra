import { Button } from './ui/button';
import { Lightbulb, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameControlsProps {
  helpCount: number;
  maxHelp: number;
  onHelp: () => void;
  onShowAnswers: () => void;
  areAnswersRevealed: boolean;
}

export function GameControls({
  helpCount,
  maxHelp,
  onHelp,
  onShowAnswers,
  areAnswersRevealed
}: GameControlsProps) {
  return (
    <div className="flex flex-wrap gap-4 mt-4 justify-center">
      <Button
        onClick={onHelp}
        disabled={helpCount >= maxHelp}
        className={cn(
          "flex items-center gap-2 font-bold py-6 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105",
          "bg-accent hover:bg-accent/90 text-accent-foreground",
          "disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed disabled:hover:scale-100"
        )}
      >
        <Lightbulb className="w-6 h-6" />
        <span>Ajuda ({maxHelp - helpCount})</span>
      </Button>
      <Button
        onClick={onShowAnswers}
        disabled={areAnswersRevealed}
        className={cn(
          "flex items-center gap-2 font-bold py-6 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105",
          areAnswersRevealed 
            ? "bg-hint hover:bg-hint/90 text-hint-foreground" 
            : "bg-primary hover:bg-primary/90 text-primary-foreground"
        )}
      >
        <Eye className="w-6 h-6" />
        <span>Exibir Respostas</span>
      </Button>
    </div>
  );
}
