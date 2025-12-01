# AtconCMS

A lightweight Content Management System built with Next.js for managing PostgreSQL database content through a simple web interface.

## Features

- 📊 View and manage database tables
- 🔄 CRUD operations (Create, Read, Update, Delete)
- 🎨 Simple and intuitive UI
- 🔐 Environment-based configuration
- 🚀 Built with Next.js for optimal performance

## Prerequisites

- Node.js 18.0.0 or higher
- PostgreSQL database
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd AtconCMS
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.local` and update with your database credentials
   - See `.env.local` for required variables

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Configuration

Edit `.env.local` with your database configuration:

```env
DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=your_database_name
DB_PASSWORD=your_database_password
DB_PORT=5432
DB_SSL=false
```

## Project Structure

```
AtconCMS/
├─ .vscode/           # VS Code settings
├─ node_modules/      # Dependencies
├─ public/            # Static assets
│  └─ favicon.ico
├─ pages/             # Next.js pages
│  ├─ api/
│  │  └─ [table].js   # Dynamic API routes for tables
│  └─ index.js        # Main page
├─ .env.local         # Environment variables
├─ .gitignore         # Git ignore rules
├─ package.json       # Project dependencies
├─ next.config.js     # Next.js configuration
└─ README.md          # This file
```

## API Routes

### GET `/api/[table]`
Fetch all records from a table

### POST `/api/[table]`
Insert a new record into a table

### PUT `/api/[table]`
Update an existing record (requires `id` field)

### DELETE `/api/[table]`
Delete a record (requires `id` field)

## Security

- Table names are validated to prevent SQL injection
- Use environment variables for sensitive data
- Never commit `.env.local` to version control

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
