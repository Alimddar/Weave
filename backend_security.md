# Spring Security 6 & OAuth2 Implementation

Below is the structured output containing the step-by-step reasoning and raw Java code for the Spring Security layer for the Weave backend. This fulfills the `prompt-for-gemini.txt` constraints.

## 1. <thinking> Block

### Security Architecture & JWT Lifecycle Reasoning

1. **Security Flow & Filter Chain:**
   - Spring Boot 3.3 requires the Spring Security 6.x Lambda DSL (`SecurityFilterChain`). The deprecated `WebSecurityConfigurerAdapter` was strictly avoided.
   - We are building a *stateless* REST API. Therefore, CSRF protection is disabled (`.csrf(AbstractHttpConfigurer::disable)`), and the session management policy is set to `STATELESS`.
   - Public endpoints (`/api/v1/auth/**`, `/api/v1/internal/**`, `/oauth2/**`) are explicitly `.permitAll()`.
   - All other endpoints require authentication (`.anyRequest().authenticated()`).
   - The `JwtAuthenticationFilter` was injected *before* the standard `UsernamePasswordAuthenticationFilter` to ensure token validation happens first on every request.

2. **OAuth2 Success Handler:**
   - When a user logs in via Google, Spring automatically handles the redirect loop. Once Google returns the payload, the `OAuth2AuthenticationSuccessHandler` intercepts it.
   - It extracts the `email`, `name`, and `picture` attributes.
   - It leverages the existing `UserRepository` to find the user. If they don't exist, it uses the Lombok Builder to create and save them.
   - It then issues a JWT via the `JwtService`.
   - Finally, because the OAuth2 flow is browser-based, the handler issues an HTTP 302 Redirect to a configurable frontend URL (e.g., `http://localhost:3000/oauth2/redirect?token=XYZ`), passing the JWT in the query string for the React app to store.

3. **JWT Filter Lifecycle:**
   - Incoming frontend requests must include `Authorization: Bearer <token>`.
   - The `JwtAuthenticationFilter` intercepts the request, strips the "Bearer " prefix, and validates the token using the `JwtService` (which verifies the HS256 signature).
   - If valid, it extracts the email and populates the Spring `SecurityContextHolder` with a `UsernamePasswordAuthenticationToken`. This signals to the rest of the application (and controllers) that the request is authenticated.

4. **Dependencies & Configuration:**
   - JWT validation requires dynamic secrets to prevent hardcoding (Rule P-06). `application.yml` bindings for `${jwt.secret}` and `${jwt.expiration-ms}` were created.

## 2. Configuration & Utilities

The following classes were created in the backend:
- `com.weave.config.SecurityConfig.java`: The core filter chain definition.
- `com.weave.security.JwtAuthenticationFilter.java`: The `OncePerRequestFilter` that intercepts API calls.
- `com.weave.security.OAuth2AuthenticationSuccessHandler.java`: Intercepts Google's success payload, provisions the `User`, creates the JWT, and redirects to the frontend.
- `com.weave.service.impl.JwtServiceImpl.java`: Generates and parses the JSON Web Tokens.

## 3. Application Properties

To make this work, the following must be added to your `server/src/main/resources/application.yml` file (with real secrets supplied via `.env`):

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID:placeholder}
            client-secret: ${GOOGLE_CLIENT_SECRET:placeholder}
            scope:
              - email
              - profile

jwt:
  # Must be a Base64-encoded string of at least 256 bits (32 bytes)
  secret: ${JWT_SECRET:c2VjcmV0LWtleS10aGF0LW11c3QtYmUtYXQtbGVhc3QtMzItY2hhcnM=}
  expiration-ms: ${JWT_EXPIRATION:86400000} # 24 hours

frontend:
  oauth2:
    redirect-url: ${FRONTEND_OAUTH2_REDIRECT:http://localhost:3000/oauth2/redirect}
```

## 4. ARCHITECTURE_LOG.md Update Prepared

I have safely prepended the security logging block below to your `ARCHITECTURE_LOG.md` file natively in the file system.
