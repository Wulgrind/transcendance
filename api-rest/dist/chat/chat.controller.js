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
exports.ChatController = void 0;
const common_1 = require("@nestjs/common");
const jwt_authguards_1 = require("../auth/jwt-authguards");
const chat_service_1 = require("./chat.service");
let ChatController = class ChatController {
    constructor(chatService) {
        this.chatService = chatService;
    }
    async getUsers() {
        return await this.service.getAllRooms();
    }
    async createRoom(body) {
        return this.service.createRoom(body);
    }
    async createGlobalRoom() {
        return this.service.createGlobalRoom();
    }
    async createMyFriendsRoom(body) {
        return this.service.createMyFriendsRoom(body);
    }
    async checkIfMember(body) {
        return this.service.checkIfMember(body);
    }
    async joinRoom(body) {
        return this.service.joinRoom(body);
    }
    async editRoom(body) {
        return this.service.editRoom(body);
    }
    async getActiveRoom(id, body) {
        return this.service.getActiveRoom(id);
    }
    async adminizer(body) {
        return this.service.adminizer(body);
    }
    async setPassword(body) {
        return this.service.setPassword(body);
    }
    async leaveRoom(body) {
        return this.service.leaveRoom(body);
    }
    async blockMember(body) {
        return this.service.blockMember(body);
    }
    async unBlockMember(body) {
        return await this.service.unblockMember(body);
    }
    async muteMember(body) {
        return this.service.muteMember(body);
    }
    async unmuteMember(body) {
        return await this.service.unmuteMember(body);
    }
    async checkMute(body) {
        return await this.service.checkMute(body);
    }
    async roomInvitation(body) {
        return await this.service.roomInvitation(body);
    }
    async checkRoomInvitation(body) {
        return await this.service.checkRoomInvitation(body);
    }
    async acceptOneRoomInvitation(body) {
        return await this.service.acceptOneRoomInvitation(body);
    }
    async saveMessage(body) {
        return await this.service.saveMessage(body);
    }
    async getRoomMessages(body) {
        return await this.service.getRoomMessages(body);
    }
};
__decorate([
    (0, common_1.Inject)(chat_service_1.ChatService),
    __metadata("design:type", chat_service_1.ChatService)
], ChatController.prototype, "service", void 0);
__decorate([
    (0, common_1.Get)('/rooms'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getUsers", null);
__decorate([
    (0, common_1.Post)('/createRoom'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "createRoom", null);
__decorate([
    (0, common_1.UseGuards)(jwt_authguards_1.JwtAuthGuard),
    (0, common_1.Post)('/createGlobalRoom'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "createGlobalRoom", null);
__decorate([
    (0, common_1.Post)('/createMyfriendsRoom'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "createMyFriendsRoom", null);
__decorate([
    (0, common_1.Post)('/checkIfMember'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "checkIfMember", null);
__decorate([
    (0, common_1.Post)('/joinRoom'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "joinRoom", null);
__decorate([
    (0, common_1.Post)('/editRoom'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "editRoom", null);
__decorate([
    (0, common_1.Get)('/getActiveRoom/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getActiveRoom", null);
__decorate([
    (0, common_1.Post)('/adminizer'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "adminizer", null);
__decorate([
    (0, common_1.Post)('setPassword'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "setPassword", null);
__decorate([
    (0, common_1.Post)('/leaveRoom'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "leaveRoom", null);
__decorate([
    (0, common_1.Post)('/blockMember'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "blockMember", null);
__decorate([
    (0, common_1.Post)('/unblockMember'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "unBlockMember", null);
__decorate([
    (0, common_1.Post)('/muteMember'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "muteMember", null);
__decorate([
    (0, common_1.Post)('/unmuteMember'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "unmuteMember", null);
__decorate([
    (0, common_1.Post)('/checkMute'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "checkMute", null);
__decorate([
    (0, common_1.Post)('roomInvitation'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "roomInvitation", null);
__decorate([
    (0, common_1.Post)('/checkRoomInvitation'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "checkRoomInvitation", null);
__decorate([
    (0, common_1.Post)('/acceptOneRoomInvitation'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "acceptOneRoomInvitation", null);
__decorate([
    (0, common_1.Post)('saveMessage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "saveMessage", null);
__decorate([
    (0, common_1.Post)('getRoomMessages'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "getRoomMessages", null);
ChatController = __decorate([
    (0, common_1.Controller)('chat'),
    __metadata("design:paramtypes", [chat_service_1.ChatService])
], ChatController);
exports.ChatController = ChatController;
//# sourceMappingURL=chat.controller.js.map