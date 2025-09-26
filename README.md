# CSV Processor - Full-Stack Application

A modern full-stack web application for uploading, processing, and managing CSV product data with real-time currency conversion capabilities.

## 🚀 Features

- **CSV File Upload**: Upload and process CSV files containing product data
- **Real-time Processing**: Live progress tracking with Server-Sent Events (SSE)
- **Currency Conversion**: Automatic currency conversion using real-time exchange rates
- **Data Management**: Store and retrieve processed product data with filtering and sorting
- **Scalable Architecture**: Built to handle large CSV files (200k+ rows)
- **Modern UI**: Responsive React interface with Tailwind CSS and shadcn/ui components

## 🏗️ Architecture

This is a monorepo containing two main applications:

### Backend (`csv-processor-server`)

- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Cache**: Redis for performance optimization
- **Queue Processing**: Bull Queue for background CSV processing
- **API Documentation**: Swagger/OpenAPI
- **Real-time Updates**: Server-Sent Events (SSE)

### Frontend (`csv-processor-client`)

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: TanStack Query (React Query)
- **Data Tables**: TanStack Table

## 🛠️ Technology Stack

### Backend Technologies

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Redis
- Bull Queue
- Swagger
- Joi Validation
- Multer (file uploads)

### Frontend Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- TanStack Query
- TanStack Table
- Axios
- React Hook Form

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- Redis
- npm or yarn

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd csv-processor-monorepo
```

### 2. Backend Setup

```bash
cd csv-processor-server

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database and Redis configurations

# Start PostgreSQL and Redis (using Docker Compose)
docker-compose up -d

# Run database migrations
npm run db:migrate

# Start the development server
npm run start:dev
```

The backend will be available at `http://localhost:3000`

### 3. Frontend Setup

```bash
cd csv-processor-client

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Configure API endpoint if needed

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📊 API Endpoints

### Products

- `POST /products/upload` - Upload CSV file for processing
- `GET /products` - Retrieve products with filtering and sorting
- `GET /products/:id` - Get specific product details

### Server-Sent Events

- `GET /sse/processing-events` - Real-time processing updates

### API Documentation

Visit `http://localhost:3000/api` for interactive Swagger documentation.

## 📁 Project Structure

```
├── csv-processor-server/          # Backend NestJS application
│   ├── src/
│   │   ├── product/              # Product module (controllers, services, entities)
│   │   ├── database/             # Database configuration and migrations
│   │   ├── currency/             # Currency conversion service
│   │   ├── redis/                # Redis cache configuration
│   │   ├── sse/                  # Server-Sent Events module
│   │   └── shared/               # Shared utilities and pipes
│   ├── test/                     # E2E tests
│   └── uploads/                  # File upload directory
│
├── csv-processor-client/          # Frontend React application
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/                # Page components
│   │   ├── hooks/                # Custom React hooks
│   │   ├── services/             # API service layer
│   │   └── lib/                  # Utility functions
│   └── public/                   # Static assets
│
└── data.csv                      # Sample CSV file for testing
```

## 🔧 Development

### Running Tests

**Backend:**

```bash
cd csv-processor-server
npm run test          # Unit tests
npm run test:e2e       # End-to-end tests
npm run test:cov       # Coverage report
```

**Frontend:**

```bash
cd csv-processor-client
npm run lint           # ESLint
```

### Building for Production

**Backend:**

```bash
cd csv-processor-server
npm run build
npm run start:prod
```

**Frontend:**

```bash
cd csv-processor-client
npm run build
npm run preview
```

## 🌟 Key Features Explained

### CSV Processing

- Supports large files with background processing
- Real-time progress updates via SSE
- Validation of required product fields
- Error handling and reporting

### Currency Conversion

- Integration with exchange rate API
- Multiple currency support (5+ currencies)
- Historical rate storage
- Real-time conversion calculations

### Data Management

- Advanced filtering and sorting capabilities
- Pagination for large datasets
- Search functionality
- Export capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Backend API Documentation](http://localhost:3000/api)
- [Frontend Application](http://localhost:5173)
