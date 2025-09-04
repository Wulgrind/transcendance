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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const relations_entity_1 = require("./entities/relations.entity");
let UsersService = class UsersService {
    constructor(userRepository, relationsRepository) {
        this.userRepository = userRepository;
        this.relationsRepository = relationsRepository;
    }
    getAllUsers() {
        return this.userRepository.find();
    }
    async getUserById(id) {
        const user = await this.userRepository.findOne({ where: { id: id } });
        return user;
    }
    async getUserByUsername(username) {
        const user = await this.userRepository.findOne({ where: { username: username } });
        return user;
    }
    async addUser(user) {
        const addedUser = this.userRepository.create(user);
        await this.userRepository.save(addedUser);
        return addedUser;
    }
    async setRegister(id) {
        return await this.userRepository.query(`UPDATE "user" SET "registred" = $1, updated_at = NOW() WHERE id = $2;`, ["true", id]);
    }
    async updateNickname(id, nickname) {
        if (!nickname)
            return { error: "Veuillez saisir un pseudo" };
        return await this.userRepository.query(`UPDATE "user" SET "nickname" = $1, updated_at = NOW() WHERE id = $2;`, [nickname, id]);
    }
    async updateAvatar(id, image) {
        await this.userRepository.query(`UPDATE "user" SET "avatar_url" = $1, updated_at = NOW() WHERE id = $2;`, [image, id]);
        return await this.userRepository.findOne({ where: { id: id } });
    }
    async getAvatar(id) {
        let rep = await this.userRepository.query(`SELECT "avatar_url" FROM "user" WHERE id = $1;`, [id]);
        return rep;
    }
    async updateToken(Token, userId) {
        return this.userRepository.update(userId, { JWT_token: Token });
    }
    async setTwoFactorAuthenticationSecret(secret, userId) {
        return this.userRepository.update(userId, {
            twoFactorAuthenticationSecret: secret
        });
    }
    async turnOnTwoFactorAuthentication(userId) {
        return this.userRepository.update(userId, {
            isTwoFactorAuthenticationEnabled: false
        });
    }
    async sendFriendshipRequest(body) {
        const sender = await this.userRepository.findOne({ where: { username: body.senderName } });
        const receiver = await this.userRepository.findOne({ where: { username: body.receiverName } });
        const relation = await this.relationsRepository.findOne({ where: { fromUsername: body.senderName, toUsername: body.receiverName } });
        if (relation) {
            if (relation.friendshipRequest == true)
                return true;
            relation.friendshipRequest = true;
            await this.relationsRepository.save(relation);
            return sender.username;
        }
        else {
            const relation = await this.relationsRepository.create();
            relation.owner = receiver;
            relation.fromUsername = sender.username;
            relation.toUsername = receiver.username;
            relation.friendshipRequest = true;
            await this.relationsRepository.save(relation);
            return sender.username;
        }
    }
    async checkFriendshipRequest(body) {
        const requests = await this.relationsRepository.find({ where: [{ toUsername: body.username, friendshipRequest: true }] });
        return requests;
    }
    async acceptOneFrienshipRequest(body) {
        const request = await this.relationsRepository.findOne({ where: [{ toUsername: body.username, fromUsername: body.from, friendshipRequest: true }] });
        if (!request)
            return false;
        request.acceptFriendship = true;
        await this.relationsRepository.save(request);
        return request;
    }
    async acceptAllFriendshipRequest(body) {
        const request = await this.relationsRepository.find({ where: [{ toUsername: body.username, friendshipRequest: true }] });
        for (let i = 0; i < request.length; i++) {
            request[i].acceptFriendship = true;
            await this.relationsRepository.save(request[i]);
        }
        return request;
    }
    async displayMyFriendshipRequest(body) {
        const requests = await this.relationsRepository.find({ where: [{ fromUsername: body.username, friendshipRequest: true, acceptFriendship: false }] });
        return requests;
    }
    async deleteOneFriendship(body) {
        const friend = await this.relationsRepository.find({ where: [{ toUsername: body.myUsername, fromUsername: body.otherUsername, acceptFriendship: true }, { toUsername: body.otherUsername, fromUsername: body.myUsername, acceptFriendship: true }] });
        for (let i = 0; i < friend.length; i++) {
            await this.relationsRepository.delete(friend[i]);
        }
    }
    async getAllMyFriendships(body) {
        const friends = await this.relationsRepository.find({ where: [{ toUsername: body.username, acceptFriendship: true }, { fromUsername: body.username, acceptFriendship: true }] });
        return friends;
    }
    async blockUser(body) {
        const relation = await this.relationsRepository.find({ where: [{ fromUsername: body.username, toUsername: body.targetUsername }, { fromUsername: body.targetUsername, toUsername: body.username }] });
        if (!relation[0]) {
            const relation = await this.relationsRepository.create();
            const blocked = await this.userRepository.findOne({ where: { username: body.blockedUsername } });
            relation.owner = blocked;
            relation.fromUsername = body.username;
            relation.toUsername = body.targetUsername;
            relation.blocked = true;
            await this.relationsRepository.save(relation);
        }
        else {
            for (let i = 0; i < relation.length; i++) {
                relation[i].blocked = true;
                await this.relationsRepository.save(relation[i]);
            }
        }
        return relation;
    }
    async unBlockUser(body) {
        const relation = await this.relationsRepository.find({ where: [{ fromUsername: body.username, toUsername: body.targetUsername }, { fromUsername: body.targetUsername, toUsername: body.username }] });
        if (relation[0]) {
            for (let i = 0; i < relation.length; i++) {
                relation[i].blocked = false;
                await this.relationsRepository.save(relation[i]);
            }
            return relation;
        }
        return null;
    }
    async getAllMyBlockedUser(body) {
        const myBlockedUser = await this.relationsRepository.find({ where: { fromUsername: body.username, blocked: true } });
        return myBlockedUser;
    }
    async muteUser(body) {
        const relation = await this.relationsRepository.find({ where: [{ fromUsername: body.username, toUsername: body.targetUsername }, { fromUsername: body.targetUsername, toUsername: body.username }] });
        if (!relation[0]) {
            const relation = await this.relationsRepository.create();
            const muted = await this.userRepository.findOne({ where: { username: body.targetUsername } });
            relation.owner = muted;
            relation.fromUsername = body.username;
            relation.toUsername = body.targetUsername;
            relation.muted = true;
            await this.relationsRepository.save(relation);
        }
        else {
            for (let i = 0; i < relation.length; i++) {
                relation[i].muted = true;
                await this.relationsRepository.save(relation[i]);
            }
        }
        return relation;
    }
    async unmuteUser(body) {
        const relation = await this.relationsRepository.find({ where: [{ fromUsername: body.username, toUsername: body.targetUsername }, { fromUsername: body.targetUsername, toUsername: body.username }] });
        if (relation[0]) {
            for (let i = 0; i < relation.length; i++) {
                relation[i].muted = false;
                await this.relationsRepository.save(relation[i]);
            }
            return relation;
        }
        return null;
    }
    async getAllMyMutedUser(body) {
        const myMutedUser = await this.relationsRepository.find({ where: { fromUsername: body.username, muted: true } });
        return myMutedUser;
    }
};
UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.default)),
    __param(1, (0, typeorm_1.InjectRepository)(relations_entity_1.Relations)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
exports.UsersService = UsersService;
//# sourceMappingURL=users.service.js.map