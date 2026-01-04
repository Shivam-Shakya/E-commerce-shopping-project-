import React from 'react'
import './App.css';
import Component from './Component/Component';
import ProductPage from './Pages/Product_Page/Product_Page';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayOut from './Pages/AppLayOut';
import Trending from './Pages/Trending';
import Offers from './Pages/Offers';
import Cart from './Pages/Cart';
import SearchResults from './Pages/SearchResults';
import ListingItemPage from './Pages/Product_Page/Filter_Page/Listing_Item/ListingItemPage';
import ReviewAll from './Pages/ReviewAll';

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayOut />,
      children: [
        {
          path: '/',
          element: <Component />
        },
        {
          path: '/listing',
          element: <ProductPage />
        },
        {
          path: '/trending',
          element: <Trending />
        },
        {
          path: '/offers',
          element: <Offers />
        },
        {
          path: '/cart',
          element: <Cart />
        },
        {
          path: '/search',
          element: <SearchResults />
        },
        {
          path: '/product/:id',
          element: <ListingItemPage />
        },
        {
          path: '/review',
          element: <ReviewAll />
        }
      ]
    },

  ])
  return <RouterProvider router={router} />
}

export default App