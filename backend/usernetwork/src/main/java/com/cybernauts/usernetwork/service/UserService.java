package com.cybernauts.usernetwork.service;

import com.cybernauts.usernetwork.model.User;
import com.cybernauts.usernetwork.model.UserDTO;
import com.cybernauts.usernetwork.model.Friendship;
import com.cybernauts.usernetwork.model.FriendshipDTO;
import com.cybernauts.usernetwork.model.GraphDTO;
import com.cybernauts.usernetwork.repository.UserRepository;
import com.cybernauts.usernetwork.repository.FriendshipRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class UserService {

    private final UserRepository userRepo;
    
    private final FriendshipRepository friendshipRepo;

    @Autowired
    public UserService(UserRepository userRepo, FriendshipRepository friendshipRepo) {
        this.userRepo = userRepo;
        this.friendshipRepo = friendshipRepo;
    }

    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    public User getUserById(UUID id) {
        return userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found: " + id));
    }

    // Save record immediately when user is created
    public User createUser(User user) {
    	System.out.println("create user called");
        user.setPopularityScore(0.0);
        return userRepo.save(user);
    }

    // For /usersUpdate/{id}
    public User updateUser(UUID id, User updated) {
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setUsername(updated.getUsername());
        user.setAge(updated.getAge());
        user.setHobbies(updated.getHobbies());
        recomputePopularity(user);
        return userRepo.save(user);
    }

    @Transactional
    public void deleteUser(UUID id) {
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        long linkCount = friendshipRepo.findAll().stream()
            .filter(f -> f.getUserA().equals(id) || f.getUserB().equals(id))
            .count();
        if (linkCount > 0) {
            throw new RuntimeException("Cannot delete: user still has friends (unlink first)");
        }
        userRepo.delete(user);
    }

    @Transactional
    public void linkUsers(UUID userAId, UUID userBId) {
        if (userAId.equals(userBId))
            throw new RuntimeException("Cannot link user to self");
        Optional<Friendship> exists = findFriendshipPair(userAId, userBId);
        if (exists.isPresent()) {
            throw new RuntimeException("Duplicate friendship not allowed");
        }
        friendshipRepo.save(new Friendship(userAId, userBId));
        recomputePopularityForBoth(userAId, userBId);
    }

    @Transactional
    public void unlinkUsers(UUID userAId, UUID userBId) {
        Friendship friendship = findFriendshipPair(userAId, userBId)
            .orElseThrow(() -> new RuntimeException("No existing friendship to unlink"));
        friendshipRepo.delete(friendship);
        recomputePopularityForBoth(userAId, userBId);
    }

    public void recomputePopularityForBoth(UUID userAId, UUID userBId) {
        userRepo.findById(userAId).ifPresent(this::recomputePopularity);
        userRepo.findById(userBId).ifPresent(this::recomputePopularity);
    }

    public Optional<Friendship> findFriendshipPair(UUID a, UUID b) {
        UUID min = a.compareTo(b) < 0 ? a : b;
        UUID max = a.compareTo(b) < 0 ? b : a;
        return friendshipRepo.findByUserAAndUserB(min, max);
    }

    public void recomputePopularity(User user) {
        List<Friendship> links = friendshipRepo.findAll();
        long friendCount = links.stream()
            .filter(f -> f.getUserA().equals(user.getId()) || f.getUserB().equals(user.getId()))
            .count();

        Set<UUID> friends = new HashSet<>();
        for (Friendship f : links) {
            if (f.getUserA().equals(user.getId()))
                friends.add(f.getUserB());
            else if (f.getUserB().equals(user.getId()))
                friends.add(f.getUserA());
        }

        int sharedHobbiesTotal = 0;
        for (UUID friendId : friends) {
            User friend = userRepo.findById(friendId).orElse(null);
            if (friend != null) {
                for (String hobby : user.getHobbies()) {
                    if (friend.getHobbies().contains(hobby))
                        sharedHobbiesTotal++;
                }
            }
        }
        double popularityScore = friendCount + sharedHobbiesTotal * 0.5;
        user.setPopularityScore(popularityScore);
        userRepo.save(user);
    }

    public List<UserDTO> getAllUserDTOs() {
        List<Friendship> allLinks = friendshipRepo.findAll();
        List<User> users = userRepo.findAll();
        List<UserDTO> result = new ArrayList<>();
        for (User user : users) {
            Set<UUID> friends = new HashSet<>();
            for (Friendship f : allLinks) {
                if (f.getUserA().equals(user.getId())) friends.add(f.getUserB());
                else if (f.getUserB().equals(user.getId())) friends.add(f.getUserA());
            }
            result.add(new UserDTO(
                user.getId(),
                user.getUsername(),
                user.getAge(),
                user.getHobbies(),
                new ArrayList<>(friends),
                user.getCreatedAt(),
                user.getPopularityScore()
            ));
        }
        return result;
    }

    public GraphDTO getGraph() {
        List<UserDTO> users = getAllUserDTOs();
        List<Friendship> allFriendships = friendshipRepo.findAll();
        List<FriendshipDTO> friendships = new ArrayList<>();
        for (Friendship f : allFriendships) {
            friendships.add(new FriendshipDTO(f.getUserA().toString(), f.getUserB().toString()));
        }
        return new GraphDTO(users, friendships);
    }
}
