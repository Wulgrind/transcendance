export declare class AuthController {
    private readonly service;
    authorize(body: any): string;
    login(code: string, body: any): Promise<string>;
    getProfile(req: any): any;
}
