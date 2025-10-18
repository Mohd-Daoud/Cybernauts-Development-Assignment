package com.cybernauts.usernetwork.controller;

import com.cybernauts.usernetwork.model.GraphDTO;
import com.cybernauts.usernetwork.model.User;
import com.cybernauts.usernetwork.model.UserDTO;
import com.cybernauts.usernetwork.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    // Create user (record saved immediately)
    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
    	System.out.println("create user controller called");
        return service.createUser(user);
    }

    // Update user (custom)
    @PutMapping("/usersUpdate/{id}")
    public User updateUser(@PathVariable UUID id, @RequestBody User updated) {
        return service.updateUser(id, updated);
    }

    // Delete user (custom)
    @DeleteMapping("/usersDelete/{id}")
    public void deleteUser(@PathVariable UUID id) {
        service.deleteUser(id);
    }

    // Get all users - DTO version
    @GetMapping("/users")
    public List<UserDTO> getAllUsers() {
        return service.getAllUserDTOs();
    }

    // Get one user (for hobby/PUT operations)
    @GetMapping("/usersUpdate/{id}")
    public User getUser(@PathVariable UUID id) {
        return service.getUserById(id);
    }

    // Link users (friendship)
    @PostMapping("/users/{id}/link")
    public void linkUsers(@PathVariable UUID id, @RequestParam UUID friendId) {
        service.linkUsers(id, friendId);
    }

    // Unlink users (friendship)
    @DeleteMapping("/users/{id}/unlink")
    public void unlinkUsers(@PathVariable UUID id, @RequestParam UUID friendId) {
        service.unlinkUsers(id, friendId);
    }

    // Get graph
    @GetMapping("/graph")
    public GraphDTO graph() {
        return service.getGraph();
    }
}
