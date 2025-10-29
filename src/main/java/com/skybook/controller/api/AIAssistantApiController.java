package com.skybook.controller.api;

import com.skybook.service.AIAssistantService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * REST API Controller for AI Assistant
 */
@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIAssistantApiController {

    private final AIAssistantService aiAssistantService;

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
        String response = aiAssistantService.generateAIResponse(
                request.getMessage(),
                request.getLanguage() != null ? request.getLanguage() : AIAssistantService.Language.EN,
                request.getContext()
        );

        return ResponseEntity.ok(new ChatResponse(response));
    }

    @Data
    public static class ChatRequest {
        private String message;
        private AIAssistantService.Language language;
        private Map<String, Object> context;
    }

    @Data
    @RequiredArgsConstructor
    public static class ChatResponse {
        private final String response;
    }
}
