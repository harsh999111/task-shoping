import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ShopPage from './pages/ShopPage.jsx'
import ProductPreviewPage from './pages/ProductPreviewPage.jsx'
import CartPage from './pages/CartPage.jsx'
import { store } from './store/store.js'
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<ShopPage />} />
            <Route path='shop' element={<ShopPage />} />
            <Route path='product/:productId' element={<ProductPreviewPage />} />
            <Route path='cart' element={<CartPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
