import { cn } from '@/lib/utils';

interface WordListProps {
  words: Array<{ original: string; normalized: string }>;
  foundWords: Set<string>;
}

export function WordList({ words, foundWords }: WordListProps) {
  return (
    <aside className="w-full md:w-1/3 bg-card/70 p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-primary border-b-4 border-primary/20 pb-2 mb-4">
        Palavras
      </h3>
      <ul className="space-y-2 text-lg md:text-xl font-semibold">
        {words.map((word) => (
          <li
            key={word.normalized}
            className={cn(
              'transition-all duration-300',
              foundWords.has(word.normalized) && 'word-found'
            )}
          >
            {word.original}
          </li>
        ))}
      </ul>
    </aside>
  );
}
