// Dummy product data for POS
export const categories = [
  { id: 'all', name: 'အားလုံး', icon: '🏷️' },
  { id: 'food', name: 'အစားအသောက်', icon: '🍔' },
  { id: 'drinks', name: 'အဖျော်ယမကာ', icon: '🥤' },
  { id: 'snacks', name: 'မုန့်', icon: '🍿' },
  { id: 'electronics', name: 'လျှပ်စစ်ပစ္စည်း', icon: '📱' },
]

export const products = [
  // Food
  { id: 1, name: 'ကြက်သားထမင်း', price: 3500, category: 'food', image: '🍛', stock: 50 },
  { id: 2, name: 'ဝက်သားထမင်း', price: 4000, category: 'food', image: '🍖', stock: 30 },
  { id: 3, name: 'ငါးကြော်', price: 5000, category: 'food', image: '🐟', stock: 25 },
  { id: 4, name: 'ခေါက်ဆွဲကြော်', price: 2500, category: 'food', image: '🍜', stock: 40 },
  { id: 5, name: 'မုန့်ဟင်းခါး', price: 2000, category: 'food', image: '🍲', stock: 35 },
  { id: 6, name: 'ဆန်ပြုတ်', price: 1500, category: 'food', image: '🥣', stock: 45 },
  
  // Drinks
  { id: 7, name: 'လက်ဖက်ရည်', price: 800, category: 'drinks', image: '🍵', stock: 100 },
  { id: 8, name: 'ကော်ဖီ', price: 1500, category: 'drinks', image: '☕', stock: 80 },
  { id: 9, name: 'နို့လက်ဖက်ရည်', price: 1200, category: 'drinks', image: '🥛', stock: 60 },
  { id: 10, name: 'သံပုရာရည်', price: 1000, category: 'drinks', image: '🍋', stock: 70 },
  { id: 11, name: 'ကိုကာကိုလာ', price: 800, category: 'drinks', image: '🥤', stock: 120 },
  { id: 12, name: 'ရေသန့်', price: 300, category: 'drinks', image: '💧', stock: 200 },
  
  // Snacks
  { id: 13, name: 'အာလူးကြော်', price: 1500, category: 'snacks', image: '🍟', stock: 50 },
  { id: 14, name: 'ပေါက်ပြဲ', price: 500, category: 'snacks', image: '🍿', stock: 80 },
  { id: 15, name: 'ချောကလက်', price: 1000, category: 'snacks', image: '🍫', stock: 60 },
  { id: 16, name: 'ကွတ်ကီး', price: 800, category: 'snacks', image: '🍪', stock: 70 },
  { id: 17, name: 'အိုးကြော်', price: 600, category: 'snacks', image: '🥜', stock: 90 },
  
  // Electronics
  { id: 18, name: 'နားကြပ်', price: 15000, category: 'electronics', image: '🎧', stock: 20 },
  { id: 19, name: 'ဖုန်းအိတ်', price: 5000, category: 'electronics', image: '📱', stock: 30 },
  { id: 20, name: 'အားသွင်းကြိုး', price: 3000, category: 'electronics', image: '🔌', stock: 40 },
  { id: 21, name: 'Power Bank', price: 25000, category: 'electronics', image: '🔋', stock: 15 },
]

// Payment methods
export const paymentMethods = [
  { id: 'cash', name: 'ငွေသား', icon: '💵' },
  { id: 'kpay', name: 'KBZ Pay', icon: '📲' },
  { id: 'wave', name: 'Wave Money', icon: '📱' },
  { id: 'card', name: 'ကတ်', icon: '💳' },
]

// Format price in Myanmar Kyat
export const formatPrice = (price) => {
  return new Intl.NumberFormat('my-MM').format(price) + ' Ks'
}

// Generate receipt number
export const generateReceiptNo = () => {
  const date = new Date()
  const prefix = 'POS'
  const timestamp = date.getTime().toString().slice(-6)
  return `${prefix}-${timestamp}`
}
