# Gunakan image Node.js versi LTS terbaru
FROM node:18-alpine

# Set direktori kerja di dalam container
WORKDIR /usr/src/app

# Copy file package.json dan package-lock.json (jika ada)
COPY package*.json ./

# Install dependensi
RUN npm install

# Copy seluruh kode aplikasi ke dalam container
COPY . .

# Buat direktori uploads jika belum ada (jika nanti menambahkan upload file)
RUN mkdir -p uploads

# Ekspor port aplikasi
EXPOSE 3000

# Perintah untuk menjalankan aplikasi
CMD [ "npm", "start" ]