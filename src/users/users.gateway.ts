import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UsePipes, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from '../common/dto/create-user.dto';
import { UpdateUserDto } from '../common/dto/update-user.dto';
import { WebSocketResponse } from '../common/dto/websocket-response.dto';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
@UsePipes(new ValidationPipe())
export class UsersGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('UsersGateway');

  constructor(private readonly usersService: UsersService) {}

  afterInit(server: Server) {
    this.logger.log('WebSocket Gateway initialized');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log(`Client connected: ${client.id}`);
    
    // Send welcome message with current user count
    const userCount = this.usersService.count();
    client.emit('connection', WebSocketResponse.success(
      'Connected to Users WebSocket',
      { clientId: client.id, totalUsers: userCount }
    ));
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('createUser')
  async handleCreateUser(
    @MessageBody() createUserDto: CreateUserDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const user = this.usersService.create(createUserDto);
      
      // Emit to all clients that a new user was created
      this.server.emit('userCreated', WebSocketResponse.success(
        'User created successfully',
        user
      ));

      // Send confirmation to the client who created the user
      client.emit('createUserResponse', WebSocketResponse.success(
        'User created successfully',
        user
      ));

      this.logger.log(`User created: ${user.id} by client: ${client.id}`);
    } catch (error) {
      client.emit('createUserResponse', WebSocketResponse.error(
        'Failed to create user',
        error.message
      ));
      this.logger.error(`Failed to create user: ${error.message}`);
    }
  }

  @SubscribeMessage('getUsers')
  async handleGetUsers(@ConnectedSocket() client: Socket) {
    try {
      const users = this.usersService.findAll();
      client.emit('getUsersResponse', WebSocketResponse.success(
        'Users retrieved successfully',
        users
      ));
      this.logger.log(`Users list requested by client: ${client.id}`);
    } catch (error) {
      client.emit('getUsersResponse', WebSocketResponse.error(
        'Failed to retrieve users',
        error.message
      ));
      this.logger.error(`Failed to get users: ${error.message}`);
    }
  }

  @SubscribeMessage('getUser')
  async handleGetUser(
    @MessageBody() data: { id: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const user = this.usersService.findOne(data.id);
      client.emit('getUserResponse', WebSocketResponse.success(
        'User retrieved successfully',
        user
      ));
      this.logger.log(`User ${data.id} requested by client: ${client.id}`);
    } catch (error) {
      client.emit('getUserResponse', WebSocketResponse.error(
        'Failed to retrieve user',
        error.message
      ));
      this.logger.error(`Failed to get user ${data.id}: ${error.message}`);
    }
  }

  @SubscribeMessage('updateUser')
  async handleUpdateUser(
    @MessageBody() data: { id: string; updateUserDto: UpdateUserDto },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const updatedUser = this.usersService.update(data.id, data.updateUserDto);
      
      // Emit to all clients that a user was updated
      this.server.emit('userUpdated', WebSocketResponse.success(
        'User updated successfully',
        updatedUser
      ));

      // Send confirmation to the client who updated the user
      client.emit('updateUserResponse', WebSocketResponse.success(
        'User updated successfully',
        updatedUser
      ));

      this.logger.log(`User ${data.id} updated by client: ${client.id}`);
    } catch (error) {
      client.emit('updateUserResponse', WebSocketResponse.error(
        'Failed to update user',
        error.message
      ));
      this.logger.error(`Failed to update user ${data.id}: ${error.message}`);
    }
  }

  @SubscribeMessage('deleteUser')
  async handleDeleteUser(
    @MessageBody() data: { id: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const deletedUser = this.usersService.remove(data.id);
      
      // Emit to all clients that a user was deleted
      this.server.emit('userDeleted', WebSocketResponse.success(
        'User deleted successfully',
        deletedUser
      ));

      // Send confirmation to the client who deleted the user
      client.emit('deleteUserResponse', WebSocketResponse.success(
        'User deleted successfully',
        deletedUser
      ));

      this.logger.log(`User ${data.id} deleted by client: ${client.id}`);
    } catch (error) {
      client.emit('deleteUserResponse', WebSocketResponse.error(
        'Failed to delete user',
        error.message
      ));
      this.logger.error(`Failed to delete user ${data.id}: ${error.message}`);
    }
  }
}
