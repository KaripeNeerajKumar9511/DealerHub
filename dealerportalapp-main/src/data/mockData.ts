// Mock data for Dealer Portal Solution

export interface Dealer {
  id: string;
  name: string;
  type: 'Distributor' | 'Retailer' | 'Wholesaler';
  contactPerson: string;
  email: string;
  phone: string;
  territory: string;
  creditLimit: number;
  currentOutstanding: number;
  status: 'Active' | 'Inactive' | 'Suspended';
  salesTarget: number;
  salesAchieved: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  basePrice: number;
  dealerPrice: number;
  stock: number;
  unit: string;
  isPromotional: boolean;
  imageUrl?: string;
}

export interface Order {
  id: string;
  dealerId: string;
  dealerName: string;
  orderDate: string;
  status: 'Pending' | 'Approved' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: OrderItem[];
  totalAmount: number;
  deliveryAddress: string;
  trackingNumber?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  dealerId: string;
  dealerName: string;
  orderRef: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  status: 'Paid' | 'Overdue' | 'Partial';
  outstandingAmount: number;
}

export interface DebitNote {
  id: string;
  dealerId: string;
  dealerName: string;
  invoiceRef: string;
  debitDate: string;
  reason: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  description: string;
}

export interface PerformanceKPI {
  dealerId: string;
  period: string;
  salesTarget: number;
  salesAchieved: number;
  orderCount: number;
  avgOrderValue: number;
  paymentTimeline: number; // days
  returnRate: number; // percentage
  customerSatisfaction: number; // rating out of 5
  territoryRanking: number;
  totalTerritories: number;
}

export interface Promotion {
  id: string;
  title: string;
  type: 'Discount' | 'Free Goods' | 'Bundle' | 'Seasonal';
  description: string;
  discount?: number;
  validFrom: string;
  validTo: string;
  eligibleProducts: string[];
  targetDealers: string[];
}

// Mock Data
export const mockDealers: Dealer[] = [
  {
    id: 'D001',
    name: 'Metro Electronics Pvt Ltd',
    type: 'Distributor',
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@metroelectronics.com',
    phone: '+91 98765 43210',
    territory: 'North Delhi',
    creditLimit: 500000,
    currentOutstanding: 125000,
    status: 'Active',
    salesTarget: 2000000,
    salesAchieved: 1650000
  },
  {
    id: 'D002',
    name: 'Global Retail Solutions',
    type: 'Retailer',
    contactPerson: 'Priya Sharma',
    email: 'priya@globalretail.com',
    phone: '+91 87654 32109',
    territory: 'Mumbai Central',
    creditLimit: 300000,
    currentOutstanding: 75000,
    status: 'Active',
    salesTarget: 1200000,
    salesAchieved: 980000
  },
  {
    id: 'D003',
    name: 'Tech Wholesale Hub',
    type: 'Wholesaler',
    contactPerson: 'Amit Patel',
    email: 'amit@techwholesale.com',
    phone: '+91 76543 21098',
    territory: 'Gujarat',
    creditLimit: 750000,
    currentOutstanding: 200000,
    status: 'Active',
    salesTarget: 3000000,
    salesAchieved: 2100000
  }
];

