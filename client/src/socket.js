import { io } from 'socket.io-client';

// Cùng origin; Vite proxy WebSocket /socket.io -> backend :5000
export const socket = io(window.location.origin, {
    autoConnect: true,
    path: '/socket.io',
    transports: ['websocket', 'polling']
});
