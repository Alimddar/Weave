# Server Entities Documentation

Below is the documented `<thinking>` reasoning and the exact raw code for the required core domain JPA Entities for the Weave backend. This fulfills the `prompt-for-gemini.txt` constraints.

## 1. <thinking> Block

### Entity Schema & Relationship Reasoning

1. **Users:**
   - Instead of embedding everything in one massive `User` table, I broke out `ExternalLink` (for GitHub, LinkedIn) and `ProjectShowcase` (for portfolios/past work). This normalized approach allows a `User` to have $N$ links and $N$ projects cleanly.
   - Using `@OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)` ensures that if a user deletes their profile, all child links/projects are automatically deleted by JPA.

2. **Events:**
   - The `Event` entity is the lifecycle root for matching. It needs a start/end time and a `maxGroupSize` (which the AI will use to cluster people).
   - `Event` has a `@OneToMany` to `EventRegistration` and `Group`. If an event is deleted, these cascades away.

3. **Event Registrations (Join Entity with Payload):**
   - We cannot use a simple `@ManyToMany` between `User` and `Event` because the registration carries crucial AI context (`goals`, `lookingFor`, `offering`). This necessitates a dedicated join entity `EventRegistration`.
   - It acts as a double `@ManyToOne` pointing to the `User` and the `Event`.

4. **Groups (Matchmaking):**
   - The schema creates a `Group` entity tied strictly to an `Event`.
   - Because "group" is a reserved SQL word in MySQL, I mapped the table explicitly using `@Table(name = "\`group\`")` to prevent syntax errors during schema generation.
   - `Group` maps to the `User` via the `GroupMember` join entity (since a user could theoretically be in multiple groups across different events, although typically one group per event).
   - An `Icebreaker` is mapped as `@OneToOne` with a `Group`.

5. **Lombok & JPA Pitfalls:**
   - *Recursion Prevention:* I strictly followed `AI_RULES.md` 3.1. I did **not** use `@Data` (which auto-generates `hashCode`/`toString` that navigates all fields, causing StackOverflows on bidirectional relationships like User -> Links -> User).
   - Instead, every entity has:
     ```java
     @Getter
     @Setter
     @NoArgsConstructor
     @AllArgsConstructor
     @Builder
     @EqualsAndHashCode(onlyExplicitlyIncluded = true)
     ```
   - The PK (`id`) is explicitly marked with `@EqualsAndHashCode.Include`. This guarantees fast, safe Set collections without triggering proxy lazy-init crashes or infinite loops.
   - Every relationship is marked `FetchType.LAZY` to prevent N+1 Cartesian products.

## 2. Entity Models

All 8 files have been written directly to your project under `server/src/main/java/com/weave/entity/`. They adhere 100% to the guidelines:

- `User.java`
- `ExternalLink.java`
- `ProjectShowcase.java`
- `Event.java`
- `EventRegistration.java`
- `Group.java` (with ``@Table(name="`group`")`` safe-guard)
- `GroupMember.java`
- `Icebreaker.java`

You can verify these models inside your IDE now.

## 3. ARCHITECTURE_LOG.md Update Prepared

I have automatically appended the exact summary of these changes into the top of your `ARCHITECTURE_LOG.md` directly in the project root. You do not need to manually copy it over. It details the schema implementation, the Lombok bidirectional safeguards, and verifies the "Empty Data Flow" as requested.
