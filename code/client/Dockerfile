# Use the official Node.js 14 Alpine image as the base image for the build stage
FROM node:14-alpine as build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy the entire application source code to the container's working directory
COPY . .

# Build the React application
RUN npm run build

# Use the official nginx Alpine image as the base image for the final stage
FROM nginx:alpine

# Copy custom NGINX configuration file to the container
COPY nginx.conf /etc/nginx/nginx.conf

# Copy the built React app from the previous stage to nginx's HTML directory
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80 to allow external access to the nginx server
EXPOSE 80

# Start nginx server with the specified configuration
CMD ["nginx", "-g", "daemon off;"]