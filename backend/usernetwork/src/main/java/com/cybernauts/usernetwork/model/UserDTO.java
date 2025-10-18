package com.cybernauts.usernetwork.model;

import java.time.LocalDateTime;
import java.util.*;

public class UserDTO {
	private UUID id;
	private String username;
	private int age;
	private List<String> hobbies;
	private List<UUID> friends;
	private LocalDateTime createdAt;
	private double popularityScore;

	public UserDTO() {
	} // <-- Mandatory for serialization!

	public UserDTO(UUID id, String username, int age, List<String> hobbies, List<UUID> friends, LocalDateTime createdAt,
			double popularityScore) {
		this.id = id;
		this.username = username;
		this.age = age;
		this.hobbies = hobbies;
		this.friends = friends;
		this.createdAt = createdAt;
		this.popularityScore = popularityScore;
	}

	public UUID getId() {
		return id;
	}

	public String getUsername() {
		return username;
	}

	public int getAge() {
		return age;
	}

	public List<String> getHobbies() {
		return hobbies;
	}

	public List<UUID> getFriends() {
		return friends;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public double getPopularityScore() {
		return popularityScore;
	}
}
