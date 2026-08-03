# Build stage
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn clean package -DskipTests

# Production stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
# Copy the built jar file
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
# Adding JVM memory limits to prevent Out-Of-Memory (OOM) crashes on Render's 512MB Free Tier
ENTRYPOINT ["java", "-Xmx256m", "-Xms256m", "-XX:MaxMetaspaceSize=128m", "-jar", "app.jar"]
