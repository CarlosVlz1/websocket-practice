export class WebSocketResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;

  constructor(success: boolean, message: string, data?: T, error?: string) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.error = error;
  }

  static success<T>(message: string, data?: T): WebSocketResponse<T> {
    return new WebSocketResponse(true, message, data);
  }

  static error(message: string, error?: string): WebSocketResponse {
    return new WebSocketResponse(false, message, undefined, error);
  }
}
