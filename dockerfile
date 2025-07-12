# Stage 1: Build React app
FROM node:16.15.0 AS build

WORKDIR /app

COPY ./frontend .

RUN npm install
RUN npm run build

# Stage 2: Set up Node.js server
FROM node:16.15.0 

WORKDIR /app

COPY ./backend .
RUN npm install

# Copy the built React app from the first stage to the backend public folder
COPY --from=build /app/build ./public

EXPOSE 5000

CMD ["npm","run", "serve"]
