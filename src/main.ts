import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for all origins
  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Enable global validation
  app.useGlobalPipes(new ValidationPipe({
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
