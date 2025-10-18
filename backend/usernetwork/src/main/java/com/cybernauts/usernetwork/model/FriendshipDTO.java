package com.cybernauts.usernetwork.model;

public class FriendshipDTO {
    private String userA;
    private String userB;

    public FriendshipDTO(String userA, String userB) {
        this.userA = userA;
        this.userB = userB;
    }
    public FriendshipDTO() {}

    public String getUserA() { return userA; }
    public String getUserB() { return userB; }

    public void setUserA(String userA) { this.userA = userA; }
    public void setUserB(String userB) { this.userB = userB; }
}
