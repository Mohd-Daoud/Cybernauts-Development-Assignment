package com.cybernauts.usernetwork.repository;

import com.cybernauts.usernetwork.model.Friendship;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;
import java.util.Optional;

public interface FriendshipRepository extends JpaRepository<Friendship, Long> {
    // Find if a friendship exists (unordered pair)
	Optional<Friendship> findByUserAAndUserB(UUID userA, UUID userB);

}