export const mockProducts: Product[] = [
  // Premium Mobile Phones Category
  {
    id: "1",
    sku: "IPH15PM-1TB",
    name: "iPhone 15 Pro Max",
    category: "Premium Mobile Phones",
    description: "Latest iPhone with ProRes video, 5x optical zoom",
    basePrice: 189900,
    dealerPrice: 175000,
    stock: 25,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "2",
    sku: "SGS24U-512", 
    name: "Samsung Galaxy S24 Ultra",
    category: "Premium Mobile Phones", 
    description: "Professional smartphone with S Pen and 200MP camera",
    basePrice: 134900,
    dealerPrice: 125000,
    stock: 18,
    unit: "Each",
    isPromotional: false
  },
  {
    id: "3",
    sku: "GPX8P-256",
    name: "Google Pixel 8 Pro", 
    category: "Premium Mobile Phones",
    description: "AI-powered camera with Magic Eraser",
    basePrice: 106900,
    dealerPrice: 98000,
    stock: 32,
    unit: "Each",
    isPromotional: true
  },

  // Mid-Range Mobile Phones Category
  {
    id: "4",
    sku: "IPH14-128",
    name: "iPhone 14",
    category: "Mid-Range Mobile Phones",
    description: "Reliable iPhone with great performance",
    basePrice: 69900,
    dealerPrice: 65000,
    stock: 42,
    unit: "Each",
    isPromotional: false
  },
  {
    id: "5",
    sku: "SGA54-256",
    name: "Samsung Galaxy A54",
    category: "Mid-Range Mobile Phones",
    description: "Feature-rich mid-range smartphone",
    basePrice: 38999,
    dealerPrice: 35000,
    stock: 68,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "6",
    sku: "OP11R-256",
    name: "OnePlus 11R",
    category: "Mid-Range Mobile Phones",
    description: "Fast charging and smooth performance",
    basePrice: 44999,
    dealerPrice: 41000,
    stock: 55,
    unit: "Each",
    isPromotional: false
  },

  // Professional Laptops Category
  {
    id: "7",
    sku: "MBP-M3M-1TB",
    name: "MacBook Pro M3 Max",
    category: "Professional Laptops",
    description: "Powerhouse laptop for professionals",
    basePrice: 329900,
    dealerPrice: 310000,
    stock: 8,
    unit: "Each", 
    isPromotional: false
  },
  {
    id: "8",
    sku: "DXP15-OLED-1TB",
    name: "Dell XPS 15 OLED",
    category: "Professional Laptops",
    description: "Creator laptop with 4K OLED display",
    basePrice: 249900,
    dealerPrice: 230000,
    stock: 12,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "9",
    sku: "TPX1C-512",
    name: "ThinkPad X1 Carbon",
    category: "Professional Laptops", 
    description: "Business laptop with military-grade durability",
    basePrice: 189900,
    dealerPrice: 175000,
    stock: 15,
    unit: "Each",
    isPromotional: false
  },

  // Budget Laptops Category
  {
    id: "10",
    sku: "MBA-M2-256",
    name: "MacBook Air M2",
    category: "Budget Laptops",
    description: "Lightweight laptop perfect for everyday use",
    basePrice: 114900,
    dealerPrice: 108000,
    stock: 28,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "11",
    sku: "HPP15-512-I5",
    name: "HP Pavilion 15",
    category: "Budget Laptops",
    description: "Affordable laptop for students and professionals",
    basePrice: 65999,
    dealerPrice: 60000,
    stock: 45,
    unit: "Each", 
    isPromotional: false
  },
  {
    id: "12",
    sku: "AVB15-512-R5",
    name: "ASUS VivoBook 15",
    category: "Budget Laptops",
    description: "Reliable performance at budget price",
    basePrice: 58999,
    dealerPrice: 54000,
    stock: 38,
    unit: "Each",
    isPromotional: true
  },

  // Professional Tablets Category  
  {
    id: "13",
    sku: "IPP-129-1TB",
    name: "iPad Pro 12.9 M2",
    category: "Professional Tablets",
    description: "Professional tablet with M2 chip and Liquid Retina XDR",
    basePrice: 149900,
    dealerPrice: 140000,
    stock: 20,
    unit: "Each",
    isPromotional: false
  },
  {
    id: "14",
    sku: "SP9-512-I7",
    name: "Surface Pro 9",
    category: "Professional Tablets",
    description: "2-in-1 laptop tablet with detachable keyboard",
    basePrice: 134900,
    dealerPrice: 125000,
    stock: 16,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "15",
    sku: "SGT-S9P-256",
    name: "Samsung Galaxy Tab S9+",
    category: "Professional Tablets",
    description: "Premium Android tablet with S Pen",
    basePrice: 89900,
    dealerPrice: 82000,
    stock: 24,
    unit: "Each",
    isPromotional: false
  },

  // Budget Tablets Category
  {
    id: "16", 
    sku: "IPA-256-M1",
    name: "iPad Air",
    category: "Budget Tablets",
    description: "Versatile tablet for creativity and productivity",
    basePrice: 69900,
    dealerPrice: 64000,
    stock: 35,
    unit: "Each",
    isPromotional: true
  },
  {
    id: "17",
    sku: "SGT-A8-128",
    name: "Samsung Galaxy Tab A8", 
    category: "Budget Tablets",
    description: "Entertainment tablet for the whole family",
    basePrice: 21999,
    dealerPrice: 19500,
    stock: 52,
    unit: "Each",
    isPromotional: false
  },
  {
    id: "18",
    sku: "LTP11-128",
    name: "Lenovo Tab P11",
    category: "Budget Tablets", 
    description: "Affordable tablet with good performance",
    basePrice: 18999,
    dealerPrice: 17000,
    stock: 41,
    unit: "Each",
    isPromotional: true
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderDate: '2024-01-15',
    status: 'Delivered',
    items: [
      {
        productId: 'P001',
        productName: 'Smartphone Pro Max 128GB',
        quantity: 25,
        unitPrice: 42000,
        total: 1050000
      }
    ],
    totalAmount: 1050000,
    deliveryAddress: 'Shop No. 15, Karol Bagh, New Delhi',
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'ORD-2024-002',
    dealerId: 'D002',
    dealerName: 'Global Retail Solutions',
    orderDate: '2024-01-20',
    status: 'Shipped',
    items: [
      {
        productId: 'P002',
        productName: 'Business Laptop 15.6"',
        quantity: 10,
        unitPrice: 52000,
        total: 520000
      }
    ],
    totalAmount: 520000,
    deliveryAddress: 'Unit 12, Phoenix Mall, Mumbai',
    trackingNumber: 'TRK987654321'
  }
];

