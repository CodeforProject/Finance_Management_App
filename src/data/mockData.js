export const summaryStats = {
  totalBalanceChange: 3.1,
  incomeChange:       5.4,
  expensesChange:    -2.3,
  creditChange:       3.8,
};

export const categories = [
  "Shopping", "Food", "Travel", "Health",
  "Entertainment", "Utilities", "Education",
  "Salary", "Freelance", "Investment",
];

export const categoryColors = {
  Shopping:      "#3d8bff",
  Food:          "#a855f7",
  Travel:        "#22d3ee",
  Health:        "#10b981",
  Entertainment: "#f97316",
  Utilities:     "#f59e0b",
  Education:     "#ec4899",
  Salary:        "#06b6d4",
  Freelance:     "#84cc16",
  Investment:    "#8b5cf6",
};

export const initialTransactions = [
  // ── January 2024 ──
  { id: 100000000001, name: "Monthly Salary",     amount: 85000, type: "income",  category: "Salary",        date: "2024-01-01", status: "success" },
  { id: 100000000002, name: "Rent Payment",        amount: 18000, type: "expense", category: "Utilities",     date: "2024-01-05", status: "success" },
  { id: 100000000003, name: "Grocery Shopping",    amount: 4200,  type: "expense", category: "Food",          date: "2024-01-10", status: "success" },
  { id: 100000000004, name: "Freelance Project",   amount: 12000, type: "income",  category: "Freelance",     date: "2024-01-15", status: "success" },
  { id: 100000000005, name: "Gym Membership",      amount: 1200,  type: "expense", category: "Health",        date: "2024-01-20", status: "success" },

  // ── February 2024 ──
  { id: 100000000006, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-02-01", status: "success" },
  { id: 100000000007, name: "Amazon Shopping",     amount: 5600,  type: "expense", category: "Shopping",      date: "2024-02-08", status: "success" },
  { id: 100000000008, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2024-02-10", status: "success" },
  { id: 100000000009, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2024-02-14", status: "success" },
  { id: 100000000010, name: "Medical Checkup",     amount: 2500,  type: "expense", category: "Health",        date: "2024-02-20", status: "success" },

  // ── March 2024 ──
  { id: 100000000011, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-03-01", status: "success" },
  { id: 100000000012, name: "Bonus Payment",       amount: 20000, type: "income",  category: "Salary",        date: "2024-03-05", status: "success" },
  { id: 100000000013, name: "Flight Ticket",       amount: 9500,  type: "expense", category: "Travel",        date: "2024-03-10", status: "success" },
  { id: 100000000014, name: "Udemy Course",        amount: 2499,  type: "expense", category: "Education",     date: "2024-03-15", status: "success" },
  { id: 100000000015, name: "Electricity Bill",    amount: 1800,  type: "expense", category: "Utilities",     date: "2024-03-20", status: "success" },

  // ── April 2024 ──
  { id: 100000000016, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-04-01", status: "success" },
  { id: 100000000017, name: "Mutual Fund Return",  amount: 6000,  type: "income",  category: "Investment",    date: "2024-04-10", status: "success" },
  { id: 100000000018, name: "Zomato Orders",       amount: 3200,  type: "expense", category: "Food",          date: "2024-04-12", status: "success" },
  { id: 100000000019, name: "Youtube Premium",     amount: 2500,  type: "expense", category: "Entertainment", date: "2024-04-15", status: "pending" },
  { id: 100000000020, name: "Shopping Mall",       amount: 7800,  type: "expense", category: "Shopping",      date: "2024-04-22", status: "success" },

  // ── May 2024 ──
  { id: 100000000021, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-05-01", status: "success" },
  { id: 100000000022, name: "Freelance Project",   amount: 18000, type: "income",  category: "Freelance",     date: "2024-05-08", status: "success" },
  { id: 100000000023, name: "Hotel Booking",       amount: 8500,  type: "expense", category: "Travel",        date: "2024-05-15", status: "success" },
  { id: 100000000024, name: "Figma Pro Plan",      amount: 5000,  type: "expense", category: "Education",     date: "2024-05-18", status: "success" },
  { id: 100000000025, name: "Electricity Bill",    amount: 2100,  type: "expense", category: "Utilities",     date: "2024-05-25", status: "success" },

  // ── June 2024 ──
  { id: 100000000026, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-06-01", status: "success" },
  { id: 100000000027, name: "Medical Insurance",   amount: 12000, type: "expense", category: "Health",        date: "2024-06-05", status: "success" },
  { id: 100000000028, name: "Amazon Shopping",     amount: 4500,  type: "expense", category: "Shopping",      date: "2024-06-12", status: "success" },
  { id: 100000000029, name: "Spotify Premium",     amount: 119,   type: "expense", category: "Entertainment", date: "2024-06-15", status: "success" },
  { id: 100000000030, name: "Investment Return",   amount: 8000,  type: "income",  category: "Investment",    date: "2024-06-20", status: "success" },

  // ── July 2024 ──
  { id: 100000000031, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-07-01", status: "success" },
  { id: 100000000032, name: "Freelance Project",   amount: 22000, type: "income",  category: "Freelance",     date: "2024-07-07", status: "success" },
  { id: 100000000033, name: "Flight Ticket",       amount: 14000, type: "expense", category: "Travel",        date: "2024-07-10", status: "success" },
  { id: 100000000034, name: "Grocery Shopping",    amount: 3800,  type: "expense", category: "Food",          date: "2024-07-18", status: "success" },
  { id: 100000000035, name: "Online Course",       amount: 3999,  type: "expense", category: "Education",     date: "2024-07-25", status: "success" },

  // ── August 2024 ──
  { id: 100000000036, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-08-01", status: "success" },
  { id: 100000000037, name: "Bonus Payment",       amount: 15000, type: "income",  category: "Salary",        date: "2024-08-10", status: "success" },
  { id: 100000000038, name: "Hospital Bill",       amount: 9500,  type: "expense", category: "Health",        date: "2024-08-14", status: "success" },
  { id: 100000000039, name: "Shopping Haul",       amount: 6200,  type: "expense", category: "Shopping",      date: "2024-08-20", status: "success" },
  { id: 100000000040, name: "Electricity Bill",    amount: 2400,  type: "expense", category: "Utilities",     date: "2024-08-28", status: "success" },

  // ── September 2024 ──
  { id: 100000000041, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-09-01", status: "success" },
  { id: 100000000042, name: "Investment Return",   amount: 11000, type: "income",  category: "Investment",    date: "2024-09-08", status: "success" },
  { id: 100000000043, name: "Zomato Orders",       amount: 2800,  type: "expense", category: "Food",          date: "2024-09-12", status: "success" },
  { id: 100000000044, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2024-09-15", status: "success" },
  { id: 100000000045, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2024-09-22", status: "success" },

  // ── October 2024 ──
  { id: 100000000046, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-10-01", status: "success" },
  { id: 100000000047, name: "Freelance Project",   amount: 16000, type: "income",  category: "Freelance",     date: "2024-10-05", status: "success" },
  { id: 100000000048, name: "Flight Ticket",       amount: 11000, type: "expense", category: "Travel",        date: "2024-10-10", status: "success" },
  { id: 100000000049, name: "Amazon Shopping",     amount: 5100,  type: "expense", category: "Shopping",      date: "2024-10-18", status: "success" },
  { id: 100000000050, name: "Gym Membership",      amount: 1200,  type: "expense", category: "Health",        date: "2024-10-25", status: "success" },

  // ── November 2024 ──
  { id: 100000000051, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-11-01", status: "success" },
  { id: 100000000052, name: "Bonus Payment",       amount: 10000, type: "income",  category: "Salary",        date: "2024-11-08", status: "success" },
  { id: 100000000053, name: "Shopping Festival",   amount: 12000, type: "expense", category: "Shopping",      date: "2024-11-12", status: "success" },
  { id: 100000000054, name: "Medical Checkup",     amount: 3500,  type: "expense", category: "Health",        date: "2024-11-18", status: "success" },
  { id: 100000000055, name: "Electricity Bill",    amount: 2200,  type: "expense", category: "Utilities",     date: "2024-11-25", status: "success" },

  // ── December 2024 ──
  { id: 100000000056, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2024-12-01", status: "success" },
  { id: 100000000057, name: "Freelance Project",   amount: 15000, type: "income",  category: "Freelance",     date: "2024-12-05", status: "success" },
  { id: 100000000058, name: "Figma Pro Plan",      amount: 5000,  type: "expense", category: "Education",     date: "2024-12-12", status: "success" },
  { id: 100000000059, name: "Youtube Premium",     amount: 2500,  type: "expense", category: "Entertainment", date: "2024-12-12", status: "pending" },
  { id: 100000000060, name: "Amazon Shopping",     amount: 3200,  type: "expense", category: "Shopping",      date: "2024-12-10", status: "success" },

  // ── January 2025 ──
  { id: 100000000061, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2025-01-01", status: "success" },
  { id: 100000000062, name: "Freelance Project",   amount: 18000, type: "income",  category: "Freelance",     date: "2025-01-10", status: "success" },
  { id: 100000000063, name: "Flight Ticket",       amount: 11000, type: "expense", category: "Travel",        date: "2025-01-15", status: "success" },
  { id: 100000000064, name: "Grocery Shopping",    amount: 3500,  type: "expense", category: "Food",          date: "2025-01-20", status: "success" },
  { id: 100000000065, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2025-01-25", status: "success" },

  // ── February 2025 ──
  { id: 100000000066, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2025-02-01", status: "success" },
  { id: 100000000067, name: "Investment Return",   amount: 9000,  type: "income",  category: "Investment",    date: "2025-02-08", status: "success" },
  { id: 100000000068, name: "Medical Checkup",     amount: 4500,  type: "expense", category: "Health",        date: "2025-02-12", status: "success" },
  { id: 100000000069, name: "Amazon Shopping",     amount: 6200,  type: "expense", category: "Shopping",      date: "2025-02-18", status: "success" },
  { id: 100000000070, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2025-02-25", status: "success" },

  // ── March 2025 ──
  { id: 100000000071, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2025-03-01", status: "success" },
  { id: 100000000072, name: "Bonus Payment",       amount: 15000, type: "income",  category: "Salary",        date: "2025-03-05", status: "success" },
  { id: 100000000073, name: "Hotel Booking",       amount: 12000, type: "expense", category: "Travel",        date: "2025-03-10", status: "success" },
  { id: 100000000074, name: "Udemy Course",        amount: 2999,  type: "expense", category: "Education",     date: "2025-03-15", status: "success" },
  { id: 100000000075, name: "Electricity Bill",    amount: 2300,  type: "expense", category: "Utilities",     date: "2025-03-22", status: "success" },

  // ── April 2025 ──
  { id: 100000000076, name: "Monthly Salary",      amount: 85000, type: "income",  category: "Salary",        date: "2025-04-01", status: "success" },
  { id: 100000000077, name: "Freelance Project",   amount: 20000, type: "income",  category: "Freelance",     date: "2025-04-07", status: "success" },
  { id: 100000000078, name: "Shopping Mall",       amount: 8500,  type: "expense", category: "Shopping",      date: "2025-04-12", status: "success" },
  { id: 100000000079, name: "Gym Membership",      amount: 1200,  type: "expense", category: "Health",        date: "2025-04-18", status: "success" },
  { id: 100000000080, name: "Zomato Orders",       amount: 2800,  type: "expense", category: "Food",          date: "2025-04-25", status: "success" },

  // ── May 2025 ──
  { id: 100000000081, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-05-01", status: "success" },
  { id: 100000000082, name: "Investment Return",   amount: 12000, type: "income",  category: "Investment",    date: "2025-05-08", status: "success" },
  { id: 100000000083, name: "Flight Ticket",       amount: 9800,  type: "expense", category: "Travel",        date: "2025-05-14", status: "success" },
  { id: 100000000084, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2025-05-18", status: "success" },
  { id: 100000000085, name: "Amazon Shopping",     amount: 4900,  type: "expense", category: "Shopping",      date: "2025-05-26", status: "success" },

  // ── June 2025 ──
  { id: 100000000086, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-06-01", status: "success" },
  { id: 100000000087, name: "Freelance Project",   amount: 25000, type: "income",  category: "Freelance",     date: "2025-06-06", status: "success" },
  { id: 100000000088, name: "Medical Insurance",   amount: 14000, type: "expense", category: "Health",        date: "2025-06-10", status: "success" },
  { id: 100000000089, name: "Grocery Shopping",    amount: 4100,  type: "expense", category: "Food",          date: "2025-06-16", status: "success" },
  { id: 100000000090, name: "Electricity Bill",    amount: 2500,  type: "expense", category: "Utilities",     date: "2025-06-24", status: "success" },

  // ── July 2025 ──
  { id: 100000000091, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-07-01", status: "success" },
  { id: 100000000092, name: "Bonus Payment",       amount: 18000, type: "income",  category: "Salary",        date: "2025-07-08", status: "success" },
  { id: 100000000093, name: "Hotel Booking",       amount: 15000, type: "expense", category: "Travel",        date: "2025-07-13", status: "success" },
  { id: 100000000094, name: "Online Course",       amount: 4500,  type: "expense", category: "Education",     date: "2025-07-20", status: "success" },
  { id: 100000000095, name: "Shopping Haul",       amount: 7200,  type: "expense", category: "Shopping",      date: "2025-07-27", status: "success" },

  // ── August 2025 ──
  { id: 100000000096, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-08-01", status: "success" },
  { id: 100000000097, name: "Investment Return",   amount: 14000, type: "income",  category: "Investment",    date: "2025-08-09", status: "success" },
  { id: 100000000098, name: "Hospital Bill",       amount: 8000,  type: "expense", category: "Health",        date: "2025-08-15", status: "success" },
  { id: 100000000099, name: "Amazon Shopping",     amount: 5500,  type: "expense", category: "Shopping",      date: "2025-08-22", status: "success" },
  { id: 100000000100, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2025-08-29", status: "success" },

  // ── September 2025 ──
  { id: 100000000101, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-09-01", status: "success" },
  { id: 100000000102, name: "Freelance Project",   amount: 22000, type: "income",  category: "Freelance",     date: "2025-09-07", status: "success" },
  { id: 100000000103, name: "Flight Ticket",       amount: 13000, type: "expense", category: "Travel",        date: "2025-09-12", status: "success" },
  { id: 100000000104, name: "Grocery Shopping",    amount: 4300,  type: "expense", category: "Food",          date: "2025-09-18", status: "success" },
  { id: 100000000105, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2025-09-25", status: "success" },

  // ── October 2025 ──
  { id: 100000000106, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-10-01", status: "success" },
  { id: 100000000107, name: "Bonus Payment",       amount: 20000, type: "income",  category: "Salary",        date: "2025-10-06", status: "success" },
  { id: 100000000108, name: "Shopping Festival",   amount: 14000, type: "expense", category: "Shopping",      date: "2025-10-14", status: "success" },
  { id: 100000000109, name: "Gym Membership",      amount: 1200,  type: "expense", category: "Health",        date: "2025-10-20", status: "success" },
  { id: 100000000110, name: "Electricity Bill",    amount: 2600,  type: "expense", category: "Utilities",     date: "2025-10-28", status: "success" },

  // ── November 2025 ──
  { id: 100000000111, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-11-01", status: "success" },
  { id: 100000000112, name: "Investment Return",   amount: 16000, type: "income",  category: "Investment",    date: "2025-11-08", status: "success" },
  { id: 100000000113, name: "Medical Checkup",     amount: 5000,  type: "expense", category: "Health",        date: "2025-11-13", status: "success" },
  { id: 100000000114, name: "Amazon Shopping",     amount: 7800,  type: "expense", category: "Shopping",      date: "2025-11-20", status: "success" },
  { id: 100000000115, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2025-11-27", status: "success" },

  // ── December 2025 ──
  { id: 100000000116, name: "Monthly Salary",      amount: 90000, type: "income",  category: "Salary",        date: "2025-12-01", status: "success" },
  { id: 100000000117, name: "Freelance Project",   amount: 28000, type: "income",  category: "Freelance",     date: "2025-12-06", status: "success" },
  { id: 100000000118, name: "Flight Ticket",       amount: 16000, type: "expense", category: "Travel",        date: "2025-12-11", status: "success" },
  { id: 100000000119, name: "Shopping Haul",       amount: 9500,  type: "expense", category: "Shopping",      date: "2025-12-18", status: "success" },
  { id: 100000000120, name: "Electricity Bill",    amount: 2800,  type: "expense", category: "Utilities",     date: "2025-12-26", status: "success" },

  // ── January 2026 ──
  { id: 100000000121, name: "Monthly Salary",      amount: 95000, type: "income",  category: "Salary",        date: "2026-01-01", status: "success" },
  { id: 100000000122, name: "Bonus Payment",       amount: 22000, type: "income",  category: "Salary",        date: "2026-01-05", status: "success" },
  { id: 100000000123, name: "Hotel Booking",       amount: 18000, type: "expense", category: "Travel",        date: "2026-01-10", status: "success" },
  { id: 100000000124, name: "Grocery Shopping",    amount: 4800,  type: "expense", category: "Food",          date: "2026-01-16", status: "success" },
  { id: 100000000125, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2026-01-22", status: "success" },

  // ── February 2026 ──
  { id: 100000000126, name: "Monthly Salary",      amount: 95000, type: "income",  category: "Salary",        date: "2026-02-01", status: "success" },
  { id: 100000000127, name: "Investment Return",   amount: 18000, type: "income",  category: "Investment",    date: "2026-02-07", status: "success" },
  { id: 100000000128, name: "Medical Insurance",   amount: 16000, type: "expense", category: "Health",        date: "2026-04-03", status: "success" },
  { id: 100000000129, name: "Amazon Shopping",     amount: 8200,  type: "expense", category: "Shopping",      date: "2026-02-19", status: "success" },
  { id: 100000000130, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2026-02-25", status: "success" },

  // ── March 2026 ──
  { id: 100000000131, name: "Monthly Salary",      amount: 95000, type: "income",  category: "Salary",        date: "2026-03-01", status: "success" },
  { id: 100000000132, name: "Freelance Project",   amount: 30000, type: "income",  category: "Freelance",     date: "2026-03-06", status: "success" },
  { id: 100000000133, name: "Flight Ticket",       amount: 14000, type: "expense", category: "Travel",        date: "2026-03-11", status: "success" },
  { id: 100000000134, name: "Udemy Course",        amount: 3499,  type: "expense", category: "Education",     date: "2026-03-16", status: "success" },
  { id: 100000000135, name: "Electricity Bill",    amount: 2900,  type: "expense", category: "Utilities",     date: "2026-03-23", status: "success" },
  { id: 100000000136, name: "Grocery Shopping",    amount: 5100,  type: "expense", category: "Food",          date: "2026-03-28", status: "success" },

  // ── April 2026 (current month) ──
  { id: 100000000137, name: "Monthly Salary",      amount: 95000, type: "income",  category: "Salary",        date: "2026-04-01", status: "success" },
  { id: 100000000138, name: "Bonus Payment",       amount: 25000, type: "income",  category: "Salary",        date: "2026-04-02", status: "success" },
  { id: 100000000139, name: "Amazon Shopping",     amount: 6500,  type: "expense", category: "Shopping",      date: "2026-04-02", status: "success" },
  { id: 100000000140, name: "Zomato Orders",       amount: 1800,  type: "expense", category: "Food",          date: "2026-04-03", status: "success" },
  { id: 100000000141, name: "Netflix",             amount: 649,   type: "expense", category: "Entertainment", date: "2026-04-03", status: "pending" },
  { id: 100000000142, name: "Gym Membership",      amount: 1200,  type: "expense", category: "Health",        date: "2026-04-04", status: "success" },
  { id: 100000000143, name: "Freelance Project",   amount: 32000, type: "income",  category: "Freelance",     date: "2026-04-04", status: "success" },
  { id: 100000000144, name: "Internet Bill",       amount: 999,   type: "expense", category: "Utilities",     date: "2026-04-05", status: "pending" },
];

// ─── 12-digit unique ID generator ────────────────────────────
export const generateId = () => {
  return Number(
    String(Date.now()).slice(-9) +
    String(Math.floor(Math.random() * 1000)).padStart(3, "0")
  );
};

export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

export const computeMonthlyData = (transactions) => {
  const monthMap = {};
  transactions.forEach((t) => {
    const d     = new Date(t.date);
    const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("en-IN", { month: "short" });
    if (!monthMap[key]) monthMap[key] = { month: label, key, income: 0, expenses: 0 };
    if (t.type === "income")  monthMap[key].income   += t.amount;
    if (t.type === "expense") monthMap[key].expenses += t.amount;
  });
  return Object.values(monthMap)
    .sort((a, b) => a.key.localeCompare(b.key))
    .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
};

export const computeSpendingByCategory = (transactions) => {
  const catMap = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!catMap[t.category]) catMap[t.category] = 0;
      catMap[t.category] += t.amount;
    });
  const total = Object.values(catMap).reduce((s, v) => s + v, 0);
  if (total === 0) return [];
  return Object.entries(catMap)
    .sort((a, b) => b[1] - a[1])
    .map(([category, amount]) => ({
      category,
      amount,
      percent: Math.round((amount / total) * 100),
      color: categoryColors[category] || "#3d8bff",
    }));
};