import { Relations } from './relations.entity';
import { Messages } from '../../chat/entities/messages.entity';
export default class User {
    id: number;
    username: string;
    nickname: string;
    twoFactorAuthenticationSecret?: string;
    isTwoFactorAuthenticationEnabled: boolean;
    email: string;
    registred: string;
    avatar_url: string;
    status: string;
    "42_token": string;
    JWT_token: string;
    created_at: Date;
    updated_at: Date;
    relations: Relations[];
    messages: Messages[];
    ello: number;
    GamesPlayedId: number[];
}
