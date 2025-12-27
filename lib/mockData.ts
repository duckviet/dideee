import { Category, Meal, Order, UserProfile, WeatherMood } from '@/types';
import { colors } from '@/constants/colors';

export const mockCategories: Category[] = [
  { id: '1', name: 'Mỳ Quảng', icon: '🍜' },
  { id: '2', name: 'Cơm', icon: '🍚' },
  { id: '3', name: 'Bánh', icon: '🥖' },
  { id: '4', name: 'Nước', icon: '🥤' },
];

export const mockMeals: Meal[] = [
  {
    id: '1',
    category_id: '1',
    name: 'Mỳ Quảng Đặc Biệt',
    description: 'Mỳ quảng với tôm, thịt, trứng cút và rau sống',
    image_url: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
    price: 45000,
    weather_moods: ['Nắng', 'Mưa'],
  },
  {
    id: '2',
    category_id: '2',
    name: 'Cơm Gà Xối Mỡ',
    description: 'Cơm trắng nấu từ cơm hạt mới với gà nướng',
    image_url: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg',
    price: 55000,
    weather_moods: ['Nắng'],
  },
  {
    id: '3',
    category_id: '2',
    name: 'Cơm Tấm Sườn',
    description: 'Cơm tấm với sườn nướng, trứng, dưa leo',
    image_url: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg',
    price: 50000,
    weather_moods: ['Nắng', 'Mưa'],
  },
  {
    id: '4',
    category_id: '3',
    name: 'Bánh Mì Thịt',
    description: 'Bánh mì giòn với pâté, thịt, rau sống',
    image_url: 'https://images.pexels.com/photos/3621520/pexels-photo-3621520.jpeg',
    price: 25000,
    weather_moods: ['Nắng'],
  },
  {
    id: '5',
    category_id: '3',
    name: 'Bánh Chưng',
    description: 'Bánh chưng truyền thống với nhân thịt đậu xanh',
    image_url: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
    price: 30000,
    weather_moods: ['Mưa', 'Lạnh'],
  },
  {
    id: '6',
    category_id: '4',
    name: 'Nước Mía',
    description: 'Nước mía tươi mát',
    image_url: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg',
    price: 15000,
    weather_moods: ['Nắng'],
  },
  {
    id: '7',
    category_id: '4',
    name: 'Cà Phê Đen',
    description: 'Cà phê đen đậm đà',
    image_url: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    price: 20000,
    weather_moods: ['Đêm', 'Mưa'],
  },
  {
    id: '8',
    category_id: '1',
    name: 'Bánh Canh',
    description: 'Bánh canh cua và tôm',
    image_url: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg',
    price: 40000,
    weather_moods: ['Mưa', 'Lạnh'],
  },
];

export const mockWeatherMoods: WeatherMood[] = [
  { id: '1', name: 'Nắng', description: 'Sunny and warm', emoji: '☀️', color: colors.accent },
  { id: '2', name: 'Mưa', description: 'Rainy day', emoji: '🌧️', color: colors.secondary },
  { id: '3', name: 'Lạnh', description: 'Cold weather', emoji: '❄️', color: colors.waveLight },
  { id: '4', name: 'Đêm', description: 'Night time', emoji: '🌙', color: colors.primary },
];

export const mockUserProfile: UserProfile = {
  id: 'user-123',
  email: 'test@gmail.com',
  full_name: 'Nguyễn Văn A',
  phone: '0123456789',
  avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
};

export const mockOrders: Order[] = [
  {
    id: '1',
    user_id: 'user-123',
    meal_id: '1',
    quantity: 1,
    total_price: 45000,
    status: 'completed',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '2',
    user_id: 'user-123',
    meal_id: '3',
    quantity: 2,
    total_price: 100000,
    status: 'pending',
    created_at: new Date().toISOString(),
  },
];
