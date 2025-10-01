export declare class WebSocketResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
    constructor(success: boolean, message: string, data?: T, error?: string);
    static success<T>(message: string, data?: T): WebSocketResponse<T>;
    static error(message: string, error?: string): WebSocketResponse;
}
