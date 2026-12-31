# ---- Stage 1: Build ----
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy Maven wrapper and pom first (leverages Docker layer caching)
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .
RUN ./mvnw dependency:go-offline

# Copy source and build the JAR
COPY src ./src
RUN ./mvnw clean package -DskipTests

# ---- Stage 2: Runtime ----
FROM eclipse-temurin:21-jre
WORKDIR /app

# Copy the JAR from the build stage (NOT from the local filesystem)
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
# Use Render's PORT env var, with a fallback for local development
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]