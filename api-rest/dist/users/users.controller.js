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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const users_service_1 = require("./users.service");
let UsersController = class UsersController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    async getUsers() {
        return await this.service.getAllUsers();
    }
    async getUserById(id) {
        return await this.service.getUserById(id);
    }
    async searchUser(username) {
        return await this.service.getUserByUsername(username);
    }
    async setRegister(id, body) {
        return await this.service.setRegister(id);
    }
    async setStatus(id, body) {
        return await this.service.setRegister(id);
    }
    async updateNickname(id, body) {
        await this.service.setRegister(id);
        return await this.service.updateNickname(id, body.nickname);
    }
    async uploadFile(id, file, params) {
        let url = "http://localhost:4000/users/" + file.path;
        return this.service.updateAvatar(id, url);
    }
    async getFile(filename, res) {
        res.sendFile(filename, { root: './upload' });
    }
    async sendFriendshipRequest(body) {
        return await this.service.sendFriendshipRequest(body);
    }
    async checkFriendshipRequest(body) {
        return await this.service.checkFriendshipRequest(body);
    }
    async acceptOneFriendshipRequest(body) {
        return await this.service.acceptOneFrienshipRequest(body);
    }
    async acceptAllFriendshipRequest(body) {
        return await this.service.acceptAllFriendshipRequest(body);
    }
    async displayMyFriendshipRequest(body) {
        return await this.service.displayMyFriendshipRequest(body);
    }
    async deleteOneFriendship(body) {
        return await this.service.deleteOneFriendship(body);
    }
    async getAllMyFriends(body) {
        return await this.service.getAllMyFriendships(body);
    }
    async blockUser(body) {
        return await this.service.blockUser(body);
    }
    async unBlockUser(body) {
        return await this.service.unBlockUser(body);
    }
    async getAllMyBlockedUser(body) {
        return await this.service.getAllMyBlockedUser(body);
    }
    async muteUser(body) {
        return await this.service.muteUser(body);
    }
    async unmuteuser(body) {
        return await this.service.unmuteUser(body);
    }
    async getAllMyMutedUser(body) {
        return await this.service.getAllMyMutedUser(body);
    }
};
__decorate([
    (0, common_1.Inject)(users_service_1.UsersService),
    __metadata("design:type", users_service_1.UsersService)
], UsersController.prototype, "service", void 0);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUsers", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUserById", null);
__decorate([
    (0, common_1.Get)("/search/:username"),
    __param(0, (0, common_1.Param)('username')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "searchUser", null);
__decorate([
    (0, common_1.Post)("/register/:id"),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "setRegister", null);
__decorate([
    (0, common_1.Post)("/register/:id"),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "setStatus", null);
__decorate([
    (0, common_1.Post)('/:id/nickname'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateNickname", null);
__decorate([
    (0, common_1.Post)("/:id/upload"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file", {
        storage: (0, multer_1.diskStorage)({
            destination: "./upload", filename: (req, file, callback) => {
                let fileName = (Math.random() + 1).toString(36).substring(7);
                callback(null, fileName + (0, path_1.extname)(file.originalname));
            }
        })
    })),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "uploadFile", null);
__decorate([
    (0, common_1.Get)("upload/:filename"),
    __param(0, (0, common_1.Param)("filename")),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getFile", null);
__decorate([
    (0, common_1.Post)('/sendFriendshipRequest'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "sendFriendshipRequest", null);
__decorate([
    (0, common_1.Post)('/checkFriendshipRequest'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "checkFriendshipRequest", null);
__decorate([
    (0, common_1.Post)('/acceptOneFriendshipRequest'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "acceptOneFriendshipRequest", null);
__decorate([
    (0, common_1.Post)('/acceptAllFriendshipRequest'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "acceptAllFriendshipRequest", null);
__decorate([
    (0, common_1.Post)('/displayMyFriendshipRequest'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "displayMyFriendshipRequest", null);
__decorate([
    (0, common_1.Put)('deleteOneFriendship'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "deleteOneFriendship", null);
__decorate([
    (0, common_1.Post)('/getAllMyFriendships'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getAllMyFriends", null);
__decorate([
    (0, common_1.Post)('/blockUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "blockUser", null);
__decorate([
    (0, common_1.Post)('/unBlockUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "unBlockUser", null);
__decorate([
    (0, common_1.Post)('/getAllMyBlockedUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getAllMyBlockedUser", null);
__decorate([
    (0, common_1.Post)('/muteUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "muteUser", null);
__decorate([
    (0, common_1.Post)('/unmuteUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "unmuteuser", null);
__decorate([
    (0, common_1.Post)('/getAllMyMutedUser'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getAllMyMutedUser", null);
UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
exports.UsersController = UsersController;
//# sourceMappingURL=users.controller.js.map