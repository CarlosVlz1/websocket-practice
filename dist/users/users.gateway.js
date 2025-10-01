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
exports.UsersGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const create_user_dto_1 = require("../common/dto/create-user.dto");
const websocket_response_dto_1 = require("../common/dto/websocket-response.dto");
let UsersGateway = class UsersGateway {
    constructor(usersService) {
        this.usersService = usersService;
        this.logger = new common_1.Logger('UsersGateway');
    }
    afterInit(server) {
        this.logger.log('WebSocket Gateway initialized');
    }
    handleConnection(client, ...args) {
        this.logger.log(`Client connected: ${client.id}`);
        const userCount = this.usersService.count();
        client.emit('connection', websocket_response_dto_1.WebSocketResponse.success('Connected to Users WebSocket', { clientId: client.id, totalUsers: userCount }));
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    async handleCreateUser(createUserDto, client) {
        try {
            const user = this.usersService.create(createUserDto);
            this.server.emit('userCreated', websocket_response_dto_1.WebSocketResponse.success('User created successfully', user));
            client.emit('createUserResponse', websocket_response_dto_1.WebSocketResponse.success('User created successfully', user));
            this.logger.log(`User created: ${user.id} by client: ${client.id}`);
        }
        catch (error) {
            client.emit('createUserResponse', websocket_response_dto_1.WebSocketResponse.error('Failed to create user', error.message));
            this.logger.error(`Failed to create user: ${error.message}`);
        }
    }
    async handleGetUsers(client) {
        try {
            const users = this.usersService.findAll();
            client.emit('getUsersResponse', websocket_response_dto_1.WebSocketResponse.success('Users retrieved successfully', users));
            this.logger.log(`Users list requested by client: ${client.id}`);
        }
        catch (error) {
            client.emit('getUsersResponse', websocket_response_dto_1.WebSocketResponse.error('Failed to retrieve users', error.message));
            this.logger.error(`Failed to get users: ${error.message}`);
        }
    }
    async handleGetUser(data, client) {
        try {
            const user = this.usersService.findOne(data.id);
            client.emit('getUserResponse', websocket_response_dto_1.WebSocketResponse.success('User retrieved successfully', user));
            this.logger.log(`User ${data.id} requested by client: ${client.id}`);
        }
        catch (error) {
            client.emit('getUserResponse', websocket_response_dto_1.WebSocketResponse.error('Failed to retrieve user', error.message));
            this.logger.error(`Failed to get user ${data.id}: ${error.message}`);
        }
    }
    async handleUpdateUser(data, client) {
        try {
            const updatedUser = this.usersService.update(data.id, data.updateUserDto);
            this.server.emit('userUpdated', websocket_response_dto_1.WebSocketResponse.success('User updated successfully', updatedUser));
            client.emit('updateUserResponse', websocket_response_dto_1.WebSocketResponse.success('User updated successfully', updatedUser));
            this.logger.log(`User ${data.id} updated by client: ${client.id}`);
        }
        catch (error) {
            client.emit('updateUserResponse', websocket_response_dto_1.WebSocketResponse.error('Failed to update user', error.message));
            this.logger.error(`Failed to update user ${data.id}: ${error.message}`);
        }
    }
    async handleDeleteUser(data, client) {
        try {
            const deletedUser = this.usersService.remove(data.id);
            this.server.emit('userDeleted', websocket_response_dto_1.WebSocketResponse.success('User deleted successfully', deletedUser));
            client.emit('deleteUserResponse', websocket_response_dto_1.WebSocketResponse.success('User deleted successfully', deletedUser));
            this.logger.log(`User ${data.id} deleted by client: ${client.id}`);
        }
        catch (error) {
            client.emit('deleteUserResponse', websocket_response_dto_1.WebSocketResponse.error('Failed to delete user', error.message));
            this.logger.error(`Failed to delete user ${data.id}: ${error.message}`);
        }
    }
};
exports.UsersGateway = UsersGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], UsersGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('createUser'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto,
        socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], UsersGateway.prototype, "handleCreateUser", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('getUsers'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], UsersGateway.prototype, "handleGetUsers", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('getUser'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], UsersGateway.prototype, "handleGetUser", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('updateUser'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], UsersGateway.prototype, "handleUpdateUser", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('deleteUser'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], UsersGateway.prototype, "handleDeleteUser", null);
exports.UsersGateway = UsersGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
    }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe()),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersGateway);
//# sourceMappingURL=users.gateway.js.map