export const extendedMockOrders: Order[] = [
  ...mockOrders,
  {
    id: 'ORD-2024-003',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderDate: '2024-01-25',
    status: 'Pending',
    items: [
      {
        productId: 'P003',
        productName: 'Tablet 10.1" WiFi',
        quantity: 15,
        unitPrice: 23500,
        total: 352500
      }
    ],
    totalAmount: 352500,
    deliveryAddress: 'Shop No. 15, Karol Bagh, New Delhi',
  },
  {
    id: 'ORD-2024-004',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderDate: '2024-01-28',
    status: 'Approved',
    items: [
      {
        productId: 'P001',
        productName: 'Smartphone Pro Max 128GB',
        quantity: 10,
        unitPrice: 42000,
        total: 420000
      },
      {
        productId: 'P002',
        productName: 'Business Laptop 15.6"',
        quantity: 5,
        unitPrice: 52000,
        total: 260000
      }
    ],
    totalAmount: 680000,
    deliveryAddress: 'Shop No. 15, Karol Bagh, New Delhi',
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-2024-001',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderRef: 'ORD-2024-001',
    invoiceDate: '2024-01-16',
    dueDate: '2024-02-15',
    amount: 1050000,
    status: 'Paid',
    outstandingAmount: 0
  },
  {
    id: 'INV-2024-002',
    dealerId: 'D002',
    dealerName: 'Global Retail Solutions',
    orderRef: 'ORD-2024-002',
    invoiceDate: '2024-01-21',
    dueDate: '2024-02-20',
    amount: 520000,
    status: 'Partial',
    outstandingAmount: 200000
  }
];

export const extendedMockInvoices: Invoice[] = [
  ...mockInvoices,
  {
    id: 'INV-2024-003',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderRef: 'ORD-2024-003',
    invoiceDate: '2024-01-26',
    dueDate: '2024-02-25',
    amount: 352500,
    status: 'Overdue',
    outstandingAmount: 352500
  },
  {
    id: 'INV-2024-004',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    orderRef: 'ORD-2024-004',
    invoiceDate: '2024-01-29',
    dueDate: '2024-02-28',
    amount: 680000,
    status: 'Partial',
    outstandingAmount: 300000
  }
];

export const mockDebitNotes: DebitNote[] = [
  {
    id: 'DN-2024-001',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    invoiceRef: 'INV-2024-001',
    debitDate: '2024-01-18',
    reason: 'Damaged Goods',
    amount: 25000,
    status: 'Approved',
    description: '2 units of Smartphone Pro Max damaged during transit'
  },
  {
    id: 'DN-2024-002',
    dealerId: 'D001',
    dealerName: 'Metro Electronics Pvt Ltd',
    invoiceRef: 'INV-2024-002',
    debitDate: '2024-01-22',
    reason: 'Pricing Discrepancy',
    amount: 15000,
    status: 'Pending',
    description: 'Price difference claim for bulk order discount'
  }
];

