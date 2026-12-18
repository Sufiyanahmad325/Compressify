# Compressify

Compressify is a full-stack web application for compressing images and PDF files.

- The React frontend supports JPG, PNG, and WebP image uploads and PDF uploads.
- The Node.js/Express backend compresses images with Sharp and stores image/compression and contact data in MongoDB.
- The Django/Python backend compresses PDF embedded images with PyMuPDF and returns a downloadable PDF.

## Features

### Image Compression

- Upload JPG, PNG, or WebP images
- Preview the selected image
- Choose 20 KB, 50 KB, 100 KB, 200 KB, or 500 KB presets
- Enter a custom target size
- Automatically adjust WebP quality and dimensions
- Download the compressed image
- Store compression information in MongoDB
- Automatically remove temporary uploads

### PDF Compression

- Upload PDF files from the React interface
- Validate file type and the PDF signature
- Limit uploads to 20 MB
- Compress embedded PDF images using PyMuPDF
- Download a file named `compressed_<original-name>.pdf`
- Automatically remove temporary original and compressed files

### Other Features

- Dedicated image and PDF compressor pages
- Contact form backed by MongoDB
- Redux Toolkit state management
- Responsive Tailwind CSS interface
- CORS configuration for local and deployed frontends

## Tech Stack

### Frontend

- React 19
- Vite
- React Router DOM
- Redux Toolkit
- Axios
- Tailwind CSS 4

### Image Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- Multer
- Sharp
- dotenv and CORS

### PDF Backend

- Python
- Django
- Django REST-style file response endpoint
- django-cors-headers
- PyMuPDF
- SQLite

## Project Structure

```text
image-compressor/
├── README.md
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── components/
│       ├── pages/
│       └── redux/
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
│       └── routes/
└── backend_pdf_python/
    ├── manage.py
    ├── requirements.txt
    ├── db.sqlite3
    ├── config/
    └── pdf_compressor/
```

## Requirements

- Node.js 18 or later
- npm
- MongoDB local instance or MongoDB Atlas
- Python 3.11 or later
- pip

## Environment Variables

### Node.js Backend

Create `backend/.env`:

```env
PORT=8001
MONGODB_URL=mongodb://127.0.0.1:27017/compressify
```

For MongoDB Atlas:

```env
PORT=8001
MONGODB_URL=your_mongodb_atlas_connection_string
```

### Django Backend

Create `backend_pdf_python/.env`:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
```

## Installation

Open three terminals for local development.

### 1. Install frontend dependencies

```bash
cd frontend
npm install
```

### 2. Install image backend dependencies

```bash
cd backend
npm install
```

### 3. Install PDF backend dependencies

```bash
cd backend_pdf_python
python -m venv .venv
```

Activate the virtual environment:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Running the Project Locally

### Start the Node.js image backend

```bash
cd backend
npm run dev
```

Default URL:

```text
http://localhost:8001
```

### Start the Django PDF backend

```bash
cd backend_pdf_python
python manage.py runserver
```

Default URL:

```text
http://127.0.0.1:8000
```

### Start the React frontend

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

### Image Compression

```http
POST /api/compress
```

Send `multipart/form-data` with:

| Field | Type | Description |
|---|---|---|
| `image` | File | JPG, PNG, or WebP image, maximum 10 MB |
| `targetSize` | Number | Desired compressed size in KB |

Example:

```text
POST http://localhost:8001/api/compress
```

The response is the compressed WebP image. It may include these headers:

- `X-Original-Size`
- `X-Compressed-Size`
- `X-Target-Size`
- `X-Target-Achieved`

### PDF Compression

```http
POST /api/pdf/compress/
```

Send `multipart/form-data` with:

| Field | Type | Description |
|---|---|---|
| `pdf` | File | PDF file, maximum 20 MB |

Example:

```text
POST http://127.0.0.1:8000/api/pdf/compress/
```

The response is a downloadable compressed PDF file.

### Contact Form

```http
POST /api/contact
```

Example JSON body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Website feedback",
  "message": "The application works great!"
}
```

## How Image Compression Works

1. Multer receives and validates the uploaded image.
2. Sharp reads the image metadata.
3. The image is converted to WebP format.
4. Quality is reduced progressively to reach the target size.
5. Dimensions are reduced if quality adjustment is insufficient.
6. The compressed image is sent to the browser.
7. The temporary upload is removed.
8. Compression details are stored in MongoDB.

## How PDF Compression Works

1. Django validates the POST request and required `pdf` field.
2. The extension, signature, and 20 MB size limit are checked.
3. The PDF is saved temporarily.
4. PyMuPDF opens the document and rewrites embedded images.
5. Lossy/lossless, grayscale, and color image settings are applied.
6. The compressed PDF is saved with garbage collection and deflate compression.
7. Django returns the result as a file attachment.
8. The temporary original and compressed files are removed after the response closes.

## Database Models

### Image Compression

Stores original size, compressed size, original format, target size, compression status, and timestamps.

### Contact

Stores name, email, subject, message, read status, and timestamps.

## Available Frontend Scripts

Run these inside `frontend`:

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run lint      # Run Oxlint checks
npm run preview   # Preview production build
```

## Available Backend Scripts

### Node.js

```bash
cd backend
npm run dev       # Start with Nodemon
npm start         # Start normally
```

### Django

```bash
cd backend_pdf_python
python manage.py runserver
python manage.py migrate
python manage.py createsuperuser
```

## Limitations

- Image compression output is always WebP.
- Tiny target image sizes may not be reachable due to minimum dimensions or format constraints.
- PDF compression may not significantly reduce PDFs that contain only text or already-optimized images.
- Uploaded PDF size is limited to 20 MB.
- Uploaded image size is limited to 10 MB.
- Frontend and backend URLs must be updated consistently for non-local deployments.

## License

ISC

## Author

SUFIYAN AHMAD
