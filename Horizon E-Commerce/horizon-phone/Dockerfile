# Stage 1: Build the React application
FROM node:lts-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Serve the built application with a lightweight Node.js server
FROM node:lts-alpine

WORKDIR /app

# Copy the build output from the previous stage
COPY --from=build /app/build ./build

# Install a simple static file server, like 'serve'
RUN npm install -g serve

# Expose the port where the application will be served
EXPOSE 3000

# Command to start the application using 'serve'
CMD ["serve", "-s", "build", "-l", "3000"]