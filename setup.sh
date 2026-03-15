#!/bin/bash
# setup.sh - Scaffolding script for Weave Backend

echo "Scaffolding Weave Backend Directory Structure..."

# 1. Create Directories
mkdir -p \
  server/.mvn/wrapper \
  server/src/main/java/com/weave/config \
  server/src/main/java/com/weave/controller/internal \
  server/src/main/java/com/weave/service \
  server/src/main/java/com/weave/repository \
  server/src/main/java/com/weave/entity \
  server/src/main/java/com/weave/dto/request \
  server/src/main/java/com/weave/dto/response \
  server/src/main/java/com/weave/dto/internal \
  server/src/main/java/com/weave/security \
  server/src/main/java/com/weave/websocket \
  server/src/main/java/com/weave/exception \
  server/src/main/resources \
  server/src/test/java/com/weave/controller \
  server/src/test/java/com/weave/service \
  fastapi/app/routers \
  fastapi/app/services \
  fastapi/app/prompts \
  fastapi/app/schemas \
  fastapi/app/tasks \
  fastapi/app/core \
  docker

# 2. Create Empty Files
touch \
  server/.mvn/wrapper/maven-wrapper.jar \
  server/.mvn/wrapper/maven-wrapper.properties \
  server/src/main/java/com/weave/WeaveApplication.java \
  server/src/main/java/com/weave/config/SecurityConfig.java \
  server/src/main/java/com/weave/config/OAuth2Config.java \
  server/src/main/java/com/weave/config/WebSocketConfig.java \
  server/src/main/java/com/weave/config/RedisConfig.java \
  server/src/main/java/com/weave/config/CorsConfig.java \
  server/src/main/java/com/weave/config/GcsConfig.java \
  server/src/main/java/com/weave/controller/AuthController.java \
  server/src/main/java/com/weave/controller/UserController.java \
  server/src/main/java/com/weave/controller/EventController.java \
  server/src/main/java/com/weave/controller/GroupController.java \
  server/src/main/java/com/weave/controller/UploadController.java \
  server/src/main/java/com/weave/controller/internal/InternalGroupController.java \
  server/src/main/java/com/weave/service/UserService.java \
  server/src/main/java/com/weave/service/EventService.java \
  server/src/main/java/com/weave/service/GroupService.java \
  server/src/main/java/com/weave/service/ProfileAssemblyService.java \
  server/src/main/java/com/weave/service/GcsUploadService.java \
  server/src/main/java/com/weave/service/PubSubPublisherService.java \
  server/src/main/java/com/weave/service/JwtService.java \
  server/src/main/java/com/weave/repository/UserRepository.java \
  server/src/main/java/com/weave/repository/EventRepository.java \
  server/src/main/java/com/weave/repository/EventRegistrationRepository.java \
  server/src/main/java/com/weave/repository/GroupRepository.java \
  server/src/main/java/com/weave/repository/GroupMemberRepository.java \
  server/src/main/java/com/weave/repository/IcebreakerRepository.java \
  server/src/main/java/com/weave/repository/ProjectShowcaseRepository.java \
  server/src/main/java/com/weave/repository/ExternalLinkRepository.java \
  server/src/main/java/com/weave/entity/User.java \
  server/src/main/java/com/weave/entity/Event.java \
  server/src/main/java/com/weave/entity/EventRegistration.java \
  server/src/main/java/com/weave/entity/Group.java \
  server/src/main/java/com/weave/entity/GroupMember.java \
  server/src/main/java/com/weave/entity/Icebreaker.java \
  server/src/main/java/com/weave/entity/ProjectShowcase.java \
  server/src/main/java/com/weave/entity/ExternalLink.java \
  server/src/main/java/com/weave/dto/request/UpdateProfileRequest.java \
  server/src/main/java/com/weave/dto/request/EventRegistrationRequest.java \
  server/src/main/java/com/weave/dto/request/PresignRequest.java \
  server/src/main/java/com/weave/dto/request/AddProjectRequest.java \
  server/src/main/java/com/weave/dto/response/UserProfileResponse.java \
  server/src/main/java/com/weave/dto/response/EventResponse.java \
  server/src/main/java/com/weave/dto/response/GroupResponse.java \
  server/src/main/java/com/weave/dto/response/PresignResponse.java \
  server/src/main/java/com/weave/dto/internal/EnrichedProfilePayload.java \
  server/src/main/java/com/weave/dto/internal/GroupAssignmentPayload.java \
  server/src/main/java/com/weave/security/JwtAuthenticationFilter.java \
  server/src/main/java/com/weave/security/OAuth2AuthenticationSuccessHandler.java \
  server/src/main/java/com/weave/security/CustomOAuth2UserService.java \
  server/src/main/java/com/weave/security/ServiceTokenValidator.java \
  server/src/main/java/com/weave/websocket/WorkspaceEventHandler.java \
  server/src/main/java/com/weave/websocket/PresenceEventListener.java \
  server/src/main/java/com/weave/exception/GlobalExceptionHandler.java \
  server/src/main/java/com/weave/exception/ResourceNotFoundException.java \
  server/src/main/java/com/weave/exception/UnauthorizedServiceCallException.java \
  server/src/main/resources/application-dev.yml \
  server/src/main/resources/application-prod.yml \
  server/src/test/java/com/weave/WeaveApplicationTests.java \
  server/src/test/java/com/weave/controller/EventControllerTest.java \
  server/src/test/java/com/weave/service/GroupServiceTest.java \
  server/mvnw.cmd \
  fastapi/app/__init__.py \
  fastapi/app/main.py \
  fastapi/app/routers/__init__.py \
  fastapi/app/routers/profile.py \
  fastapi/app/routers/matching.py \
  fastapi/app/routers/health.py \
  fastapi/app/services/__init__.py \
  fastapi/app/services/gemini_service.py \
  fastapi/app/services/vertex_service.py \
  fastapi/app/services/pinecone_service.py \
  fastapi/app/services/image_fetcher.py \
  fastapi/app/prompts/__init__.py \
  fastapi/app/prompts/profile_analysis.py \
  fastapi/app/prompts/icebreaker_generation.py \
  fastapi/app/schemas/__init__.py \
  fastapi/app/schemas/profile.py \
  fastapi/app/schemas/matching.py \
  fastapi/app/schemas/icebreaker.py \
  fastapi/app/tasks/__init__.py \
  fastapi/app/tasks/celery_app.py \
  fastapi/app/tasks/embedding_tasks.py \
  fastapi/app/tasks/matching_tasks.py \
  fastapi/app/core/__init__.py \
  fastapi/app/core/dependencies.py \
  fastapi/app/core/security.py \
  fastapi/celery_worker.py \
  README.md

