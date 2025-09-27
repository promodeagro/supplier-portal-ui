# Promode Agro - Supplier Portal

A comprehensive supplier management portal built with React, TypeScript, and modern UI components.

## Features

### 🏢 Supplier Management
- Add, edit, and manage supplier information
- Track supplier ratings and performance metrics
- Manage supplier categories and payment terms
- View supplier contact details and addresses

### 📋 Purchase Order Management
- Create and manage purchase orders
- Track order status (draft, sent, confirmed, delivered, cancelled)
- Record payment information
- Download purchase orders as text files
- Manage order items with quantities and pricing

### 💰 Billing & Invoice Management
- Track invoices and billing records
- Monitor payment status (paid, partial, pending, overdue)
- Filter by payment status and method
- Download invoices as text files
- View detailed invoice breakdowns

### 📊 Dashboard
- Overview of key metrics and statistics
- Recent orders and pending payments
- Quick action buttons for common tasks
- Real-time status updates

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with custom styling
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Theme**: Dark/Light mode support

## Project Structure

```
src/
├── components/
│   ├── supplier/           # Supplier-related components
│   │   ├── SupplierManagement.tsx
│   │   ├── PurchaseOrderManagement.tsx
│   │   └── BillingManagement.tsx
│   ├── ui/                 # Reusable UI components
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── MainLayout.tsx      # Layout with navigation
│   ├── theme-provider.tsx  # Theme context provider
│   └── theme-toggle.tsx    # Theme switcher component
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── pages/                  # Page components (if needed)
├── index.css              # Global styles and design system
└── main.tsx               # Application entry point
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Design System

The application uses a modern, colorful design system with:

- **Glass morphism effects** for cards and components
- **Gradient backgrounds** and buttons
- **Smooth animations** and transitions
- **Responsive design** for all screen sizes
- **Dark/Light theme** support
- **Custom color palette** with brand colors

### Color Scheme
- **Primary**: Vibrant Blue (#3B82F6)
- **Secondary**: Electric Purple (#8B5CF6)
- **Accent**: Emerald Green (#10B981)
- **Additional**: Orange, Pink, Cyan variants

## Features in Detail

### Supplier Management
- Complete CRUD operations for suppliers
- Rating system with star display
- Status management (active, inactive, pending)
- Category-based organization
- Payment terms tracking

### Purchase Orders
- Multi-item order creation
- Calendar-based delivery date selection
- Real-time total calculations
- Status workflow management
- Payment recording functionality

### Billing System
- Invoice generation and tracking
- Payment status monitoring
- Multiple payment methods support
- Overdue payment alerts
- Detailed invoice views

### Dashboard Analytics
- Key performance indicators
- Recent activity feeds
- Quick action shortcuts
- Visual status indicators

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and tests
5. Submit a pull request

## License

This project is proprietary software for Promode Agro Farms.
