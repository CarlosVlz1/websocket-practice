import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UsersService } from './users.service';
import { CreateUserDto } from '../common/dto/create-user.dto';
import { UpdateUserDto } from '../common/dto/update-user.dto';
export declare class UsersGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    private readonly usersService;
    server: Server;
    private logger;
    constructor(usersService: UsersService);
    afterInit(server: Server): void;
    handleConnection(client: Socket, ...args: any[]): void;
    handleDisconnect(client: Socket): void;
    handleCreateUser(createUserDto: CreateUserDto, client: Socket): Promise<void>;
    handleGetUsers(client: Socket): Promise<void>;
    handleGetUser(data: {
        id: string;
    }, client: Socket): Promise<void>;
    handleUpdateUser(data: {
        id: string;
        updateUserDto: UpdateUserDto;
    }, client: Socket): Promise<void>;
    handleDeleteUser(data: {
        id: string;
    }, client: Socket): Promise<void>;
}
