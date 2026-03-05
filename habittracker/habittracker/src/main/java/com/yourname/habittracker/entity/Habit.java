package com.yourname.habittracker.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Habit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    private LocalDate createdDate;

    private Boolean completedToday;


    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}