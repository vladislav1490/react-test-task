import { useState, useEffect } from 'react';
import { Game } from '../../entities/game/model/types';
import { GameCard } from '../../entities/GameCard';
import { useIntersection } from '../../shared/hooks/useIntersection';
import styles from './GameGrid.module.scss';

const CHUNK_SIZE = 40;

interface GameGridProps {
  games: Game[];
}

export const GameGrid = ({ games }: GameGridProps) => {
  const [visibleCount, setVisibleCount] = useState(CHUNK_SIZE);

  useEffect(() => {
    setVisibleCount(CHUNK_SIZE);
  }, [games]);

  const loadMore = () => {
    setVisibleCount((prevCount) => prevCount + CHUNK_SIZE);
  };

  const hasMore = visibleCount < games.length;

  const loadMoreRef = useIntersection({
    onIntersect: loadMore,
    enabled: hasMore,
  });

  const visibleGames = games.slice(0, visibleCount);

  if (games.length === 0) {
    return <div className={styles.notFound}>No games found.</div>;
  }

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.grid}>
        {visibleGames.map((game) => (
          <GameCard key={game.gameID} game={game} />
        ))}
      </div>
      {hasMore && <div ref={loadMoreRef} className={styles.trigger} />}
    </div>
  );
};
