# Use Node.js LTS image
FROM node:20

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and install dependencies
COPY package.json ./
RUN npm install

# Copy backend code
COPY . .

# Expose backend port
EXPOSE 3000

# Start the backend
CMD ["npm", "start"]
