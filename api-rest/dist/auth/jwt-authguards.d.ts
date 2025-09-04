declare const JwtAuthGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class JwtAuthGuard extends JwtAuthGuard_base {
}
declare const JwtTwoFactorGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export default class JwtTwoFactorGuard extends JwtTwoFactorGuard_base {
}
export {};
