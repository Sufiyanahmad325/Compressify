# Compressify

Compressify is a full-stack image compression web application. Users can upload JPG, PNG, or WebP images, select a target size, and download the optimized WebP result.

## Features

- Upload JPG, PNG, and WebP images
- Preview the selected image before compression
- Choose preset target sizes: 20 KB, 50 KB, 100 KB, 200 KB, or 500 KB
- Enter a custom target size in KB
- Automatically reduce image quality and dimensions to reach the target size
- Download compressed images as WebP files
- Contact form with MongoDB storage
- Responsive interface for desktop and mobile devices
- Compression details stored in MongoDB
- Automatic removal of temporary uploaded files

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router DOM 7
- Axios
- Tailwind CSS 4

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose 9
- Multer 2
- Sharp 0.35
- dotenv
- CORS
- cookie-parser

## Project Structure

```text
image-compressor/
├── backend/
│   ├── app.js
│   ├── index.js
│   ├── package.json
│   ├── uploads/
│   └── src/
│       ├── controllers/
│       ├── DB/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── components/
        └── pages/
```

## Requirements

Make sure these tools are installed:

- Node.js 18 or later
- npm
- MongoDB local instance or MongoDB Atlas

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=8001
MONGODB_URL=mongodb://127.0.0.1:27017/compressify
```

For MongoDB Atlas, use an Atlas connection string instead:

```env
MONGODB_URL=your_mongodb_atlas_connection_string
```

## Installation

Open a terminal in the project root directory.

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Running the Project

Run the backend and frontend in separate terminals.

### Start the backend

```bash
cd backend
npm run dev
```

The backend runs on:

```text
http://localhost:8001
```

### Start the frontend

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

### Compression

```http
POST /api/compress
```

Send a `multipart/form-data` request containing:

| Field | Type | Description |
|---|---|---|
| `image` | File | JPG, PNG, or WebP image; maximum size 10 MB |
| `targetSize` | Number | Desired output size in KB |

Example:

```text
POST http://localhost:8001/api/compress
```

The API returns the compressed image as binary data with these response headers:

- `X-Original-Size`
- `X-Compressed-Size`
- `X-Target-Size`
- `X-Target-Achieved`

### Contact

```http
POST /api/contact
```

Send a JSON request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Website feedback",
  "message": "The application works great!"
}
```

Success response:

```json
{
  "success": true,
  "message": "Contact information saved successfully"
}
```

## How Compression Works

1. Multer receives the uploaded image and validates its format and size.
2. Sharp reads the image metadata.
3. Sharp converts the image to WebP format.
4. WebP quality is reduced from 80 to a minimum of 20.
5. If the target size is still not reached, image dimensions are reduced.
6. The compressed image is sent to the browser.
7. The temporary uploaded file is deleted.
8. Compression information is stored in MongoDB.

## Database Models

### Compression

Stores:

- Original size
- Compressed size
- Original image format
- Target size
- Compression status
- Creation and update timestamps

### Contact

Stores:

- Name
- Email
- Subject
- Message
- Read status
- Creation and update timestamps

## Available Frontend Scripts

Inside the `frontend` directory:

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run lint      # Run lint checks
npm run preview   # Preview production build
```

## Available Backend Script

Inside the `backend` directory:

```bash
npm run dev       # Start server with Nodemon
```

## Limitations

- Compression output is always returned as WebP.
- The backend URL is currently configured for local development.
- A minimum dimension limit may prevent very small target sizes from being reached exactly.
- Maximum upload size is 10 MB.

## License

ISC

## Author

SUFIYAN AHMAD
