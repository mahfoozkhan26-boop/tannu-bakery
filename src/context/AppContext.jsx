import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const PRELOADED_CAKES = [
  {
    id: 1,
    name: "Ferrero Rocher Fudge Cake",
    category: "Chocolate",
    description: "Indulge in layers of rich chocolate sponge, loaded with hazelnut chocolate ganache, Ferrero Rocher chocolates, and toasted hazelnuts.",
    price: 38,
    image_url: "/images/chocolate_cake.png",
    weight: "1kg",
    rating: 4.9,
    reviews: 124
  },
  {
    id: 2,
    name: "Elegant Vanilla Bean Flower Cake",
    category: "Vanilla",
    description: "A fluffy vanilla bean cake layered with delicious white chocolate buttercream, decorated with fresh edible chamomile flowers.",
    price: 32,
    image_url: "/images/vanilla_cake.png",
    weight: "1kg",
    rating: 4.7,
    reviews: 86
  },
  {
    id: 3,
    name: "Classic Red Velvet Dream Cake",
    category: "Red Velvet",
    description: "Layers of moist, vibrant red velvet sponge paired with signature tangy cream cheese frosting and decorated with red crumbs.",
    price: 36,
    image_url: "/images/red_velvet_cake.png",
    weight: "1kg",
    rating: 4.8,
    reviews: 95
  },
  {
    id: 4,
    name: "Traditional Cherry Black Forest Cake",
    category: "Black Forest",
    description: "A traditional German recipe featuring dark chocolate sponge, fresh kirsch-infused whipped cream, dark cherry layers, and chocolate curls.",
    price: 35,
    image_url: "/images/black_forest_cake.png",
    weight: "1kg",
    rating: 4.6,
    reviews: 78
  },
  {
    id: 5,
    name: "Glazed Summer Berry Fruit Cake",
    category: "Fruit Cake",
    description: "A refreshing treat coated in smooth vanilla cream, layered with strawberry jam and topped with a mosaic of fresh kiwi, mango, and berries.",
    price: 40,
    image_url: "/images/fruit_cake.png",
    weight: "1kg",
    rating: 4.9,
    reviews: 142
  },
  {
    id: 6,
    name: "Luxury Gold Leaf Wedding Cake",
    category: "Custom Cakes",
    description: "A spectacular three-tiered cake with detailed gold-leaf stenciling, sugar lace, and elegant handmade pink roses.",
    price: 120,
    image_url: "/images/wedding_cake.png",
    weight: "2kg",
    rating: 5.0,
    reviews: 43
  },
  {
    id: 7,
    name: "Triple Chocolate Lava Drip",
    category: "Chocolate",
    description: "A chocolate lover's absolute fantasy: dark, milk, and white chocolate layers dripping with rich dark chocolate fudge glaze.",
    price: 39,
    image_url: "/images/chocolate_cake.png",
    weight: "1kg",
    rating: 4.8,
    reviews: 110
  },
  {
    id: 8,
    name: "Salted Caramel Vanilla Spark",
    category: "Vanilla",
    description: "Moist vanilla bean sponge layered with home-style cooked salted caramel syrup and topped with toasted pecans and cream waves.",
    price: 34,
    image_url: "/images/vanilla_cake.png",
    weight: "1kg",
    rating: 4.7,
    reviews: 64
  },
  {
    id: 9,
    name: "Mango Delight Glazed Crown",
    category: "Fruit Cake",
    description: "Sweet mango sponge cake topped with luxurious mango pulp glaze, fresh organic mango slices, and white chocolate leaves.",
    price: 37,
    image_url: "/images/fruit_cake.png",
    weight: "1kg",
    rating: 4.8,
    reviews: 82
  }
];

