# ROBUST

**A React + TypeScript E-commerce Application**

ROBUST is a frontend e-commerce application built with React and TypeScript. It allows users to browse products, search by name, and narrow product listings using category, price, and keyword filters.

The application uses the DummyJSON API for product data and React Context API to manage filter states across components.

## Features

- Product listing with data fetched from an external API
- Search products by title
- Filter products by category
- Set minimum and maximum price ranges
- Filter products using keywords
- Sort products by price
- Paginated product listings
- Shared filter state using React Context API

## Tech Stack

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **State Management:** React Context API
- **Icons:** Lucide React
- **API:** DummyJSON
- **Build Tool:** Vite

## Project Structure

```text
ROBUST/
├── public/
├── src/
│   ├── components/
│   │   ├── FilterContext.tsx
│   │   ├── Sidebar.tsx
│   │   └── MainContent.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/AkalpyaKhare/ROBUST.git
   ```

2. Navigate to the project directory:

   ```bash
   cd ROBUST
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## API Reference

Product data is provided by [DummyJSON](https://dummyjson.com/docs/products).

```text
https://dummyjson.com/products
```

## Current Scope

ROBUST currently focuses on frontend product discovery, filtering, and state management. Backend services, authentication, and checkout functionality are outside the current implementation scope.

## Author

**Akalpya Khare**

[GitHub](https://github.com/AkalpyaKhare)
