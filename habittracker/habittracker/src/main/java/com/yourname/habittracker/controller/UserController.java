package com.yourname.habittracker.controller;

import com.yourname.habittracker.entity.User;
import com.yourname.habittracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // SIGNUP
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {

        Optional<User> existingUser = userRepository.findByName(user.getName());

        if (existingUser.isPresent()) {
            return "Username already exists!";
        }

        userRepository.save(user);
        return "User registered successfully!";
    }

    // LOGIN
    @PostMapping("/login")
    public User login(@RequestBody User user) {

        Optional<User> existingUser =
                userRepository.findByNameAndPassword(user.getName(), user.getPassword());

        if (existingUser.isPresent()) {
            return existingUser.get();
        }

        return null;
    }
}