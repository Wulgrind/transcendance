"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserInformations = exports.getUserAccessToken = void 0;
const node_fetch_1 = require("node-fetch");
const getUserAccessToken = async (uid, secret, code, redirect_uri) => {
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
exports.getUserAccessToken = getUserAccessToken;
const getUserInformations = async (access_token) => {
    let request = await (0, node_fetch_1.default)("https://api.intra.42.fr/v2/me", {
        method: "GET",
        headers: {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json'
        }
    });
    return await request.json();
};
exports.getUserInformations = getUserInformations;
//# sourceMappingURL=utils.js.map