# ---- Stage 1: Build ----
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy Maven wrapper and pom first (leverages Docker layer caching)
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .

# 🔑 Grant execute permission to the Maven wrapper script
RUN chmod +x mvnw

# Pre-download dependencies (cached if pom.xml hasn't changed)
RUN ./mvnw dependency:go-offline

# Copy source and build the JAR
COPY src ./src
RUN ./mvnw clean package -DskipTests

# ---- Stage 2: Runtime ----
FROM eclipse-temurin:21-jre
WORKDIR /app

# Copy the JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]