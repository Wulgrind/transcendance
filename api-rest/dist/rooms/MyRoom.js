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
exports.MyRoom = void 0;
const colyseus_1 = require("colyseus");
const MyRoomState_1 = require("./schema/MyRoomState");
const user_entity_1 = require("../users/entities/user.entity");
const game_entity_1 = require("../games/game.entity");
const game_service_1 = require("../games/game.service");
const users_service_1 = require("../users/users.service");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let MyRoom = class MyRoom extends colyseus_1.Room {
    constructor(userRepository) {
        super();
        this.userRepository = userRepository;
        this.gameData = null;
    }
    onCreate(options) {
        this.setState(new MyRoomState_1.MyRoomState());
        this.game = new game_entity_1.default;
    }
    async onJoin(client, options) {
        console.log(client.sessionId, "joined!");
        client.send("clientsNb", { clientsNb: this.clients.length });
        this.onMessage("p1Data", async (client, message) => {
            this.game.p1_userName = message.p1_userName;
            this.game.p1_score = message.p1_score;
            this.player1 = await this.userService.getUserByUsername(message.p1_username);
            console.log(this.player1);
        });
        this.onMessage("p2Data", async (client, message) => {
            this.game.p2_userName = message.p2_userName;
            this.game.p2_score = message.p2_score;
            this.player2 = await this.userService.getUserByUsername(message.p2_username);
        });
        this.onMessage("p1", (client, message) => {
        });
    }
    onLeave(client, consented) {
        console.log(client.sessionId, "left!");
    }
    async onDispose() {
        console.log("room", this.roomId, "disposing...");
    }
};
__decorate([
    (0, common_1.Inject)(game_service_1.gameService),
    __metadata("design:type", game_service_1.gameService)
], MyRoom.prototype, "gameService", void 0);
__decorate([
    (0, common_1.Inject)(users_service_1.UsersService),
    __metadata("design:type", users_service_1.UsersService)
], MyRoom.prototype, "userService", void 0);
MyRoom = __decorate([
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.default)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MyRoom);
exports.MyRoom = MyRoom;
//# sourceMappingURL=MyRoom.js.map