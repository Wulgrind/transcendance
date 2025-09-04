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
exports.AuthController = void 0;
const auth_service_1 = require("./auth.service");
const common_1 = require("@nestjs/common");
const user_entity_1 = require("../users/entities/user.entity");
const jwt_authguards_1 = require("./jwt-authguards");
let AuthController = class AuthController {
    authorize(body) {
        let url = new URL("https://api.intra.42.fr/oauth/authorize");
        url.searchParams.append("client_id", '7b4d5bf2e660cabc43c2fc7f0ab4dc0715929525952231c59c8a39be728cc670');
        url.searchParams.append("redirect_uri", body.redirect_uri);
        url.searchParams.append("response_type", "code");
        return JSON.stringify({ url: url.toString() });
    }
    async login(code, body) {
        let api = await this.service.getUserAccessToken('7b4d5bf2e660cabc43c2fc7f0ab4dc0715929525952231c59c8a39be728cc670', '8f0429ab7bec196067bb438e31cd08b9e07a79953cd6a932fc0f4595dced75d7', code, body.redirect_uri);
        let infos = await this.service.getUserInformations(api.access_token);
        let user = new user_entity_1.default;
        user.username = infos.login;
        user.avatar_url = infos.image_url;
        user.email = infos.email;
        user.isTwoFactorAuthenticationEnabled = false;
        let finaluser = await this.service.addUser(user);
        let token = await this.service.createToken(finaluser);
        return JSON.stringify({
            id: finaluser.id,
            username: finaluser.username,
            nickname: finaluser.nickname,
            registred: finaluser.registred,
            avatar_url: finaluser.avatar_url,
            status: finaluser.status,
            JWT_token: token,
            isTwoFactorAuthenticationEnabled: finaluser.isTwoFactorAuthenticationEnabled
        });
    }
    getProfile(req) {
        return req.user;
    }
};
__decorate([
    (0, common_1.Inject)(auth_service_1.AuthService),
    __metadata("design:type", auth_service_1.AuthService)
], AuthController.prototype, "service", void 0);
__decorate([
    (0, common_1.Post)("/authorize"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", String)
], AuthController.prototype, "authorize", null);
__decorate([
    (0, common_1.Post)("/token/:code"),
    __param(0, (0, common_1.Param)("code")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.UseGuards)(jwt_authguards_1.JwtAuthGuard),
    (0, common_1.Get)('profile'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getProfile", null);
AuthController = __decorate([
    (0, common_1.Controller)('auth')
], AuthController);
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map