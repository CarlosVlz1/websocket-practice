"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`🚀 NestJS WebSocket User CRUD Application is running on: http://localhost:${port}`);
    console.log(`🔌 WebSocket server is available at: ws://localhost:${port}`);
    console.log('\n📝 Available WebSocket Events:');
    console.log('  - createUser: Create a new user');
    console.log('  - getUsers: Get all users');
    console.log('  - getUser: Get a specific user by ID');
    console.log('  - updateUser: Update a user by ID');
    console.log('  - deleteUser: Delete a user by ID');
    console.log('\n🎯 Real-time Events:');
    console.log('  - userCreated: Broadcasted when a user is created');
    console.log('  - userUpdated: Broadcasted when a user is updated');
    console.log('  - userDeleted: Broadcasted when a user is deleted');
}
bootstrap();
//# sourceMappingURL=main.js.map