# 3. Create and populate files with initial content/boilerplates

cat << 'EOF' > docker/docker-compose.yaml
version: '3.8'

services:
  weave-mysql:
    image: mysql:8.3
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_PASSWORD}
      MYSQL_DATABASE: ${MYSQL_DB}
      MYSQL_USER: ${MYSQL_USER}
      MYSQL_PASSWORD: ${MYSQL_PASSWORD}
    volumes:
      - weave-mysql-data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 3

  weave-redis:
    image: redis:7.2-alpine
    volumes:
      - weave-redis-data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 3

  weave-spring:
    build:
      context: ../server
    env_file:
      - ../server/.env
    ports:
      - "8080:8080"
    depends_on:
      weave-mysql:
        condition: service_healthy
      weave-redis:
        condition: service_healthy
    networks:
      - weave-network

  weave-fastapi:
    build:
      context: ../fastapi
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000
    env_file:
      - ../fastapi/.env
    ports:
      - "8000:8000"
    depends_on:
      - weave-redis
    networks:
      - weave-network

  weave-celery:
    build:
      context: ../fastapi
    command: celery -A celery_worker worker --loglevel=info --concurrency=4
    env_file:
      - ../fastapi/.env
    depends_on:
      - weave-redis
    networks:
      - weave-network

networks:
  weave-network:
    driver: bridge

volumes:
  weave-mysql-data:
  weave-redis-data:
EOF

cat << 'EOF' > fastapi/requirements.txt
fastapi==0.111.0
uvicorn[standard]==0.30.1
pydantic==2.7.4
pydantic-settings==2.3.1
httpx==0.27.0
celery[redis]==5.4.0
redis==5.0.6
google-generativeai==0.7.2
google-cloud-aiplatform==1.58.0
google-cloud-storage==2.17.0
pinecone-client==4.1.0
python-dotenv==1.0.1
EOF

cat << 'EOF' > fastapi/app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    gemini_api_key: str
    vertex_project_id: str
    vertex_location: str
    pinecone_api_key: str
    pinecone_index_name: str
    redis_url: str
    spring_callback_url: str
    internal_service_token: str
    gcs_bucket_name: str

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
EOF

