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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const node_fetch_1 = require("node-fetch");
const users_service_1 = require("../users/users.service");
const jwt_1 = require("@nestjs/jwt");
const dotenv = require("dotenv");
dotenv.config();
let AuthService = class AuthService {
    constructor(jwtService) {
        this.jwtService = jwtService;
        this.getUserAccessToken = async (uid, secret, code, redirect_uri) => {
            let request = await (0, node_fetch_1.default)("https://api.intra.42.fr/oauth/token", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    grant_type: "authorization_code",
                    client_id: uid,
                    client_secret: secret,
                    code: code,
                    redirect_uri
                })
            });
            return await request.json();
        };
        this.getUserInformations = async (access_token) => {
            let request = await (0, node_fetch_1.default)("https://api.intra.42.fr/v2/me", {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${access_token}`,
                    'Content-Type': 'application/json'
                }
            });
            return await request.json();
        };
    }
    async getUserByUsername(username) {
        const user = await this.users.userRepository.findOneOrFail({ where: { username: username } });
        return user;
    }
    async addUser(user) {
        try {
            return await this.getUserByUsername(user.username);
        }
        catch (e) {
            return await this.users.addUser(user);
        }
    }
    async createToken(user) {
        const payload = { isSecondFactorAuthenticated: false,
            sub: user.id,
        };
        let token = this.jwtService.sign(payload);
        await this.users.updateToken(token, user.id);
        return {
            access_token: token,
        };
    }
    async getCookieWithJwtAccessToken(userId, isSecondFactorAuthenticated = false) {
        const payload = { userId, isSecondFactorAuthenticated };
        const token = this.jwtService.sign(payload, {
            secret: process.env.JWT_ACCESS_TOKEN_SECRET,
            expiresIn: process.env.JWT_EXPIRATION_TIME,
        });
        await this.users.updateToken(token, userId);
        return {
            access_token: token,
        };
    }
    getUniqueID() { return process.env.API_UID; }
    getSecret() { return process.env.API_SECRET; }
};
__decorate([
    (0, common_1.Inject)(users_service_1.UsersService),
    __metadata("design:type", users_service_1.UsersService)
], AuthService.prototype, "users", void 0);
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map