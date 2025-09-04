declare const getUserAccessToken: (uid: string, secret: string, code: string, redirect_uri: string) => Promise<any>;
declare const getUserInformations: (access_token: string) => Promise<any>;
export { getUserAccessToken, getUserInformations, };