cat << 'EOF' > server/src/main/resources/application.yml
spring:
  profiles:
    active: ${SPRING_PROFILE:dev}

  datasource:
    url: jdbc:mysql://${MYSQL_HOST}:${MYSQL_PORT}/${MYSQL_DB}?useSSL=false&allowPublicKeyRetrieval=true
    username: ${MYSQL_USER}
    password: ${MYSQL_PASSWORD}
    driver-class-name: com.mysql.cj.jdbc.Driver

  jpa:
    hibernate:
      ddl-auto: validate
    database-platform: org.hibernate.dialect.MySQLDialect

  security:
    oauth2:
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}
            scope: openid,profile,email

  data:
    redis:
      host: ${REDIS_HOST}
      port: ${REDIS_PORT:6379}

jwt:
  secret: ${JWT_SECRET}
  expiration-ms: 3600000

gcs:
  bucket-name: ${GCS_BUCKET_NAME}
  project-id: ${GCS_PROJECT_ID}

internal:
  service-token: ${INTERNAL_SERVICE_TOKEN}

fastapi:
  base-url: ${FASTAPI_BASE_URL:http://weave-fastapi:8000}
EOF

cat << 'EOF' > server/.env.example
SPRING_PROFILE=dev
MYSQL_HOST=weave-mysql
MYSQL_PORT=3306
MYSQL_DB=weave_db
MYSQL_USER=weave_user
MYSQL_PASSWORD=REPLACE_WITH_DB_PASSWORD

REDIS_HOST=weave-redis
REDIS_PORT=6379

GOOGLE_CLIENT_ID=REPLACE_WITH_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=REPLACE_WITH_GOOGLE_CLIENT_SECRET

JWT_SECRET=REPLACE_WITH_256_BIT_SECRET

GCS_BUCKET_NAME=weave-dev-bucket
GCS_PROJECT_ID=REPLACE_WITH_GCP_PROJECT_ID

INTERNAL_SERVICE_TOKEN=REPLACE_WITH_SHARED_SECRET

FASTAPI_BASE_URL=http://weave-fastapi:8000
EOF

cp server/.env.example server/.env

cat << 'EOF' > fastapi/.env.example
GEMINI_API_KEY=REPLACE_WITH_GEMINI_API_KEY
VERTEX_PROJECT_ID=REPLACE_WITH_VERTEX_PROJECT_ID
VERTEX_LOCATION=us-central1
PINECONE_API_KEY=REPLACE_WITH_PINECONE_API_KEY
PINECONE_INDEX_NAME=weave-profiles
REDIS_URL=redis://weave-redis:6379/0
SPRING_CALLBACK_URL=http://weave-spring:8080
INTERNAL_SERVICE_TOKEN=REPLACE_WITH_SHARED_SECRET
GCS_BUCKET_NAME=weave-dev-bucket
EOF

cp fastapi/.env.example fastapi/.env

cat << 'EOF' > server/Dockerfile
# Stage 1 — Build
FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /app
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN ./mvnw dependency:go-offline
COPY src/ ./src/
RUN ./mvnw package -DskipTests

# Stage 2 — Runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/weave-server-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
EOF

cat << 'EOF' > fastapi/Dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install dependencies in a separate layer for cache efficiency
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

# CMD is intentionally omitted here — overridden per service in docker-compose.yaml
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
EOF

cat << 'EOF' > server/pom.xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
    <relativePath/> <!-- lookup parent from repository -->
  </parent>
  <groupId>com.weave</groupId>
  <artifactId>server</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <name>weave-server</name>
  <description>Weave Platform Backend Spring Boot API</description>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
  </dependencies>
</project>
EOF

cat << 'EOF' > server/mvnw
#!/bin/sh
# Maven Wrapper script (scaffold stub)
echo "Maven wrapper stub - would execute maven build"
EOF
chmod +x server/mvnw

cat << 'EOF' > .gitignore
# Java/Spring Boot
target/
*.jar
*.war
*.ear
*.class

# Python/FastAPI
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
share/python-wheels/
*.egg-info/
.installed.cfg
*.egg

# Virtual Environment
venv/
.venv/
ENV/
env.bak/
venv.bak/

# Environment Variables
.env
.env.*
!.env.example

# IDEs
.idea/
.vscode/
*.swp
*.swo

# OS Data
.DS_Store
Thumbs.db
EOF

echo "Scaffolding Complete."
