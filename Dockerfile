# Use Node 18 (Debian-based) for better compatibility with crypto
FROM node:18-bullseye

# Install OpenSSL for crypto support
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install --silent

# Copy all source code
COPY . .
 
# Build the app
RUN npm run build

# Expose the port your NestJS app uses
EXPOSE 3000

# Start the app
CMD ["node", "dist/main.js"]
