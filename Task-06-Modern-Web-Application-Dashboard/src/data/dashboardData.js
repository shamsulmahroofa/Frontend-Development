
import {
  DollarSign,
  ShoppingCart,
  UserRound,
  TrendingUp
} from "lucide-react";

// ==================================
// TRANSACTION DATA
// ==================================

export const transactions = [
  {
    id: "#TRX-2026",
    customer: "Sarah Johnson",
    email: "sarah@gmail.com",
    product: "Premium Skincare Set",
    date: "06 Dec 2026",
    amount: "$245.00",
    status: "Completed"
  },
  {
    id: "#TRX-2025",
    customer: "Michael Smith",
    email: "michael@gmail.com",
    product: "Beauty Essentials",
    date: "05 Dec 2026",
    amount: "$180.00",
    status: "Pending"
  },
  {
    id: "#TRX-2024",
    customer: "Emily Davis",
    email: "emily@gmail.com",
    product: "Luxury Haircare",
    date: "05 Dec 2026",
    amount: "$320.00",
    status: "Completed"
  },
  {
    id: "#TRX-2023",
    customer: "Daniel Wilson",
    email: "daniel@gmail.com",
    product: "Makeup Collection",
    date: "04 Dec 2026",
    amount: "$125.00",
    status: "Cancelled"
  },
  {
    id: "#TRX-2022",
    customer: "Olivia Brown",
    email: "olivia@gmail.com",
    product: "Perfume Collection",
    date: "03 Dec 2026",
    amount: "$210.00",
    status: "Completed"
  }
];


// ==================================
// DASHBOARD DATA BY PERIOD
// ==================================

export const dashboardData = {

  // THIS YEAR

  year: {
    totalRevenue: "$48,294.00",
    revenueChange: "+12.8%",

    stats: [
      {
        title: "Total Revenue",
        value: "$48,294",
        change: "+12.8%",
        positive: true,
        icon: DollarSign,
        color: "blue",
        description: "Compared to last year"
      },
      {
        title: "Total Orders",
        value: "2,845",
        change: "+8.2%",
        positive: true,
        icon: ShoppingCart,
        color: "purple",
        description: "Compared to last year"
      },
      {
        title: "Total Customers",
        value: "1,942",
        change: "+15.4%",
        positive: true,
        icon: UserRound,
        color: "orange",
        description: "Compared to last year"
      },
      {
        title: "Conversion Rate",
        value: "3.68%",
        change: "-2.1%",
        positive: false,
        icon: TrendingUp,
        color: "green",
        description: "Compared to last year"
      }
    ],

    revenueData: [
      { month: "Jan", value: 42 },
      { month: "Feb", value: 65 },
      { month: "Mar", value: 50 },
      { month: "Apr", value: 78 },
      { month: "May", value: 60 },
      { month: "Jun", value: 88 },
      { month: "Jul", value: 68 },
      { month: "Aug", value: 92 },
      { month: "Sep", value: 73 },
      { month: "Oct", value: 85 },
      { month: "Nov", value: 70 },
      { month: "Dec", value: 100 }
    ]
  },


  // LAST SIX MONTHS

  sixMonths: {
    totalRevenue: "$27,850.00",
    revenueChange: "+9.6%",

    stats: [
      {
        title: "Total Revenue",
        value: "$27,850",
        change: "+9.6%",
        positive: true,
        icon: DollarSign,
        color: "blue",
        description: "Compared to previous period"
      },
      {
        title: "Total Orders",
        value: "1,624",
        change: "+6.5%",
        positive: true,
        icon: ShoppingCart,
        color: "purple",
        description: "Compared to previous period"
      },
      {
        title: "Total Customers",
        value: "1,120",
        change: "+11.2%",
        positive: true,
        icon: UserRound,
        color: "orange",
        description: "Compared to previous period"
      },
      {
        title: "Conversion Rate",
        value: "3.42%",
        change: "+1.8%",
        positive: true,
        icon: TrendingUp,
        color: "green",
        description: "Compared to previous period"
      }
    ],

    revenueData: [
      { month: "Jul", value: 55 },
      { month: "Aug", value: 75 },
      { month: "Sep", value: 65 },
      { month: "Oct", value: 85 },
      { month: "Nov", value: 72 },
      { month: "Dec", value: 100 }
    ]
  },


  // THIS MONTH

  month: {
    totalRevenue: "$8,420.00",
    revenueChange: "+5.4%",

    stats: [
      {
        title: "Total Revenue",
        value: "$8,420",
        change: "+5.4%",
        positive: true,
        icon: DollarSign,
        color: "blue",
        description: "Compared to previous month"
      },
      {
        title: "Total Orders",
        value: "486",
        change: "+7.1%",
        positive: true,
        icon: ShoppingCart,
        color: "purple",
        description: "Compared to previous month"
      },
      {
        title: "Total Customers",
        value: "312",
        change: "+4.8%",
        positive: true,
        icon: UserRound,
        color: "orange",
        description: "Compared to previous month"
      },
      {
        title: "Conversion Rate",
        value: "3.85%",
        change: "+2.3%",
        positive: true,
        icon: TrendingUp,
        color: "green",
        description: "Compared to previous month"
      }
    ],

    revenueData: [
      { month: "Week 1", value: 45 },
      { month: "Week 2", value: 68 },
      { month: "Week 3", value: 75 },
      { month: "Week 4", value: 100 }
    ]
  }

};
