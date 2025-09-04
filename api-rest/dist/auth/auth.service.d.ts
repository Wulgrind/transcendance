import User from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private jwtService;
    constructor(jwtService: JwtService);
    readonly users: UsersService;
    getUserAccessToken: (uid: string, secret: string, code: string, redirect_uri: string) => Promise<any>;
    getUserInformations: (access_token: string) => Promise<any>;
    getUserByUsername(username: string): Promise<User>;
    addUser(user: User): Promise<User>;
    createToken(user: User): Promise<{
        access_token: string;
    }>;
    getCookieWithJwtAccessToken(userId: number, isSecondFactorAuthenticated?: boolean): Promise<{
        access_token: string;
    }>;
    getUniqueID(): string;
    getSecret(): string;
}
