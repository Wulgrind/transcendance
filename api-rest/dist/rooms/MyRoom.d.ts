import { Room, Client } from "colyseus";
import { MyRoomState } from "./schema/MyRoomState";
import User from '../users/entities/user.entity';
import Game from '../games/game.entity';
import { Repository } from 'typeorm';
export declare class MyRoom extends Room<MyRoomState> {
    userRepository: Repository<User>;
    constructor(userRepository: Repository<User>);
    private gameService;
    private userService;
    gameData: any;
    game: Game;
    player1: User;
    player2: User;
    onCreate(options: any): void;
    onJoin(client: Client, options: any): Promise<void>;
    onLeave(client: Client, consented: boolean): void;
    onDispose(): Promise<void>;
}
