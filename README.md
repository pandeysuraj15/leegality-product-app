## Setup Instructions

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or above recommended)
- npm

### Clone the Repository

git clone <your-github-repository-url>
Navigate to Project Directory
cd leegality-product-assessment
Install Dependencies
npm install
Run Development Server
npm run dev

The application will start locally:

http://localhost:5173
Build for Production

To create a production build:

npm run build
Preview Production Build
npm run preview
Environment Setup

No environment variables are required for this project.

The application uses the public DummyJSON API:

https://dummyjson.com/products

## Assumptions Made

- DummyJSON API is used as the product data source as provided in the assessment.
- Client-side filtering is implemented because the API supports fetching products and the requirements allow client-side filtering.
- Pagination is handled on the frontend using fetched product data.
- Authentication, user accounts, checkout, and payment flow are outside the scope of this assessment.
- Cart functionality is not implemented because it was not part of the requirements.
- The application assumes API responses follow the expected DummyJSON structure.

## Architectural Decisions

### Component Based Architecture

The application follows a reusable component-based structure.

The UI is divided into independent components:

- Header
- Filters
- Product Card
- Pagination
- Product Detail

This approach improves:

- Code reusability
- Maintainability
- Separation of concerns

### API Layer Separation

All API calls are separated into a dedicated API layer.

Example:

src/api/productApi.js

Components only handle UI logic and consume API functions, keeping the code clean and easier to maintain.

### State Management Approach

React hooks are used for managing application state:

- useState for local state management
- useEffect for API calls and side effects
- useSearchParams for maintaining filter state in URL

### Filter Persistence

Selected filters are stored in URL query parameters.

Example:

/?category=beauty&minPrice=10&maxPrice=500

This allows users to navigate to the product detail page and return without losing their selected filters.

### Reusable UI Design

Common UI patterns are created as reusable components to avoid duplicate code and improve scalability.

## Improvements If Given More Time

### Performance Improvements

- Add API caching
- Optimize images
- Add lazy loading for product images
- Improve rendering performance using memoization

### State Management

For a larger application, I would introduce:

- Redux Toolkit
- Zustand
- Context API

to manage global application state.

### Testing

Add automated testing using:

- Jest
- React Testing Library

### User Experience Improvements

- Add skeleton loaders instead of simple loading text
- Add better empty states
- Add animations and transitions
- Improve accessibility support

### Additional Features

- Product sorting (price/rating)
- Wishlist feature
- Shopping cart
- Checkout flow
- User authentication

## Author

Suraj Pandey

Frontend Developer
