# NestJS WebSocket User CRUD Application

A real-time user management system built with NestJS and WebSockets, featuring complete CRUD operations (Create, Read, Update, Delete) through WebSocket connections.

## 🚀 Features

- **Real-time CRUD Operations**: Create, read, update, and delete users through WebSocket connections
- **Live Updates**: All connected clients receive real-time notifications when users are created, updated, or deleted
- **Data Validation**: Input validation using class-validator decorators
- **TypeScript**: Fully typed application with interfaces and DTOs
- **Test Client**: Included HTML client for testing all functionality
- **In-Memory Storage**: Simple in-memory user storage (easily replaceable with database)

## 📦 Installation

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

The server will start on `http://localhost:3000` with WebSocket support.

## 🔌 WebSocket Events

### Client → Server Events

| Event | Payload | Description |
|-------|---------|-------------|
| `createUser` | `CreateUserDto` | Create a new user |
| `getUsers` | - | Get all users |
| `getUser` | `{ id: string }` | Get a specific user by ID |
| `updateUser` | `{ id: string, updateUserDto: UpdateUserDto }` | Update a user |
| `deleteUser` | `{ id: string }` | Delete a user |

### Server → Client Events

| Event | Payload | Description |
|-------|---------|-------------|
| `connection` | `WebSocketResponse` | Connection confirmation with client info |
| `createUserResponse` | `WebSocketResponse<User>` | Response to create user request |
| `getUsersResponse` | `WebSocketResponse<User[]>` | Response to get users request |
| `getUserResponse` | `WebSocketResponse<User>` | Response to get user request |
| `updateUserResponse` | `WebSocketResponse<User>` | Response to update user request |
| `deleteUserResponse` | `WebSocketResponse<User>` | Response to delete user request |
| `userCreated` | `WebSocketResponse<User>` | Broadcast when any user is created |
| `userUpdated` | `WebSocketResponse<User>` | Broadcast when any user is updated |
| `userDeleted` | `WebSocketResponse<User>` | Broadcast when any user is deleted |

## 📝 Data Structures

### User Interface
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### CreateUserDto
```typescript
{
  name: string;        // Required
  email: string;       // Required, must be valid email
  age?: number;        // Optional, must be >= 0
}
```

### UpdateUserDto
```typescript
{
  name?: string;       // Optional
  email?: string;      // Optional, must be valid email if provided
  age?: number;        // Optional, must be >= 0 if provided
}
```

### WebSocketResponse
```typescript
{
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
```

## 🧪 Testing the Application

### Using the HTML Client

1. Start the NestJS application
2. Open `client.html` in your web browser
3. The client will automatically connect to the WebSocket server
4. Use the forms to test all CRUD operations:
   - **Create User**: Fill in name, email, and optionally age
   - **Update User**: Enter user ID and the fields you want to update
   - **Delete User**: Enter user ID to delete
   - **View Users**: The users list updates automatically

### Using a WebSocket Client (like Postman or Socket.io client)

Connect to `ws://localhost:3000` and emit the following events:

#### Create User
```json
{
  "event": "createUser",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }
}
```

#### Get All Users
```json
{
  "event": "getUsers"
}
```

#### Get Specific User
```json
{
  "event": "getUser",
  "data": {
    "id": "user-uuid-here"
  }
}
```

#### Update User
```json
{
  "event": "updateUser",
  "data": {
    "id": "user-uuid-here",
    "updateUserDto": {
      "name": "Jane Doe",
      "age": 25
    }
  }
}
```

#### Delete User
```json
{
  "event": "deleteUser",
  "data": {
    "id": "user-uuid-here"
  }
}
```

## 🏗️ Project Structure

```
src/
├── common/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   ├── update-user.dto.ts
│   │   └── websocket-response.dto.ts
│   └── interfaces/
│       └── user.interface.ts
├── users/
│   ├── users.gateway.ts
│   ├── users.module.ts
│   └── users.service.ts
├── app.module.ts
└── main.ts
```

## 🔧 Configuration

The application uses the following default settings:
- **Port**: 3000 (configurable via `PORT` environment variable)
- **CORS**: Enabled for all origins
- **Validation**: Global validation pipes enabled
- **WebSocket**: Socket.io with CORS enabled

## 🚀 Real-time Features

- **Live Updates**: When any client performs a CRUD operation, all connected clients receive real-time notifications
- **Connection Status**: Clients receive connection confirmation with their client ID and current user count
- **Error Handling**: Comprehensive error handling with detailed error messages
- **Logging**: Server-side logging for all operations and connections

## 🔄 Extending the Application

To extend this application, you can:

1. **Add Database**: Replace the in-memory storage with a database (MongoDB, PostgreSQL, etc.)
2. **Add Authentication**: Implement JWT or session-based authentication
3. **Add Rooms**: Implement WebSocket rooms for different user groups
4. **Add More Fields**: Extend the User interface with additional fields
5. **Add Pagination**: Implement pagination for large user lists
6. **Add Search**: Implement user search functionality

## 📚 Dependencies

- **@nestjs/core**: NestJS core framework
- **@nestjs/websockets**: WebSocket support
- **@nestjs/platform-socket.io**: Socket.io integration
- **socket.io**: WebSocket library
- **class-validator**: Input validation
- **class-transformer**: Object transformation
- **uuid**: UUID generation
- **rxjs**: Reactive programming

## 🐛 Troubleshooting

1. **Connection Issues**: Make sure the server is running on port 3000 and no firewall is blocking the connection
2. **Validation Errors**: Check that all required fields are provided and in the correct format
3. **User Not Found**: Ensure the user ID exists before trying to update or delete
4. **CORS Issues**: The server is configured to allow all origins, but you can modify this in `main.ts`

## 📄 License

This project is open source and available under the MIT License.
