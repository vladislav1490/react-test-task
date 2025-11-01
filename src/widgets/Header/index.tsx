import { GameSearch } from '../../features/game-filters/ui/GameSearch';
import { GameTypeFilter } from '../../features/game-filters/ui/GameTypeFilter';
import styles from './Header.module.scss';

interface HeaderProps {
  gameTypes: string[];
}

export const Header = ({ gameTypes }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.leftPanel}>
        <GameTypeFilter types={gameTypes} />
      </div>
      <div className={styles.rightPanel}>
        <GameSearch />
        <button className={styles.searchButton}>SEARCH</button>
      </div>
    </header>
  );
};
