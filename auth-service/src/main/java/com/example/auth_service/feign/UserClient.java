package com.example.auth_service.feign;

import org.springframework.boot.security.autoconfigure.SecurityProperties.User;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "userprofile-service")
public interface UserClient {
    
    @PostMapping("/users/register")
    User register(@RequestBody User user);

    @GetMapping("/users/email/{email}")
    User getUserByEmail(@PathVariable String email);
}
