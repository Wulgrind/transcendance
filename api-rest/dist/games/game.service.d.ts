import { Repository } from 'typeorm';
import Game from './game.Entity';
export declare class gameService {
    gameRepository: Repository<Game>;
    constructor(gameRepository: Repository<Game>);
    getAllGames(): Promise<Game[]>;
    getGameById(id: number): Promise<Game>;
    addGame(game: Game): Promise<Game>;
    setP1Name(gameId: number, name: string): Promise<import("typeorm").UpdateResult>;
    setP2Name(gameId: number, name: string): Promise<import("typeorm").UpdateResult>;
    setP1Score(gameId: number, score: number): Promise<import("typeorm").UpdateResult>;
    setP2Score(gameId: number, score: number): Promise<import("typeorm").UpdateResult>;
}
