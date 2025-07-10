package com.productcatalog.auth.service.impl;

import java.util.Map;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.productcatalog.auth.dto.AuthRequest;
import com.productcatalog.auth.dto.AuthResponse;
import com.productcatalog.auth.dto.RegisterRequest;
import com.productcatalog.auth.dto.RegisterResponse;
import com.productcatalog.auth.entity.UserEntity;
import com.productcatalog.auth.exception.UserAlreadyExistsException;
import com.productcatalog.auth.repository.UserRepository;
import com.productcatalog.auth.service.AppUserDetailsService;
import com.productcatalog.auth.service.AuthService;
import com.productcatalog.auth.util.JwtUtil;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppUserDetailsService appUserDetailsService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Override
    public RegisterResponse register(RegisterRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new UserAlreadyExistsException("Username already exists");
        }

        UserEntity user = UserEntity.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        UserEntity saved = userRepository.save(user);

        return new RegisterResponse(saved.getId(), saved.getUsername(), "Registration successful");
    }

    @Override
    public AuthResponse login(AuthRequest request) {

        authenticate(request.getUsername(), request.getPassword());
        final UserDetails userDetails = appUserDetailsService.loadUserByUsername(request.getUsername());

        UserEntity user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        final String jwtToken = jwtUtil.generateToken(userDetails, user.getId());
        return new AuthResponse(user.getId(), userDetails.getUsername(), jwtToken, "Login successful");

    }

    @Override
    public Map<String, Object> validateToken(String token) {
    try {
        Long userId = jwtUtil.extractUserId(token);
        String username = jwtUtil.extractUsername(token);

        if (jwtUtil.validateToken(token)) {
            return Map.of(
                "valid", true,
                "id", userId,
                "username", username,
                "message", "Access token is valid"
            );
        } else {
            throw new JwtException("Access token is invalid or malformed");
        }
    } catch (ExpiredJwtException e) {
        throw new JwtException("Access token has expired", e);
    }
}

    private void authenticate(String username, String password) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
    }
}
