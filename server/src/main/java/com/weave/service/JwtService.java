package com.weave.service;

public interface JwtService {

    String extractUsername(String token);

    String extractUserId(String token);

    String generateToken(String username, String userId);

    boolean isTokenValid(String token, String username);
}
