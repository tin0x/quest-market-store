import AuthLayout from '@app/layouts/AuthLayout.tsx';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/router/ProtectedOnlyPublic';
import ProtectedRoute from '@app/router/ProtectedRoute.tsx';
import { AboutPage } from '@pages/about-page';
import { BrowsePage } from '@pages/browse-page';
import { CartPage } from '@pages/cart-page';
import { CheckoutPage } from '@pages/checkout-page';
import { ErrorBoundaryPage } from '@pages/error-boundary-page';
import { HomePage } from '@pages/home-page';
import { InvalidPathPage } from '@pages/invalid-path-page';
import { LoginPage } from '@pages/login-page';
import { OrderConfirmationPage } from '@pages/order-confirmation-page';
import { ProductDetailsPage } from '@pages/product-details-page';
import { ProfilePage } from '@pages/profile-page';
import { RegisterPage } from '@pages/register-page';
import { MyAccountWidget } from '@widgets/my-account-widget';
import { OrderDetailsWidget } from '@widgets/order-details-widget';
import { PersonalInformationWidget } from '@widgets/personal-information-widget';
import { WishlistWidget } from '@widgets/wishlist-widget';
import { createBrowserRouter } from 'react-router-dom';

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorBoundaryPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'profile',
            element: <ProfilePage />,
            children: [
              {
                path: 'my-account',
                element: <MyAccountWidget />,
              },
              {
                path: 'personal-information',
                element: <PersonalInformationWidget />,
              },
              {
                path: 'my-orders',
                element: <OrderDetailsWidget />,
              },
              {
                path: 'wishlist',
                element: <WishlistWidget />,
              },
            ],
          },
          {
            path: 'cart',
            element: <CartPage />,
          },
          {
            path: 'checkout',
            element: <CheckoutPage />,
          },
          {
            path: 'order-confirmation/:id',
            element: <OrderConfirmationPage />,
          },
        ],
      },
      {
        path: 'browse',
        element: <BrowsePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'game/:id',
        element: <ProductDetailsPage />,
      },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <ErrorBoundaryPage />,
    children: [
      {
        element: <ProtectedOnlyPublic />,
        children: [
          {
            path: '/register',
            element: <RegisterPage />,
          },
          {
            path: '/login',
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <InvalidPathPage />,
  },
]);

export default routes;
