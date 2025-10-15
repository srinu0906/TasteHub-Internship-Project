# TasteHub React Native App

This is a React Native version of the TasteHub food ordering platform, converted from the original React web application.

## Features

- **User Authentication**: Login and Registration
- **Home Screen**: Browse categories and restaurants
- **Product Listing**: View products by category or restaurant
- **Product Details**: View product information and add to cart
- **Shopping Cart**: Manage cart items
- **Order Management**: View live orders and order history
- **User Profile**: View user information and logout

## Navigation Structure

- **Tab Navigation**: Main app navigation with Home, Orders, Cart, and Profile tabs
- **Stack Navigation**: Modal screens for Login, Register, Product List, and Product Detail

## Key Components Converted

### Screens
- `HomeScreen.js` - Main landing page with categories and restaurants
- `LoginScreen.js` - User authentication
- `RegisterScreen.js` - User registration
- `ProfileScreen.js` - User profile management
- `ProductListScreen.js` - Product listing by category/restaurant
- `ProductDetailScreen.js` - Individual product details
- `CartScreen.js` - Shopping cart management
- `OrdersScreen.js` - Order history and live orders

### Context
- `AuthContext.js` - User authentication state management

## Dependencies Added

- `@react-navigation/native` - Navigation library
- `@react-navigation/stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator
- `react-native-screens` - Native screen optimization
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture handling
- `axios` - HTTP client
- `expo-location` - Location services
- `expo-image-picker` - Image handling

## API Integration

The app connects to the same backend API as the web version:
- Base URL: `https://orderonthego-mern-stack-internship.onrender.com`

## Key Differences from Web Version

1. **Navigation**: Uses React Navigation instead of React Router
2. **Styling**: Uses StyleSheet instead of CSS
3. **Components**: Native components (View, Text, TouchableOpacity) instead of HTML elements
4. **Location**: Uses Expo Location API instead of browser geolocation
5. **Layout**: Mobile-first design with touch-friendly interfaces

## Running the App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on specific platforms:
   ```bash
   npm run android
   npm run ios
   npm run web
   ```

## Features Implemented

✅ User authentication (Login/Register)
✅ Home screen with categories and restaurants
✅ Product listing and search
✅ Product detail view with cart functionality
✅ Shopping cart management
✅ Order placement with location tracking
✅ Order history and live orders
✅ User profile management
✅ Rating system for completed orders

## Notes

- The app maintains the same API endpoints and data structure as the web version
- Location permissions are required for order placement
- The UI is optimized for mobile devices with touch interactions
- All user-related functionality has been successfully converted from React to React Native
