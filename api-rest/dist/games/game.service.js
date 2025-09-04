"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const game_Entity_1 = require("./game.Entity");
let gameService = class gameService {
    constructor(gameRepository) {
        this.gameRepository = gameRepository;
    }
    getAllGames() {
        return this.gameRepository.find();
    }
    async getGameById(id) {
        const user = await this.gameRepository.findOne({ where: { id: id } });
        return user;
    }
    async addGame(game) {
        const addedGame = this.gameRepository.create(game);
        await this.gameRepository.save(addedGame);
        return addedGame;
    }
    async setP1Name(gameId, name) {
        return this.gameRepository.update(gameId, {
            p1_userName: name
        });
    }
    async setP2Name(gameId, name) {
        return this.gameRepository.update(gameId, {
            p2_userName: name
        });
    }
    async setP1Score(gameId, score) {
        return this.gameRepository.update(gameId, {
            p1_score: score
        });
    }
    async setP2Score(gameId, score) {
        return this.gameRepository.update(gameId, {
            p2_score: score
        });
    }
};
gameService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(game_Entity_1.default)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], gameService);
exports.gameService = gameService;
//# sourceMappingURL=game.service.js.map