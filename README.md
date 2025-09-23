# Product CRUD Application

A full-stack application for managing products with a Node.js backend and React.js frontend.

## Features

- ✅ **Create** new products
- ✅ **Read** all products with search and sorting
- ✅ **Update** existing products
- ✅ **Delete** products
- 🎨 Modern, responsive UI
- 🔍 Search functionality
- 📊 Product statistics
- 📱 Mobile-friendly design

## Project Structure

```
API-CRUD/
├── index.js                 # Backend server
├── models/
│   └── product.model.js     # Product schema
├── routes/
│   └── products.route.js    # Product routes (unused)
├── products.json            # Product data storage
├── frontend/                # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   └── styles/          # CSS files
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (for production) or use JSON file storage

## Installation & Setup

### 1. Backend Setup

```bash
# Navigate to the main project directory
cd API-CRUD

# Install backend dependencies
npm install

# Start the backend server
npm run dev
# or
npm run server
```

The backend will run on `http://localhost:3000`

### 2. Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install frontend dependencies
npm install

# Start the React development server
npm start
```

The frontend will run on `http://localhost:3001`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

## Usage

1. **Start both servers** (backend on port 3000, frontend on port 3001)
2. **Open your browser** and go to `http://localhost:3001`
3. **Add products** using the "Add New Product" button
4. **Search products** using the search bar
5. **Sort products** by name, price, or quantity
6. **Edit products** by clicking the edit button on any product card
7. **Delete products** by clicking the delete button (with confirmation)

## Product Data Structure

```json
{
  "id": "1",
  "name": "Product Name",
  "price": 29.99,
  "quantity": 10,
  "image": "https://example.com/image.jpg",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JSON file storage (fallback)

### Frontend
- React.js
- Axios (for API calls)
- CSS3 (custom styling)
- Responsive design

## Development Notes

- The backend uses both MongoDB and JSON file storage
- CORS is configured to allow frontend communication
- The frontend includes form validation and error handling
- All components are responsive and mobile-friendly
- The UI includes loading states and error messages

## Troubleshooting

### Common Issues

1. **CORS Error**: Make sure the backend is running on port 3000
2. **API Connection Failed**: Check if the backend server is running
3. **Port Already in Use**: Change the port in the respective package.json files

### Backend Issues
- Check MongoDB connection string in `index.js`
- Ensure all required dependencies are installed
- Check console for error messages

### Frontend Issues
- Clear browser cache and reload
- Check browser console for errors
- Ensure all npm packages are installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
