package com.example.auth_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.security.autoconfigure.SecurityProperties.User;
import org.springframework.stereotype.Service;

import com.example.auth_service.dto.LoginRequest;
import com.example.auth_service.feign.UserClient;
import com.example.auth_service.security.JwtUtil;

@Service
public class AuthService {
    
    @Autowired
    private UserClient userClient;

    @Autowired
    private JwtUtil jwtUtil;

    public User register(User user) {
        return userClient.register(user);
    }

    public String login(LoginRequest request) {
        User user = userClient.getUserByEmail(request.getEmail());
        if(!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        return jwtUtil.generateToken(request.getEmail());
    }
}
