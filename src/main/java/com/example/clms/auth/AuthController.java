package com.example.clms.auth;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.example.clms.auth.AuthService;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/signup/employee")
    public AuthResponse employeeSignup(@RequestBody EmployeeSignupRequest request) {
        return authService.employeeSignup(request);
    }

    @PostMapping("/refresh")
    public AuthResponse refresh(@RequestBody RefreshRequest request) {
        return authService.refresh(request);
    }

    @PostMapping("/logout/{userId}")
    public void logout(@PathVariable Long userId) {
        authService.logout(userId);
    }
}
