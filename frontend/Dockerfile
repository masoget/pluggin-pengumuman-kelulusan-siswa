# Gunakan image Node.js untuk membangun aplikasi
FROM node:18-alpine

# Set direktori kerja
WORKDIR /app

# Copy package.json dan package-lock.json
COPY package*.json ./

# Install dependensi
RUN npm install

# Copy seluruh kode sumber
COPY . .

# Build aplikasi untuk produksi
RUN npm run build

# Ganti image dengan nginx
FROM nginx:alpine

# Copy build hasil dari stage sebelumnya ke direktori root web server
COPY --from=0 /app/build /usr/share/nginx/html

# Copy konfigurasi nginx kustom
COPY nginx.conf /etc/nginx/nginx.conf

# Ekspor port
EXPOSE 3000

# Jalankan nginx
CMD ["nginx", "-g", "daemon off;"]