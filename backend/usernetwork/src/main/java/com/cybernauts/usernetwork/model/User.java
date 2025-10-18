package com.cybernauts.usernetwork.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.*;

import org.hibernate.annotations.UpdateTimestamp;

@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String username;

    private int age;

    @ElementCollection
    private List<String> hobbies = new ArrayList<>();

    @ElementCollection
    private List<UUID> friends = new ArrayList<>();

    @UpdateTimestamp
    private LocalDateTime createdAt;
    
    private double popularityScore;

    // Getters and Setters

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public List<String> getHobbies() { return hobbies; }
    public void setHobbies(List<String> hobbies) { this.hobbies = hobbies; }

    public List<UUID> getFriends() { return friends; }
    public void setFriends(List<UUID> friends) { this.friends = friends; }

   
    public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	public double getPopularityScore() { return popularityScore; }
    public void setPopularityScore(double popularityScore) { this.popularityScore = popularityScore; }
}
