import {
  createContext,
  useEffect,
  useState,
} from "react";

import Notification from "../../components/Notifications/Notifications.jsx";

export const StoreContext = createContext(null);
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function StoreContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [notification, setNotification] = useState(null);

// =====================================================
// NOTIFICATION
// =====================================================

const showNotification = (
  title,
  message,
  type = "success"
) => {
  setNotification({
    title,
    message,
    type,
  });
};
useEffect(() => {
  if (!notification) return;

  const timer = setTimeout(() => {
    setNotification(null);
  }, 3000);

  return () => clearTimeout(timer);
}, [notification]);


  // =====================================================
  // FETCH PRODUCTS
  // =====================================================

  const fetchProducts = async () => {
    try {
      const response = await fetch(
          `${API_URL}/api/products`
      );

      const data = await response.json();

      console.log("PRODUCTS RESPONSE:", data);

      if (data.success) {
        setProducts(data.products || []);
      } else {
        console.error(
          "Products API failed:",
          data.message
        );
      }
    } catch (error) {
      console.error(
        "Error fetching products:",
        error
      );
    }
  };

  // =====================================================
  // FETCH CART
  // =====================================================

  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems({});
      return;
    }

    try {
      const response = await fetch(
       `${API_URL}/api/cart`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      console.log("Cart response:", data);

      if (!response.ok) {
        console.error(
          "Cart fetch failed:",
          data.message
        );

        if (response.status === 401) {
          setCartItems({});
        }

        return;
      }

      if (data.success && data.cart) {
        const formattedCart = {};

        data.cart.items.forEach((item) => {
          const productId =
            item.product?._id || item.product;

          if (productId) {
            formattedCart[productId.toString()] =
              item.quantity;
          }
        });

        setCartItems(formattedCart);
      }
    } catch (error) {
      console.error(
        "Error fetching cart:",
        error
      );
    }
  };

  // =====================================================
  // LOAD USER DATA
  // =====================================================

  const loadUserData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems({});
      return;
    }

    await fetchCart();
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchProducts();
    loadUserData();
  }, []);

  // =====================================================
  // LISTEN FOR LOGIN / LOGOUT
  // =====================================================

  useEffect(() => {
    const handleAuthChange = () => {
      console.log(
        "Authentication changed. Reloading user data..."
      );

      loadUserData();
    };

    window.addEventListener(
      "authChanged",
      handleAuthChange
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        handleAuthChange
      );
    };
  }, []);

  // =====================================================
  // ADD TO CART
  // =====================================================

  const addToCart = async (itemId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      showNotification(
        "Login Required",
        "Please login to add products to cart.",
        "error"
      );
      return;
    }

    try {
      const response = await fetch(
   `${API_URL}/api/cart/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            productId: itemId,
            quantity: 1,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "Add to cart response:",
        data
      );

      if (!response.ok || !data.success) {
        showNotification(
          "Unable to Add",
          data.message ||
            "Unable to add product to cart.",
          "error"
        );
        return;
      }

      await fetchCart();

      showNotification(
        "Added to Cart ☕",
        "The coffee has been added to your cart."
      );

    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      showNotification(
        "Something went wrong",
        "We couldn't add the product to your cart.",
        "error"
      );
    }
  };

  // =====================================================
  // REMOVE FROM CART
  // =====================================================

  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      showNotification(
        "Login Required",
        "Please login first.",
        "error"
      );
      return;
    }

    try {
      const response = await fetch(
`${API_URL}/api/cart/remove/${itemId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      console.log(
        "Remove cart response:",
        data
      );

      if (!response.ok || !data.success) {
        showNotification(
          "Unable to Remove",
          data.message ||
            "Unable to remove product.",
          "error"
        );
        return;
      }

      await fetchCart();

      showNotification(
        "Removed from Cart",
        "The coffee has been removed from your cart."
      );

    } catch (error) {
      console.error(
        "Remove cart error:",
        error
      );

      showNotification(
        "Something went wrong",
        "We couldn't remove the product.",
        "error"
      );
    }
  };

  // =====================================================
  // GET CART TOTAL
  // =====================================================

  const getTotalCartAmount = () => {
    let total = 0;

    products.forEach((product) => {
      const productId =
        product._id || product.id;

      if (cartItems[productId]) {
        total +=
          Number(product.price) *
          cartItems[productId];
      }
    });

    return total;
  };

  // =====================================================
  // CONTEXT VALUE
  // =====================================================

const contextValue = {
  products,
  cartItems,
  setCartItems,

  addToCart,
  removeFromCart,

  getTotalCartAmount,

  fetchCart,
  loadUserData,

  showNotification,
};

  return (
    <StoreContext.Provider value={contextValue}>
      {children}

      <Notification
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </StoreContext.Provider>
  );
}

export default StoreContextProvider;