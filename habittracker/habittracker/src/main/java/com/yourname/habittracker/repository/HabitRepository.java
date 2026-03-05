package com.yourname.habittracker.repository;

import com.yourname.habittracker.entity.Habit;
import com.yourname.habittracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HabitRepository extends JpaRepository<Habit, Long> {

    List<Habit> findByUser(User user);
}