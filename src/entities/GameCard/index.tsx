import React from 'react';
import { Game } from '../game/model/types';
import styles from './GameCard.module.scss';

const IMAGE_BASE_URL = 'https://bsw-dk1.pragmaticplay.net/game_pic/square/200/';

interface GameCardProps {
  game: Game;
}

export const GameCard = ({ game }: GameCardProps) => {
  const imageUrl = `${IMAGE_BASE_URL}${game.gameID}.png`;

  const onImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'https://via.placeholder.com/243x150?text=No+Image';
  };

  return (
    <div className={styles.card}>
      <img
        src={imageUrl}
        alt={game.gameName}
        className={styles.image}
        loading="lazy"
        onError={onImageError}
      />
      <div className={styles.title}>{game.gameName}</div>
    </div>
  );
};
