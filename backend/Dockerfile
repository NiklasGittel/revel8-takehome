# Gradle version matches gradle/wrapper/gradle-wrapper.properties (9.9.2),
# JDK matches the toolchain in build.gradle (27). The -alpine variant because
# the plain 9.9.2-jdk27 tag has no linux/arm64 build (Apple Silicon).
FROM gradle:9.9.2-jdk27-alpine AS builder

WORKDIR /app

COPY build.gradle settings.gradle ./
COPY gradle ./gradle
COPY src ./src

# bootJar, not build: `build` also produces backend-*-plain.jar, and the COPY
# below would then match two files and fail.
RUN gradle bootJar --no-daemon

FROM eclipse-temurin:27-jre

WORKDIR /app

COPY --from=builder /app/build/libs/backend-*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
