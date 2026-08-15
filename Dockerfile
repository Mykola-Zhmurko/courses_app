# Wir verwenden das offizielle Node.js Image als Basis.
# Alpine ist eine sehr leichte Linux-Distribution, was das Image klein hält.
FROM node:23-alpine

# Wir setzen das Arbeitsverzeichnis im Container auf /CoursesApp.
# Alle nachfolgenden Befehle werden in diesem Verzeichnis ausgeführt.
WORKDIR /app

# Wir kopieren package.json und package-lock.json zuerst.
# Dies nutzt den Docker-Cache optimal: Wenn sich die Abhängigkeiten nicht ändern,
# muss 'npm install' nicht neu ausgeführt werden.
COPY package*.json ./

# Wir installieren die Abhängigkeiten.
RUN npm install

# Jetzt kopieren wir den restlichen Quellcode der Anwendung in den Container.
COPY . .

# Wir setzen die Umgebungsvariable PORT auf 3000.
# Das ist der Port, auf dem unsere Express-App standardmäßig hören wird (siehe index.js).
ENV PORT=3000

# Wir dokumentieren, dass der Container auf Port 3000 lauscht.
EXPOSE 3000

# Der Befehl, der ausgeführt wird, wenn der Container gestartet wird.
CMD ["npm", "start"]