export const initialListings = [
  {
    _id: "mock-id-1",
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "Beach",
    geometry: { type: "Point", coordinates: [-118.7798, 34.0259] },
    reviews: [
      { _id: "rev-1", rating: 5, comment: "Amazing place!", author: { username: "johndoe" } }
    ],
    owner: { _id: "user-1", username: "admin" }
  },
  {
    _id: "mock-id-2",
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] },
    reviews: [],
    owner: { _id: "user-1", username: "admin" }
  },
  {
    _id: "mock-id-3",
    title: "Mountain Retreat",
    description: "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [-106.8175, 39.1911] },
    reviews: [
      { _id: "rev-2", rating: 4, comment: "Very peaceful.", author: { username: "janedoe" } }
    ],
    owner: { _id: "user-1", username: "admin" }
  },
  {
    _id: "mock-id-4",
    title: "Historic Villa in Tuscany",
    description: "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
    category: "Castles",
    geometry: { type: "Point", coordinates: [11.2558, 43.7696] },
    reviews: [],
    owner: { _id: "user-2", username: "host2" }
  },
  {
    _id: "mock-id-5",
    title: "Secluded Treehouse Getaway",
    description: "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Portland",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-122.6765, 45.5231] },
    reviews: [],
    owner: { _id: "user-2", username: "host2" }
  },
  {
    _id: "mock-id-6",
    title: "Beachfront Paradise",
    description: "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
    category: "Beach",
    geometry: { type: "Point", coordinates: [-86.8515, 21.1619] },
    reviews: [],
    owner: { _id: "user-1", username: "admin" }
  },
  {
    _id: "mock-id-7",
    title: "Rustic Cabin by the Lake",
    description: "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-120.0324, 39.0968] },
    reviews: [],
    owner: { _id: "user-2", username: "host2" }
  },
  {
    _id: "mock-id-8",
    title: "Luxury Penthouse with City Views",
    description: "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-118.2437, 34.0522] },
    reviews: [],
    owner: { _id: "user-1", username: "admin" }
  }
];

export const initialUser = {
  _id: "user-1",
  username: "demouser",
  email: "demo@example.com"
};
