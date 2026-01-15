## ⚙️ Cài đặt và chạy project

### 1️⃣ Backend

1.Vào thư mục backend-shop
   cd backend-shop
2.Tạo file .env và thêm các biến môi trường cần thiết:
    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    CLOUDINARY_CLOUD_NAME=...
    CLOUDINARY_API_KEY=...
    CLOUDINARY_API_SECRET=...

3.Chạy server
    npm run dev

### 2️⃣Frontkend

1.Vào thư mục Shop/project1
   cd Shop/project1
2.Tạo file .env và thêm các biến môi trường cần thiết:
   VITE_URL_BACKEND=http://localhost:5000/


3.Chạy server
    npm run dev
