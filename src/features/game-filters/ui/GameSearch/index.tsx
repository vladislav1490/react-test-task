import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '../../../../shared/hooks/redux';
import { setSearchQuery } from '../../model/filterSlice';
import { useDebounce } from '../../../../shared/hooks/useDebounce';
import styles from './GameSearch.module.scss';
import searchIcon from '../../../../shared/assets/icons/search-icon.svg';

export const GameSearch = () => {
  const [localSearch, setLocalSearch] = useState('');
  const debouncedSearch = useDebounce(localSearch, 300);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  return (
    <div className={styles.searchContainer}>
      <label htmlFor="search-game" className={styles.label}>
        Search
      </label>
      <div className={styles.inputWrapper}>
        <input
          id="search-game"
          className={styles.input}
          type="search"
          placeholder="Search"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
        <img
          src={searchIcon}
          className={styles.searchIcon}
          alt=""
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
