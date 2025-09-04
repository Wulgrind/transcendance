import Game from './game.entity';
import { gameService } from './game.service';
export declare class gameController {
    private readonly gameService;
    constructor(gameService: gameService);
    private readonly service;
    getGames(): Promise<Game[]>;
    getGameById(id: number): Promise<Game>;
}
