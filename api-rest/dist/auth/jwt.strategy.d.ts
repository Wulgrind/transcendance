import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
declare const JwtStrategy_base: new (...args: any[]) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    constructor();
    validate(payload: any): Promise<{
        userId: any;
        username: any;
    }>;
}
declare const JwtTwoFactorStrategy_base: new (...args: any[]) => any;
export declare class JwtTwoFactorStrategy extends JwtTwoFactorStrategy_base {
    private readonly configService;
    private readonly userService;
    constructor(configService: ConfigService, userService: UsersService);
    validate(payload: any): Promise<import("../users/entities/user.entity").default>;
}
export {};
