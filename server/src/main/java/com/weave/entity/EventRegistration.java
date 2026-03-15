package com.weave.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class EventRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @EqualsAndHashCode.Include
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    // AI context specifically for this event
    @Column(length = 1000)
    private String goals;
    
    @Column(length = 1000)
    private String lookingFor; // types of people they want to meet
    
    @Column(length = 1000)
    private String offering; // what they can help others with

    // Track matching status
    @Builder.Default
    private Boolean isMatched = false;

    @Column(nullable = false, updatable = false)
    @Builder.Default
    private Instant registeredAt = Instant.now();
}
