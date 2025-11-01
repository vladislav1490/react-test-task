import { useMemo } from 'react';
import { useGetGamesQuery } from 'entities/game/api/gameApi';
import { useAppSelector } from 'shared/hooks/redux';
import { Header } from 'widgets/Header';
import { GameGrid } from 'widgets/GameGrid';
import { Game } from 'entities/game/model/types';
import styles from './GameListPage.module.scss';
import providerIconSvg from 'shared/assets/icons/provider-icon.svg';

export const GameListPage = () => {
  const { data: allGames = [], isLoading, error } = useGetGamesQuery();
  const { searchQuery, gameType } = useAppSelector((state) => state.filters);
  const gameTypes = useMemo(() => {
    const types = new Set(allGames.map((game: Game) => game.gameTypeID));
    return ['All', ...Array.from(types)];
  }, [allGames]);
  const filteredGames = useMemo(() => {
    let games: Game[] = [...allGames];
    if (gameType !== 'All') {
      games = games.filter((game) => game.gameTypeID === gameType);
    }
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      games = games.filter((game) =>
        game.gameName.toLowerCase().includes(lowerQuery)
      );
    }
    return games;
  }, [allGames, searchQuery, gameType]);

  if (isLoading) {
    const loaderClass = styles?.loader ?? 'loading-fallback';
    return <div className={loaderClass}>Loading...</div>;
  }

  if (error) {
    const errorClass = styles?.error ?? 'error-fallback';
    const errorMessage = 'Failed to load games.';
    return <div className={errorClass}>{errorMessage}</div>;
  }

  const pageClass = styles?.gamePage ?? 'page-fallback';
  return (
    <div className={pageClass}>
      <Header gameTypes={gameTypes as string[]} />

      <div className={styles.providerHeader}>
        <img
          src={providerIconSvg}
          alt=""
          aria-hidden="true"
          className={styles.providerIcon}
        />
        <h2 className={styles.providerTitle}>Pragmatic Play</h2>
      </div>

      <GameGrid games={filteredGames} />
    </div>
  );
};