export const mockPerformanceKPIs: PerformanceKPI[] = [
  {
    dealerId: 'D001',
    period: '2024-01',
    salesTarget: 2000000,
    salesAchieved: 1650000,
    orderCount: 12,
    avgOrderValue: 137500,
    paymentTimeline: 28,
    returnRate: 2.5,
    customerSatisfaction: 4.2,
    territoryRanking: 3,
    totalTerritories: 8
  },
  {
    dealerId: 'D001',
    period: '2023-12',
    salesTarget: 1800000,
    salesAchieved: 1920000,
    orderCount: 15,
    avgOrderValue: 128000,
    paymentTimeline: 25,
    returnRate: 1.8,
    customerSatisfaction: 4.5,
    territoryRanking: 2,
    totalTerritories: 8
  }
];

export const mockPromotions: Promotion[] = [
  {
    id: 'PROMO-001',
    title: 'New Year Mega Sale',
    type: 'Discount',
    description: '15% discount on all smartphone purchases above 10 units',
    discount: 15,
    validFrom: '2024-01-01',
    validTo: '2024-01-31',
    eligibleProducts: ['P001'],
    targetDealers: ['D001', 'D002', 'D003']
  },
  {
    id: 'PROMO-002',
    title: 'Laptop Bundle Offer',
    type: 'Bundle',
    description: 'Buy 5 laptops, get 1 free + accessories worth ₹5000',
    validFrom: '2024-02-01',
    validTo: '2024-02-28',
    eligibleProducts: ['P002'],
    targetDealers: ['D001', 'D003']
  },
  {
    id: 'PROMO-003',
    title: 'Tablet Spring Festival',
    type: 'Seasonal',
    description: '20% off on all tablets + free shipping',
    discount: 20,
    validFrom: '2024-03-01',
    validTo: '2024-03-15',
    eligibleProducts: ['P003'],
    targetDealers: ['D001', 'D002', 'D003']
  },
  {
    id: 'PROMO-004',
    title: 'Volume Incentive Q1',
    type: 'Free Goods',
    description: 'Order 25+ smartphones and get 2 free tablets',
    validFrom: '2024-01-15',
    validTo: '2024-03-31',
    eligibleProducts: ['P001', 'P003'],
    targetDealers: ['D001', 'D003']
  }
];

// Transaction data for Statement of Accounts
export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'debit' | 'credit';
  amount: number;
  reference: string;
  balance: number;
}

export const mockTransactions: Transaction[] = [
  {
    id: 'TXN-001',
    date: '2024-01-01',
    description: 'Opening Balance',
    type: 'credit',
    amount: 0,
    reference: 'BAL-2024-001',
    balance: 50000
  },
  {
    id: 'TXN-002',
    date: '2024-01-05',
    description: 'Invoice Payment - INV-2024-001',
    type: 'credit',
    amount: 125000,
    reference: 'PAY-2024-001',
    balance: 175000
  },
  {
    id: 'TXN-003',
    date: '2024-01-08',
    description: 'Purchase Order - ORD-2024-001',
    type: 'debit',
    amount: 87500,
    reference: 'PO-2024-001',
    balance: 87500
  },
  {
    id: 'TXN-004',
    date: '2024-01-12',
    description: 'Credit Note Applied - CN-2024-001',
    type: 'credit',
    amount: 15000,
    reference: 'CN-2024-001',
    balance: 102500
  },
  {
    id: 'TXN-005',
    date: '2024-01-15',
    description: 'Purchase Order - ORD-2024-002',
    type: 'debit',
    amount: 63000,
    reference: 'PO-2024-002',
    balance: 39500
  },
  {
    id: 'TXN-006',
    date: '2024-01-18',
    description: 'Bank Transfer Payment',
    type: 'credit',
    amount: 95000,
    reference: 'BT-2024-001',
    balance: 134500
  },
  {
    id: 'TXN-007',
    date: '2024-01-22',
    description: 'Purchase Order - ORD-2024-003',
    type: 'debit',
    amount: 42000,
    reference: 'PO-2024-003',
    balance: 92500
  },
  {
    id: 'TXN-008',
    date: '2024-01-25',
    description: 'Debit Note - DN-2024-001',
    type: 'debit',
    amount: 8500,
    reference: 'DN-2024-001',
    balance: 84000
  },
  {
    id: 'TXN-009',
    date: '2024-01-28',
    description: 'Invoice Payment - INV-2024-002',
    type: 'credit',
    amount: 78000,
    reference: 'PAY-2024-002',
    balance: 162000
  },
  {
    id: 'TXN-010',
    date: '2024-01-30',
    description: 'Month End Adjustment',
    type: 'credit',
    amount: 3000,
    reference: 'ADJ-2024-001',
    balance: 165000
  }
];