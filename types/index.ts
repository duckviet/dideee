export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Meal {
  id: string;
  category_id: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  weather_moods: string[];
}

export interface Order {
  id: string;
  user_id: string;
  meal_id: string;
  quantity: number;
  total_price: number;
  status: string;
  created_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  meal_id: string;
}

export interface UserProfile {
  id: string;
  email?: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
}

export interface WeatherMood {
  id: string;
  name: string;
  description: string;
  emoji: string;
  color: string;
}
