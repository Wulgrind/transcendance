"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const colyseus_1 = require("colyseus");
const MyRoom_1 = require("./rooms/MyRoom");
(async () => {
    const api = await core_1.NestFactory.create(app_module_1.AppModule, {
        cors: true
    });
    api.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    const gameServer = new colyseus_1.Server();
    gameServer.define('my_room', MyRoom_1.MyRoom)
        .filterBy(['mode', 'userId'])
        .enableRealtimeListing()
        .on("create", (room) => console.log("room created:", room.roomId))
        .on("dispose", (room) => console.log("room disposed:", room.roomId))
        .on("join", (room, client) => console.log(client.id, "joined", room.roomId))
        .on("leave", (room, client) => console.log(client.id, "left", room.roomId));
    gameServer.attach({ server: api.getHttpServer() });
    api.listen(4000);
})();
//# sourceMappingURL=main.js.map