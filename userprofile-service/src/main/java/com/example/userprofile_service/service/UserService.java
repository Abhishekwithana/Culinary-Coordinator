package com.example.userprofile_service.service;

import com.example.userprofile_service.entity.User;

public interface UserService {
    
    User registerUser(User user);

    User getUserById(Long id);

    User updateUser(Long id, User user);

}
