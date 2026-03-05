package com.yourname.habittracker.controller;

import com.yourname.habittracker.entity.Habit;
import com.yourname.habittracker.entity.User;
import com.yourname.habittracker.repository.HabitRepository;
import com.yourname.habittracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/habits")
public class HabitController {

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private UserRepository userRepository;

    // CREATE HABIT
    @PostMapping
    public String createHabit(@RequestBody Habit habit) {

        Optional<User> userOptional = userRepository.findById(habit.getUser().getId());

        if (userOptional.isEmpty()) {
            return "User not found!";
        }

        habit.setUser(userOptional.get());
        habit.setCreatedDate(LocalDate.now());
        habit.setCompletedToday(false);
        habitRepository.save(habit);

        return "Habit created successfully!";
    }
    @GetMapping("/user/{userId}")
    public Object getHabitsByUser(@PathVariable Long userId) {

        Optional<User> userOptional = userRepository.findById(userId);

        if (userOptional.isEmpty()) {
            return "User not found!";
        }

        return habitRepository.findByUser(userOptional.get());
    }

    @DeleteMapping("/{habitId}")
    public String deleteHabit(@PathVariable Long habitId) {

        if (!habitRepository.existsById(habitId)) {
            return "Habit not found!";
        }

        habitRepository.deleteById(habitId);

        return "Habit deleted successfully!";
    }
    @PutMapping("/{habitId}/complete")
    public String markHabitCompleted(@PathVariable Long habitId) {

        Optional<Habit> habitOptional = habitRepository.findById(habitId);

        if (habitOptional.isEmpty()) {
            return "Habit not found!";
        }

        Habit habit = habitOptional.get();

        habit.setCompletedToday(true);

        habitRepository.save(habit);

        return "Habit marked as completed!";
    }
}