export const AppProvider = ({ children }) => {
  // Navigation Routing State
  const [currentPage, setCurrentPage] = useState('home');
  const [activeCakeId, setActiveCakeId] = useState(null);
  const [activeOrderId, setActiveOrderId] = useState(null);

  // Core Data State (Cakes, Orders)
  const [cakes, setCakes] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_list');
    return saved ? JSON.parse(saved) : PRELOADED_CAKES;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // User States (Auth, Cart, Wishlist)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // UI state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sweet_cakes_theme');
    return saved ? saved : 'light';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Persistence
  useEffect(() => {
    localStorage.setItem('sweet_cakes_list', JSON.stringify(cakes));
  }, [cakes]);

  useEffect(() => {
    localStorage.setItem('sweet_cakes_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sweet_cakes_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sweet_cakes_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sweet_cakes_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('sweet_cakes_theme', theme);
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Routing Helpers
  const navigateTo = (page, params = {}) => {
    setCurrentPage(page);
    if (params.cakeId) setActiveCakeId(params.cakeId);
    if (params.orderId) setActiveOrderId(params.orderId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Theme Toggle
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Auth Operations
  const registerUser = (userData) => {
    // Simulated Registration
    const users = JSON.parse(localStorage.getItem('sweet_cakes_registered_users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: "Email is already registered!" };
    }

    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      ...userData,
      role: userData.email === 'admin@sweetcakes.com' ? 'admin' : 'customer'
    };
    
    users.push(newUser);
    localStorage.setItem('sweet_cakes_registered_users', JSON.stringify(users));
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const loginUser = (email, password) => {
    // Check for simulated super admin default
    if (email === 'admin@sweetcakes.com' && password === 'admin123') {
      const adminUser = {
        id: 'usr_admin',
        name: 'Sweet Cakes Admin',
        email: email,
        role: 'admin'
      };
      setUser(adminUser);
      return { success: true, user: adminUser };
    }

    const users = JSON.parse(localStorage.getItem('sweet_cakes_registered_users') || '[]');
    const matched = users.find(u => u.email === email && u.password === password);
    
    if (matched) {
      setUser(matched);
      return { success: true, user: matched };
    }
    return { success: false, message: "Invalid email or password!" };
  };

  const logoutUser = () => {
    setUser(null);
    setCart([]);
    navigateTo('home');
  };

  // Cart Operations
  const addToCart = (cake, quantity, weight, customMessage) => {
    setCart(prevCart => {
      // Unique key by cake ID, selected weight, and custom message print
      const existingIndex = prevCart.findIndex(
        item => item.cake_id === cake.id && 
                item.selected_weight === weight && 
                item.custom_message === customMessage
      );

      // Price adjustment based on weight
      let finalPrice = cake.price;
      if (weight === '1kg') finalPrice = Math.round(cake.price * 1.8);
      else if (weight === '2kg') finalPrice = Math.round(cake.price * 3.2);
      else if (weight === '500g') finalPrice = Math.round(cake.price * 1.0); // Base price is 500g

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, {
          id: 'item_' + Math.random().toString(36).substr(2, 9),
          cake_id: cake.id,
          cake_name: cake.name,
          image_url: cake.image_url,
          quantity: quantity,
          price: finalPrice,
          selected_weight: weight,
          custom_message: customMessage
        }];
      }
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateCartQty = (itemId, change) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + change;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const toggleWishlist = (cakeId) => {
    setWishlist(prev => {
      if (prev.includes(cakeId)) {
        return prev.filter(id => id !== cakeId);
      } else {
        return [...prev, cakeId];
      }
    });
  };

  // Order Operations
  const placeOrder = (customerDetails) => {
    const orderId = 'SC-' + Math.floor(10000 + Math.random() * 90000) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    
    // Subtotal
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 50 ? 0 : 5;
    const tax = Math.round(subtotal * 0.08); // 8% tax
    const totalAmount = subtotal + deliveryFee + tax;

    const newOrder = {
      order_id: orderId,
      customer_name: customerDetails.name,
      phone: customerDetails.phone,
      email: customerDetails.email,
      address: customerDetails.address,
      delivery_date: customerDetails.deliveryDate + ' @ ' + customerDetails.deliveryTime,
      special_instructions: customerDetails.instructions || '',
      payment_method: customerDetails.paymentMethod,
      order_status: 'Pending',
      total_amount: totalAmount,
      items: [...cart],
      user_id: user ? user.id : 'guest',
      created_at: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]); // Clear Cart after ordering
    return orderId;
  };

  // Admin Catalog Management (CRUD)
  const addCake = (cakeData) => {
    const newId = cakes.length > 0 ? Math.max(...cakes.map(c => c.id)) + 1 : 1;
    const newCake = {
      id: newId,
      ...cakeData,
      price: parseFloat(cakeData.price),
      rating: 5.0,
      reviews: 1
    };
    setCakes(prev => [...prev, newCake]);
  };

  const editCake = (cakeId, updatedData) => {
    setCakes(prev => prev.map(c => c.id === cakeId ? { ...c, ...updatedData, price: parseFloat(updatedData.price) } : c));
  };

  const deleteCake = (cakeId) => {
    setCakes(prev => prev.filter(c => c.id !== cakeId));
  };

  // Admin Order Status Update
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.order_id === orderId ? { ...o, order_status: newStatus } : o));
  };

  return (
    <AppContext.Provider value={{
      currentPage,
      activeCakeId,
      activeOrderId,
      cakes,
      orders,
      user,
      cart,
      wishlist,
      theme,
      searchQuery,
      selectedCategory,
      navigateTo,
      toggleTheme,
      registerUser,
      loginUser,
      logoutUser,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      toggleWishlist,
      placeOrder,
      addCake,
      editCake,
      deleteCake,
      updateOrderStatus,
      setSearchQuery,
      setSelectedCategory
    }}>
      {children}
    </AppContext.Provider>
  );
};
