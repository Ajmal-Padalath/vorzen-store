# Vorzen - Modern Performance Apparel E-Commerce

A futuristic e-commerce website for a clothing brand focused on hoodies and t-shirts with a gym and biking theme, built with React JS.

## Features

- **Modern Futuristic Design**: Dark theme with neon accents (cyan and magenta)
- **Product Catalog**: Browse hoodies and t-shirts with filtering options
- **Product Detail Pages**: View detailed product information with color and size selection
- **Shopping Cart**: Add items to cart, adjust quantities, and view order summary
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Powered by Framer Motion for seamless interactions
- **Context API**: State management for shopping cart functionality

## Tech Stack

- **React 18**: UI library
- **Vite**: Build tool and development server
- **React Router**: Client-side routing
- **Styled Components**: CSS-in-JS styling
- **Framer Motion**: Animation library
- **Google Fonts**: Orbitron and Rajdhani fonts for futuristic typography

## Project Structure

```
vorzen-store/
├── src/
│   ├── components/       # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── context/         # React Context
│   │   └── CartContext.jsx
│   ├── data/            # Mock data
│   │   └── products.js
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   └── About.jsx
│   ├── styles/          # Theme configuration
│   │   └── theme.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd vorzen-store
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Pages

- **Home**: Hero section, featured products, and features overview
- **Products**: Product catalog with category filtering
- **Product Detail**: Individual product page with color/size selection
- **Cart**: Shopping cart with quantity controls and order summary
- **About**: Company information and values

## Theme Colors

- **Primary**: Cyan (#00f0ff)
- **Secondary**: Magenta (#ff006e)
- **Accent**: Purple (#8338ec)
- **Background**: Dark (#0a0a0f)
- **Text**: Light gray (#e0e0e0)

## Customization

### Adding Products

Edit `src/data/products.js` to add or modify products. Each product should have:
- id, name, category, price, description
- image URL
- colors array
- sizes array
- featured boolean

### Modifying Theme

Edit `src/styles/theme.js` to customize colors, fonts, spacing, and other design tokens.

## Features Implementation

### Shopping Cart

The shopping cart uses React Context API for state management:
- Add items to cart
- Remove items from cart
- Update item quantities
- Calculate totals
- Persist across page navigation

### Animations

Framer Motion is used for:
- Page transitions
- Hover effects on cards
- Button interactions
- Scroll animations

## Future Enhancements

- User authentication
- Payment integration
- Order history
- Product search
- Advanced filtering
- Wishlist functionality
- Product reviews
- Multi-language support

## License

This project is created for demonstration purposes.
