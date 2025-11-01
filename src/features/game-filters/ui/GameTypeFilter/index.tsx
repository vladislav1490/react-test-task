import React from 'react';
import { useAppDispatch, useAppSelector } from '../../../../shared/hooks/redux';
import { setGameType } from '../../model/filterSlice';
import styles from './GameTypeFilter.module.scss';
import arrowDownIcon from '../../../../shared/assets/icons/arrow-down.svg';

interface GameTypeFilterProps {
  types: string[];
}

export const GameTypeFilter = ({ types }: GameTypeFilterProps) => {
  const dispatch = useAppDispatch();
  const currentType = useAppSelector((state) => state.filters.gameType);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setGameType(e.target.value));
  };

  return (
    <div className={styles.filterWrapper}>
      <label htmlFor="game-type" className={styles.label}>
        Game Type
      </label>
      <div className={styles.selectContainer}>
        <select
          id="game-type"
          className={styles.select}
          value={currentType}
          onChange={handleChange}
        >
          {types.map((type) => (
            <option key={type} value={type}>
              {type === 'All' ? 'All' : type.toUpperCase()}
            </option>
          ))}
        </select>
        <img
          src={arrowDownIcon}
          className={styles.arrowIcon}
          alt=""
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
