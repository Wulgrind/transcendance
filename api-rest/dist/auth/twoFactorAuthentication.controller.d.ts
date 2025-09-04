import { TwoFactorAuthenticationService } from './twoFactorAuthentication.service';
import RequestWithUser from './requestWithUser.interface';
import { UsersService } from '../users/users.service';
import { Response } from 'express';
import { AuthService } from './auth.service';
export declare class TwoFactorAuthenticationController {
    private readonly twoFactorAuthenticationService;
    private readonly usersService;
    private readonly authenticationService;
    constructor(twoFactorAuthenticationService: TwoFactorAuthenticationService, usersService: UsersService, authenticationService: AuthService);
    turnOnTwoFactorAuthentication(request: RequestWithUser, response: Response): Promise<void>;
    register(response: Response, request: Request): Promise<any>;
    authenticate(request: RequestWithUser, response: Response): Promise<string>;
}
