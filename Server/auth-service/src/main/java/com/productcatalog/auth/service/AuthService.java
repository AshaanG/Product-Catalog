package com.productcatalog.auth.service;

import java.util.Map;

import com.productcatalog.auth.dto.AuthRequest;
import com.productcatalog.auth.dto.AuthResponse;
import com.productcatalog.auth.dto.RegisterRequest;
import com.productcatalog.auth.dto.RegisterResponse;

public interface AuthService {
    RegisterResponse register(RegisterRequest request);

    AuthResponse login(AuthRequest request);

    Map<String, Object> validateToken(String token);
}
