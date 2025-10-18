package com.cybernauts.usernetwork.model;

import java.util.List;

public class GraphDTO {
    private List<UserDTO> users;
    private List<FriendshipDTO> friendships;

    public GraphDTO(List<UserDTO> users, List<FriendshipDTO> friendships) {
        this.users = users;
        this.friendships = friendships;
    }
    public GraphDTO() {}

    public List<UserDTO> getUsers() { return users; }
    public List<FriendshipDTO> getFriendships() { return friendships; }
}
