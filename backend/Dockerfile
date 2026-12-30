# Node.js 20 ka lightweight Linux version use kar rahe hain
FROM node:20-alpine

# Container ke andar /app folder banayenge
WORKDIR /app

# Pehle sirf package.json files copy karenge (taaki build fast rahe)
COPY package*.json ./

# Sirf production dependencies install karenge
RUN npm ci --only=production

# Ab baaki saara backend code copy karenge
COPY . .

# Agar app mein file/image upload feature hai toh folder bana rahe hain
RUN mkdir -p uploads

# Backend port 5000 par chalega
EXPOSE 5000

# Container start hone par yeh command chalegi
CMD ["node", "server.js"]
