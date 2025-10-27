import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Trophy } from 'lucide-react';

interface CompletionModalProps {
  isOpen: boolean;
  message: string;
  onNext: () => void;
}

export function CompletionModal({ isOpen, message, onNext }: CompletionModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div
        className={`bg-card rounded-2xl p-8 text-center shadow-2xl max-w-md w-full transform transition-all duration-300 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div className="flex justify-center mb-4">
          <div className="bg-success/10 p-4 rounded-full">
            <Trophy className="w-16 h-16 text-success" />
          </div>
        </div>
        <h2 className="text-4xl font-black text-success mb-2">Parabéns!</h2>
        <p className="text-lg mb-4 text-foreground">Você completou o nível!</p>
        <div className="bg-primary/10 p-4 rounded-lg mb-6">
          <p className="text-primary font-bold text-lg mb-2">Você sabia?</p>
          <p className="text-md text-foreground/80">{message}</p>
        </div>
        <Button
          onClick={onNext}
          className="w-full bg-success hover:bg-success/90 text-success-foreground font-bold py-6 px-6 rounded-full text-xl shadow-lg transition-transform transform hover:scale-105"
        >
          Próximo Nível
        </Button>
      </div>
    </div>
  );
}
