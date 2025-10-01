"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebSocketResponse = void 0;
class WebSocketResponse {
    constructor(success, message, data, error) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.error = error;
    }
    static success(message, data) {
        return new WebSocketResponse(true, message, data);
    }
    static error(message, error) {
        return new WebSocketResponse(false, message, undefined, error);
    }
}
exports.WebSocketResponse = WebSocketResponse;
//# sourceMappingURL=websocket-response.dto.js.map