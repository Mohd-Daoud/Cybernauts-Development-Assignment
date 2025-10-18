package com.cybernauts.usernetwork.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(
    name = "friendship",
    uniqueConstraints = @UniqueConstraint(columnNames = {"userA", "userB"})
)
public class Friendship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private UUID userA;

    @Column(nullable = false)
    private UUID userB;

    public Friendship() {}

    public Friendship(UUID userA, UUID userB) {
        if (userA.compareTo(userB) < 0) {
            this.userA = userA;
            this.userB = userB;
        } else {
            this.userA = userB;
            this.userB = userA;
        }
    }

    public Long getId() { return id; }
    public UUID getUserA() { return userA; }
    public UUID getUserB() { return userB; }
    public void setUserA(UUID userA) { this.userA = userA; }
    public void setUserB(UUID userB) { this.userB = userB; }
}
