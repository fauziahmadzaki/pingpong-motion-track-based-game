import { create } from 'zustand';

export type GameMode = 'none' | 'freeplay' | 'ranked';
export type GameStatus = 'landing' | 'playing' | 'gameover';

interface GameState {
  scorePlayer: number;
  scoreAI: number;
  gameStatus: GameStatus;
  gameMode: GameMode;
  winner: 'Player' | 'AI' | null;
  ballResetTrigger: number;
  incrementScorePlayer: () => void;
  incrementScoreAI: () => void;
  startFreeplay: () => void;
  startRanked: () => void;
  goToLanding: () => void;
  resetBall: () => void;
}

const MAX_SCORE = 21;

export const useGameStore = create<GameState>((set, get) => ({
  scorePlayer: 0,
  scoreAI: 0,
  gameStatus: 'landing',
  gameMode: 'none',
  winner: null,
  ballResetTrigger: 0,

  incrementScorePlayer: () => {
    const { gameMode } = get();
    set((state) => {
      const newScore = state.scorePlayer + 1;
      // Only trigger gameover in ranked mode
      if (gameMode === 'ranked' && newScore >= MAX_SCORE) {
        return { scorePlayer: newScore, gameStatus: 'gameover', winner: 'Player' };
      }
      return { scorePlayer: newScore };
    });
  },

  incrementScoreAI: () => {
    const { gameMode } = get();
    set((state) => {
      const newScore = state.scoreAI + 1;
      if (gameMode === 'ranked' && newScore >= MAX_SCORE) {
        return { scoreAI: newScore, gameStatus: 'gameover', winner: 'AI' };
      }
      return { scoreAI: newScore };
    });
  },

  startFreeplay: () => {
    set({
      scorePlayer: 0,
      scoreAI: 0,
      winner: null,
      gameMode: 'freeplay',
      gameStatus: 'playing',
      ballResetTrigger: Date.now(),
    });
  },

  startRanked: () => {
    set({
      scorePlayer: 0,
      scoreAI: 0,
      winner: null,
      gameMode: 'ranked',
      gameStatus: 'playing',
      ballResetTrigger: Date.now(),
    });
  },

  goToLanding: () => set({
    gameStatus: 'landing',
    gameMode: 'none',
    scorePlayer: 0,
    scoreAI: 0,
    winner: null,
  }),

  resetBall: () => {
    const { gameStatus } = get();
    if (gameStatus !== 'gameover') {
      set({ ballResetTrigger: Date.now() });
    }
  },
}));
