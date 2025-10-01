const io = require('socket.io-client');

// Connect to the WebSocket server
const socket = io('http://localhost:3000');

socket.on('connect', () => {
    console.log('✅ Connected to WebSocket server');
    console.log('Client ID:', socket.id);
    
    // Test creating a user
    console.log('\n📝 Testing Create User...');
    socket.emit('createUser', {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
    });
});

socket.on('connection', (response) => {
    console.log('🔌 Server connection response:', response);
});

socket.on('createUserResponse', (response) => {
    console.log('✅ Create User Response:', response);
    
    if (response.success) {
        const userId = response.data.id;
        console.log('\n📋 Testing Get All Users...');
        socket.emit('getUsers');
        
        // Test updating the user after a short delay
        setTimeout(() => {
            console.log('\n✏️ Testing Update User...');
            socket.emit('updateUser', {
                id: userId,
                updateUserDto: {
                    name: 'Jane Doe',
                    age: 25
                }
            });
        }, 1000);
        
        // Test deleting the user after another delay
        setTimeout(() => {
            console.log('\n🗑️ Testing Delete User...');
            socket.emit('deleteUser', { id: userId });
        }, 2000);
        
        // Disconnect after all tests
        setTimeout(() => {
            console.log('\n🔚 All tests completed. Disconnecting...');
            socket.disconnect();
        }, 3000);
    }
});

socket.on('getUsersResponse', (response) => {
    console.log('📋 Get Users Response:', response);
    if (response.success) {
        console.log(`Found ${response.data.length} users`);
    }
});

socket.on('updateUserResponse', (response) => {
    console.log('✏️ Update User Response:', response);
});

socket.on('deleteUserResponse', (response) => {
    console.log('🗑️ Delete User Response:', response);
});

// Real-time event listeners
socket.on('userCreated', (response) => {
    console.log('🔔 Real-time: User Created:', response.data.name);
});

socket.on('userUpdated', (response) => {
    console.log('🔔 Real-time: User Updated:', response.data.name);
});

socket.on('userDeleted', (response) => {
    console.log('🔔 Real-time: User Deleted:', response.data.name);
});

socket.on('disconnect', () => {
    console.log('❌ Disconnected from server');
    process.exit(0);
});

socket.on('connect_error', (error) => {
    console.error('❌ Connection error:', error);
    process.exit(1);
});

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n🛑 Terminating test client...');
    socket.disconnect();
    process.exit(0);
});
