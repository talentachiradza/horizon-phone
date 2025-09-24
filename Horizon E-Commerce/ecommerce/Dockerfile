# Stage 1: Build the Spring Boot application
FROM gradle:jdk17-alpine AS builder
WORKDIR /app
COPY build.gradle settings.gradle ./
COPY src ./src
RUN gradle bootJar

# Stage 2: Create the final image
FROM openjdk:17-jre-slim-buster
WORKDIR /app
COPY --from=builder /app/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]