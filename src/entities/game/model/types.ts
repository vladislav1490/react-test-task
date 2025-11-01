export interface Game {
  gameID: string;
  gameName: string;
  gameTypeID: string;
}

export interface GameApiResponse {
  result: Game[];
  status: number;
  error_message: string;
}
