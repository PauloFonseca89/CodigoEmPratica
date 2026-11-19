FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends openjdk-21-jdk-headless maven python3 sqlite3 curl iproute2 git ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /work
COPY pom.xml /opt/project/pom.xml
RUN cd /opt/project && mkdir -p src/test/java && printf 'import org.junit.jupiter.api.Test; public class PreparacaoTest { @Test void preparado(){} }' > src/test/java/PreparacaoTest.java && mvn -B -Dmaven.repo.local=/opt/m2 test dependency:go-offline && rm -rf target src
USER 10001:10001
