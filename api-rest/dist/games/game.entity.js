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
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
let Game = class Game {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Game.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'text',
        default: 'No player1'
    }),
    __metadata("design:type", String)
], Game.prototype, "p1_userName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'text',
        default: 'No player2'
    }),
    __metadata("design:type", String)
], Game.prototype, "p2_userName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'number',
        default: 0
    }),
    __metadata("design:type", Number)
], Game.prototype, "p1_score", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'number',
        default: 0
    }),
    __metadata("design:type", Number)
], Game.prototype, "p2_score", void 0);
Game = __decorate([
    (0, typeorm_1.Entity)('game')
], Game);
exports.default = Game;
//# sourceMappingURL=game.entity.js.map