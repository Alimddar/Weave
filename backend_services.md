# Server Services & Repositories Documentation

Below is the structured output containing the step-by-step reasoning and raw Java code for the Spring Data JPA Repositories and concrete Service Implementations for the Weave backend. This fulfills the `prompt-for-gemini.txt` constraints.

## 1. <thinking> Block

### Data Access & Transactional Logic Reasoning

1. **Repositories:**
   - Instead of writing boilerplate DAOs, `JpaRepository<T, UUID>` interfaces were created for all 8 entities (`User`, `Event`, `EventRegistration`, `Group`, `GroupMember`, `Icebreaker`, `ProjectShowcase`, `ExternalLink`). 
   - I added custom query methods like `findByEmail(String email)` in the `UserRepository` to support future login/lookup flows, and `findByEventIdAndUserId(...)` in the join tables to look up specific registrations or matched groups.
2. **Data Mapping Strategy:**
   - DTO to Entity and internal payload mapping happens *exclusively* in the Service layer. Controllers are kept oblivious to Entities (Rule P-02).
   - I utilized the Lombok `@Builder` pattern explicitly for safe mapping (e.g. `UserProfileResponse.builder()...build()`), removing the need for error-prone multiple `setX()` calls. 
3. **Transactions:**
   - The `.impl` classes are annotated with `@Service` and heavily utilize `@RequiredArgsConstructor` for clean dependency injection.
   - Database operations are strictly bound by `@Transactional`. For simple retrieval methods (`getAllEvents`, `getUserProfile`), `@Transactional(readOnly = true)` was applied to enforce hibernate optimizations and prevent accidental dirty writes. Write operations keep the default `@Transactional`.
4. **AI Handoff Logic:**
   - Inside `EventServiceImpl.registerForEvent`, explicit comments orchestrate the hand-off to the `ProfileAssemblyService`, where the `EnrichedProfilePayload` is generated to send to Python.
   - Inside `ProfileAssemblyServiceImpl`, the `processMatchResults` handles the *incoming* webhook payload from FastAPI. It transactionally unpacks the JSON array, creating the `Group`, the `GroupMember` relationships, the `Icebreaker`, and updates the boolean `isMatched` flag on the registrations synchronously.

## 2. JPA Repositories

The following 8 repository interfaces have been created in `server/src/main/java/com/weave/repository/`:
- `UserRepository.java`
- `EventRepository.java`
- `EventRegistrationRepository.java`
- `GroupRepository.java`
- `GroupMemberRepository.java`
- `IcebreakerRepository.java`
- `ExternalLinkRepository.java`
- `ProjectShowcaseRepository.java`

## 3. Service Implementations

The following concrete `@Service` classes have been created in `server/src/main/java/com/weave/service/impl/`:
- `UserServiceImpl.java` (Implements `UserService`)
- `EventServiceImpl.java` (Implements `EventService`)
- `GroupServiceImpl.java` (Implements `GroupService`)
- `ProfileAssemblyServiceImpl.java` (Implements `ProfileAssemblyService`)

All services correctly utilize dependency injection, transaction management, and generic HTTP-agnostic Exception throwing (`ResourceNotFoundException`). 

## 4. ARCHITECTURE_LOG.md Update Prepared

I have automatically appended the summary of these newly created implementation and repository layers to `ARCHITECTURE_LOG.md` directly in the project root.
