// Sample products data - replace with actual data from database
export const productsData = [
  {
    id: 1,
    product_name: "Premium Home Treadmill",
    product_code: "HT-1000",
    price: 45999,
    type: "HomeTreadmill",
    categories: "Treadmills",
    description: "Experience professional-grade running performance with our premium treadmill featuring 3.0HP motor, 1-18km/h speed range, and 15 preset programs.",
    Motor: "3.0HP DC",
    SpeedRange: "1-18 km/h",
    WalkingArea: "1400mm x 500mm",
    DisplayReading: "LCD Display with Bluetooth",
    Incline: "0-15%",
    Programs: "15 preset programs",
    MaxUserWeight: "120 kg",
    Features: "Bluetooth, Heart Rate Monitor, USB Charging",
    Assemblyarea: "1800mm x 800mm",
    image_url: "https://welcarefitness.com/image/cache/catalog/WC2199-1000x1000.jpg",
    images: [
      "https://welcarefitness.com/image/cache/catalog/WC2199-1000x1000.jpg",
      "https://welcarefitness.com/image/cache/catalog/WC2199-1000x1000.jpg"
    ]
  },
  {
    id: 2,
    product_name: "Commercial Elliptical Cross Trainer",
    product_code: "CE-2000",
    price: 89999,
    type: "Elleptical_Gym",
    categories: "Ellipticals",
    description: "Commercial-grade elliptical trainer with 20\" stride length and 20 levels of resistance.",
    Motor: "Self-powered",
    SpeedRange: "N/A",
    WalkingArea: "20\" stride",
    DisplayReading: "7\" LCD",
    Incline: "0-20%",
    Programs: "25 programs",
    MaxUserWeight: "150 kg",
    Features: "Heart Rate Sensors, Bluetooth",
    Assemblyarea: "2100mm x 700mm",
    image_url: "https://welcarefitness.com/image/cache/catalog/WCE31%20elliptical%20trainer-1000x1000.jpg",
    images: [
      "https://welcarefitness.com/image/cache/catalog/WCE31%20elliptical%20trainer-1000x1000.jpg"
    ]
  },
  {
    id: 3,
    product_name: "Commercial Spin Bike",
    product_code: "SB-3000",
    price: 42999,
    type: "Bike_Gym",
    categories: "Exercise Bikes",
    description: "Heavy-duty commercial spin bike with belt drive system and adjustable resistance.",
    Motor: "N/A",
    SpeedRange: "N/A",
    WalkingArea: "N/A",
    DisplayReading: "Basic LCD",
    Incline: "N/A",
    Programs: "Manual",
    MaxUserWeight: "150 kg",
    Features: "Adjustable Seat, Belt Drive",
    Assemblyarea: "1200mm x 500mm",
    image_url: "https://www.maxprofitness.in/cdn/shop/products/61VvpDyah_L._SL1500_2048x2048.jpg?v=1681792456",
    images: [
      "https://www.maxprofitness.in/cdn/shop/products/61VvpDyah_L._SL1500_2048x2048.jpg?v=1681792456"
    ]
  },
  {
    id: 4,
    product_name: "Home Exercise Bike",
    product_code: "HE-1000",
    price: 24999,
    type: "Bike_HomeFitness",
    categories: "Exercise Bikes",
    description: "Compact home exercise bike with magnetic resistance and comfortable seat.",
    Motor: "Magnetic",
    SpeedRange: "N/A",
    WalkingArea: "N/A",
    DisplayReading: "LCD Display",
    Incline: "N/A",
    Programs: "12 programs",
    MaxUserWeight: "100 kg",
    Features: "Adjustable Seat, Transport Wheels",
    Assemblyarea: "1000mm x 500mm",
    image_url: "https://welcarefitness.com/image/cache/catalog/WC4409%20%20%20HOME%20GYM-1000x1000.jpg",
    images: [
      "https://welcarefitness.com/image/cache/catalog/WC4409%20%20%20HOME%20GYM-1000x1000.jpg"
    ]
  },
  {
    id: 5,
    product_name: "Rowing Machine",
    product_code: "RM-4000",
    price: 38999,
    type: "Rower",
    categories: "Rowers",
    description: "Full-body workout rowing machine with air and magnetic resistance.",
    Motor: "Air + Magnetic",
    SpeedRange: "N/A",
    WalkingArea: "N/A",
    DisplayReading: "LCD with Bluetooth",
    Incline: "N/A",
    Programs: "15 programs",
    MaxUserWeight: "130 kg",
    Features: "Air Resistance, Bluetooth",
    Assemblyarea: "2100mm x 500mm",
    image_url: "https://welcarefitness.com/image/cache/catalog/FM6800-1000x1000.jpg",
    images: [
      "https://welcarefitness.com/image/cache/catalog/FM6800-1000x1000.jpg"
    ]
  },
  {
    id: 6,
    product_name: "Stair Climber",
    product_code: "SC-5000",
    price: 79999,
    type: "StairClimber",
    categories: "Stair Climbers",
    description: "Commercial stair climber with programmable workouts and heart rate monitoring.",
    Motor: "Self-powered",
    SpeedRange: "20-160 steps/min",
    WalkingArea: "N/A",
    DisplayReading: "7\" Touchscreen",
    Incline: "N/A",
    Programs: "20 programs",
    MaxUserWeight: "150 kg",
    Features: "Heart Rate Sensors, Bluetooth",
    Assemblyarea: "1200mm x 800mm",
    image_url: "https://www.maxprofitness.in/cdn/shop/products/LT02-1_2048x2048.jpg?v=1681370547",
    images: [
      "https://www.maxprofitness.in/cdn/shop/products/LT02-1_2048x2048.jpg?v=1681370547"
    ]
  }
];

export const getProductsByType = (type) => {
  return productsData.filter(p => p.type === type);
};

export const getProductById = (id) => {
  return productsData.find(p => p.id === parseInt(id));
};

export const searchProductsByName = (query) => {
  const lowerQuery = query.toLowerCase();
  return productsData.filter(p => p.product_name.toLowerCase().includes(lowerQuery));
};