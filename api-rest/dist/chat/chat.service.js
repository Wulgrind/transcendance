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
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../users/entities/user.entity");
const typeorm_2 = require("typeorm");
const messages_entity_1 = require("./entities/messages.entity");
const member_entity_1 = require("./entities/member.entity");
const bcrypt = require("bcrypt");
const rooms_entity_1 = require("./entities/rooms.entity");
const relations_entity_1 = require("../users/entities/relations.entity");
let ChatService = class ChatService {
    constructor(userRepository, messagesRepository, roomsRepository, memberRepository, relationsRepository) {
        this.userRepository = userRepository;
        this.messagesRepository = messagesRepository;
        this.roomsRepository = roomsRepository;
        this.memberRepository = memberRepository;
        this.relationsRepository = relationsRepository;
    }
    getAllRooms() {
        return this.roomsRepository.find();
    }
    async getRoomByTag(roomtag) {
        const room = await this.roomsRepository.findOne({ where: { tag: roomtag } });
        return room;
    }
    async createRoom(body) {
        const check = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (check)
            return false;
        const user = await this.userRepository.findOne({ where: { username: body.username } });
        if (!user)
            return false;
        const room = await this.roomsRepository.create();
        const creator = await this.memberRepository.create();
        creator.username = user.username;
        creator.userId = user.id;
        creator.admin = true;
        creator.owner = true;
        creator.roomTag = body.tag;
        creator.room = room;
        if (body.public == true) {
            room.public = true;
        }
        else if (body.private == true) {
            room.private = true;
        }
        room.tag = body.tag;
        room.owner = user.username;
        if (body.password != null) {
            const salt = await bcrypt.genSalt();
            room.password = await bcrypt.hash(body.password, salt);
            creator.password = room.password;
        }
        await this.roomsRepository.save(room);
        await this.memberRepository.save(creator);
        return { room, creator };
    }
    async createGlobalRoom() {
        const room = await this.roomsRepository.findOne({ where: { tag: "global" } });
        if (room)
            return false;
        else {
            const room = await this.roomsRepository.create();
            room.global = true;
            room.tag = "global";
            await this.roomsRepository.save(room);
        }
        const users = await this.userRepository.find();
        for (let i = 0; i < users.length; i++) {
            const oneMember = await this.memberRepository.create();
            oneMember.userId = users[i].id;
            oneMember.username = users[i].username;
            oneMember.roomTag = 'global';
            oneMember.room = room;
            await this.memberRepository.save(oneMember);
        }
        return users;
    }
    async createMyFriendsRoom(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: "friends" } });
        if (room)
            return false;
        else {
            const room = await this.roomsRepository.create();
        }
        room.friendly = true;
        room.tag = "friends";
        await this.roomsRepository.save(room);
        const friends = await this.relationsRepository.find({ where: [{ toUsername: body.username, acceptFriendship: true }, { fromUsername: body.username, acceptFriendship: true }] });
        for (let i = 0; i < friends.length; i++) {
            const oneMember = await this.memberRepository.create();
            if (body.username == friends[i].fromUsername) {
                const myFriend = await this.userRepository.findOne({ where: { username: friends[i].toUsername } });
                oneMember.userId = myFriend.id;
                oneMember.username = myFriend.username;
                oneMember.roomTag = 'friends';
                await this.memberRepository.save(oneMember);
            }
            else if (body.username == friends[i].toUsername) {
                const myFriend = await this.userRepository.findOne({ where: { username: friends[i].fromUsername } });
                oneMember.userId = myFriend.id;
                oneMember.username = myFriend.username;
                oneMember.roomTag = 'friends';
                await this.memberRepository.save(oneMember);
            }
        }
        return friends;
    }
    async checkIfMember(body) {
        const alreadyMember = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (alreadyMember)
            return true;
        else {
            return false;
        }
    }
    async joinRoom(body) {
        const alreadyMember = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (alreadyMember) {
            if (alreadyMember.blocked == true) {
                return false;
            }
            else if (alreadyMember.in == true) {
                return this.getRoomByTag(body.tag);
            }
            else {
                const rooms = await this.memberRepository.find({ where: { username: body.username, in: true } });
                for (let i = 0; i < rooms.length; i++) {
                    rooms[i].in = false;
                    await this.memberRepository.save(rooms[i]);
                }
                alreadyMember.in = true;
                await this.memberRepository.save(alreadyMember);
                return this.getRoomByTag(body.tag);
            }
        }
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room == null)
            return 'no room';
        if (room.password) {
            if (!body.password) {
                return { error: "L'acces à cette room nécessite un mot de passe" };
            }
            const match = bcrypt.compareSync(body.password, room.password);
            if (!match)
                return { error: "Mot de passe invalide" };
        }
        const newMember = await this.memberRepository.create();
        const user = await this.userRepository.findOne({ where: { username: body.username } });
        if (user == null)
            return 'no user';
        const rooms = await this.memberRepository.find({ where: { username: body.username, in: true } });
        for (let i = 0; i < rooms.length; i++) {
            rooms[i].in = false;
            await this.memberRepository.save(rooms[i]);
        }
        newMember.roomTag = body.tag;
        newMember.userId = user.id;
        newMember.username = body.username;
        newMember.nickname = body.nickname;
        newMember.password = room.password;
        newMember.in = true;
        await this.memberRepository.save(newMember);
        return newMember;
    }
    async editRoom(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room)
            return false;
        if (body.status == "private") {
            room.private = true;
            room.public = false;
        }
        else if (body.status == "public") {
            room.public = true;
            room.private = false;
            if (room.password) {
                const salt = await bcrypt.genSalt();
                room.password = await bcrypt.hash(body.password, salt);
                await this.roomsRepository.save(room);
                const members = await this.memberRepository.find({ where: { roomTag: body.tag } });
                for (let i = 0; i < members.length; i++) {
                    members[i].password = room.password;
                    await this.memberRepository.save(members[i]);
                }
            }
        }
    }
    async getActiveRoom(id) {
        const check = await this.memberRepository.findOne({ where: { userId: id, in: true } });
        if (!check) {
            return false;
        }
        const room = this.getRoomByTag(check.roomTag);
        return (room);
    }
    async adminizer(body) {
        const owner = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag, owner: true }] });
        if (!owner)
            return false;
        const target = await this.memberRepository.findOne({ where: [{ username: body.targetName, roomTag: body.tag }] });
        if (!target)
            return false;
        target.admin = true;
        await this.memberRepository.save(target);
        return true;
    }
    async setPassword(body) {
        const owner = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag, owner: true }] });
        if (!owner)
            return false;
        const room = await this.roomsRepository.findOne({ where: { owner: body.username, tag: body.tag } });
        if (body.action == "change") {
            const salt = await bcrypt.genSalt();
            room.password = await bcrypt.hash(body.password, salt);
            await this.roomsRepository.save(room);
            const members = await this.memberRepository.find({ where: { roomTag: body.tag } });
            for (let i = 0; i < members.length; i++) {
                members[i].password = room.password;
                await this.memberRepository.save(members[i]);
            }
            return room;
        }
        if (body.action == "cancel") {
            room.password = null;
            await this.roomsRepository.save(room);
            const members = await this.memberRepository.find({ where: { roomTag: body.tag } });
            for (let i = 0; i < members.length; i++) {
                members[i].password = null;
                await this.memberRepository.save(members[i]);
            }
            return room;
        }
        return 'action required';
    }
    async leaveRoom(body) {
        const alreadyMember = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (alreadyMember) {
            alreadyMember.in = false;
            alreadyMember.out = true;
            await this.memberRepository.save(alreadyMember);
            return true;
        }
        else {
            return false;
        }
    }
    async roomInvitation(body) {
        const sender = await this.memberRepository.findOne({ where: { username: body.senderName, roomTag: body.tag } });
        if (!sender)
            return false;
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room.private && sender.admin == false)
            return false;
        const receiver = await this.userRepository.findOne({ where: { username: body.receiverName } });
        if (!receiver)
            return false;
        const relation = await this.relationsRepository.findOne({ where: { fromUsername: body.senderName, toUsername: body.receiverName } });
        if (relation) {
            if (relation.roomRequest == false) {
                relation.roomRequest = true;
                relation.roomTag = body.tag;
                await this.relationsRepository.save(relation);
                return relation;
            }
        }
        else {
            const newRelation = await this.relationsRepository.create();
            newRelation.fromUsername = body.senderName;
            newRelation.toUsername = body.receiverName;
            newRelation.roomRequest = true;
            newRelation.roomTag = body.tag;
            newRelation.owner = receiver;
            await this.relationsRepository.save(newRelation);
            return newRelation;
        }
    }
    async checkRoomInvitation(body) {
        const invitations = await this.relationsRepository.find({ where: [{ toUsername: body.username, roomRequest: true }] });
        return invitations;
    }
    async acceptOneRoomInvitation(body) {
        const request = await this.relationsRepository.findOne({ where: [{ toUsername: body.username, fromUsername: body.fromUsername, roomRequest: true, roomTag: body.tag }] });
        if (!request)
            return false;
        if (request.acceptRoom == true)
            return true;
        const requester = await this.memberRepository.findOne({ where: [{ username: body.fromUsername, roomTag: body.tag }] });
        if (!requester)
            return false;
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (!room)
            return false;
        request.acceptRoom = true;
        await this.relationsRepository.save(request);
        const newMember = await this.memberRepository.create();
        const invited = await this.userRepository.findOne({ where: { username: body.username } });
        newMember.username = body.username;
        newMember.userId = invited.id;
        newMember.roomTag = body.tag;
        newMember.password = requester.password;
        newMember.room = room;
        await this.memberRepository.save(newMember);
        return request;
    }
    async blockMember(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room == null || body.tag == 'global')
            return false;
        const oneAdmin = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (oneAdmin == null)
            return false;
        const user = await this.userRepository.findOne({ where: { username: body.toBlockUsername } });
        const existingMember = await this.memberRepository.findOne({ where: { username: body.toBlockUsername, roomTag: body.tag } });
        if (existingMember == null) {
            const member = await this.memberRepository.create();
            member.roomTag = body.tag;
            member.username = body.toBlockUsername;
            member.userId = user.id;
            member.blocked = true;
            const millis = Date.now() + (body.minutes * 60 * 1000);
            existingMember.chronos = Math.floor(millis / 1000);
            await this.memberRepository.save(member);
            return member;
        }
        existingMember.blocked = true;
        if (existingMember.muted == true)
            existingMember.muted = false;
        const millis = Date.now() + (body.minutes * 60 * 1000);
        existingMember.chronos = Math.floor(millis / 1000);
        await this.memberRepository.save(existingMember);
        return existingMember;
    }
    async unblockMember(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room == null || body.tag == 'global')
            return false;
        const oneAdmin = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (oneAdmin == null)
            return false;
        const existingMember = await this.memberRepository.findOne({ where: { username: body.toUnblockUsername, roomTag: body.tag } });
        if (existingMember) {
            existingMember.blocked = false;
            await this.memberRepository.save(existingMember);
            return existingMember;
        }
        else {
            return false;
        }
    }
    async muteMember(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room == null || body.tag == 'global')
            return false;
        const existingMember = await this.memberRepository.findOne({ where: { username: body.toMuteUsername, roomTag: body.tag } });
        if (existingMember == null)
            return false;
        if (existingMember.blocked == true)
            return 'Already blocked';
        const oneAdmin = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (oneAdmin == null)
            return false;
        existingMember.muted = true;
        const millis = Date.now() + (body.minutes * 60 * 1000);
        existingMember.chronos = Math.floor(millis / 1000);
        await this.memberRepository.save(existingMember);
        return existingMember;
    }
    async checkMute(body) {
        const existingMember = await this.memberRepository.findOne({ where: { username: body.username, roomTag: body.tag } });
        if (existingMember == null)
            return false;
        const millis = Date.now();
        const checkTime = Math.floor(millis / 1000);
        if (checkTime < existingMember.chronos)
            return true;
        else {
            existingMember.muted = false;
            existingMember.chronos = 0;
            await this.memberRepository.save(existingMember);
            return false;
        }
    }
    async unmuteMember(body) {
        const room = await this.roomsRepository.findOne({ where: { tag: body.tag } });
        if (room == null || body.tag == 'global')
            return false;
        const oneAdmin = await this.memberRepository.findOne({ where: [{ username: body.username, roomTag: body.tag }] });
        if (oneAdmin == null)
            return false;
        const existingMember = await this.memberRepository.findOne({ where: { username: body.toUnmuteUsername, roomTag: body.tag } });
        if (existingMember) {
            existingMember.muted = false;
            existingMember.chronos = 0;
            await this.memberRepository.save(existingMember);
            return existingMember;
        }
        else {
            return false;
        }
    }
    async saveMessage(body) {
        const member = await this.memberRepository.findOne({ where: { username: body.username, roomTag: body.tag } });
        if (!member)
            return false;
        const user = await this.userRepository.findOne({ where: { username: body.username } });
        const message = await this.messagesRepository.create();
        message.fromUsername = body.username;
        message.text = body.text;
        message.roomTag = body.tag;
        message.owner = user;
        await this.messagesRepository.save(message);
        return message;
    }
    async getRoomMessages(body) {
        const roomMessages = await this.messagesRepository.find({ where: { roomTag: body.tag } });
        if (!roomMessages[0])
            return false;
        return roomMessages;
    }
    findAll() {
        return `This action returns all chat`;
    }
    findOne(id) {
        return `This action returns a #${id} chat`;
    }
    remove(id) {
        return `This action removes a #${id} chat`;
    }
};
ChatService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.default)),
    __param(1, (0, typeorm_1.InjectRepository)(messages_entity_1.Messages)),
    __param(2, (0, typeorm_1.InjectRepository)(rooms_entity_1.Rooms)),
    __param(3, (0, typeorm_1.InjectRepository)(member_entity_1.Member)),
    __param(4, (0, typeorm_1.InjectRepository)(relations_entity_1.Relations)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ChatService);
exports.ChatService = ChatService;
//# sourceMappingURL=chat.service.js.map