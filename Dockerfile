FROM node:18-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:18-alpine

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json

COPY --from=builder /usr/src/app/public ./public

ENV MONGO_URL=mongodb://mongo:27017
ENV MONGO_DATABASE_NAME=pnp
ENV NEXTAUTH_SECRET=my_scret
ENV NEXT_PUBLIC_BACKEND_URL=http://3.84.111.233:5000
ENV BASE_URI=http://3.84.111.233:5000

EXPOSE 3000

CMD ["npm", "start"]
