# Use the lightweight Nginx image from Docker Hub to serve static files
FROM nginx:alpine

# Copy all the static website files to the default Nginx html directory
COPY . /usr/share/nginx/html

# Expose port 80 so it can be accessed externally
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
