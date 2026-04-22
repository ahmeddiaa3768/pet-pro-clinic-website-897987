// Local storage adapter - replacing Supabase
const CATEGORIES_KEY = 'petcare_categories';
const PRODUCTS_KEY = 'petcare_products';

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  in_stock: boolean;
  featured: boolean;
  created_at: string;
}

interface SupabaseResponse<T> {
  data: T[] | null;
  error: any;
}

// Initialize default data
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Animal Health',
    description: 'Comprehensive veterinary care and health products for all animals',
    icon: 'Heart',
    slug: 'animal-health',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Animal Parks & Zoo',
    description: 'Professional zoo management and park services',
    icon: 'Trees',
    slug: 'animal-parks-zoo',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Cats & Dogs',
    description: 'Premium products and services for your feline and canine companions',
    icon: 'Dog',
    slug: 'cats-dogs',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Horses & Riding',
    description: 'Equestrian supplies and professional riding services',
    icon: 'Horse',
    slug: 'horses-riding',
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Pet Services',
    description: 'Grooming, training, and boarding services for all pets',
    icon: 'Scissors',
    slug: 'pet-services',
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Pet Stores',
    description: 'Your one-stop shop for all pet supplies and accessories',
    icon: 'ShoppingBag',
    slug: 'pet-stores',
    created_at: new Date().toISOString()
  }
];

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: '1',
    category_id: '1',
    name: 'Premium Pet Health Check',
    description: 'Comprehensive health examination including vaccinations and wellness screening',
    price: 89.99,
    image_url: 'https://images.pexels.com/photos/6235657/pexels-photo-6235657.jpeg',
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    category_id: '3',
    name: 'Professional Dog Training',
    description: 'Expert training programs for obedience and behavioral development',
    price: 299.99,
    image_url: 'https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg',
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    category_id: '4',
    name: 'Equestrian Riding Lessons',
    description: 'Professional riding instruction for all skill levels',
    price: 150.00,
    image_url: 'https://images.pexels.com/photos/1996333/pexels-photo-1996333.jpeg',
    in_stock: true,
    featured: true,
    created_at: new Date().toISOString()
  }
];

// Initialize localStorage with default data if empty
function initializeStorage() {
  if (!localStorage.getItem(CATEGORIES_KEY)) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
  }
}

// Promise-based localStorage adapter compatible with Supabase syntax
export const supabase = {
  from: (table: string) => ({
    select: (_columns: string = '*') => ({
      order: (_column: string, options?: any): Promise<SupabaseResponse<any>> => {
        return new Promise((resolve) => {
          setTimeout(() => {
            initializeStorage();
            let data: any[] = [];
            
            if (table === 'categories') {
              data = JSON.parse(localStorage.getItem(CATEGORIES_KEY) || '[]');
            } else if (table === 'products') {
              data = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
            }
            
            if (options?.ascending === false) {
              data.reverse();
            }
            
            resolve({ data, error: null });
          }, 0);
        });
      },
      eq: (_column: string, value: any) => ({
        order: (_orderColumn: string, orderOptions?: any): Promise<SupabaseResponse<any>> => {
          return new Promise((resolve) => {
            setTimeout(() => {
              initializeStorage();
              let data: any[] = [];
              
              if (table === 'products') {
                data = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
                data = data.filter((item: any) => item['featured'] === value);
                
                if (orderOptions?.ascending === false) {
                  data.reverse();
                }
              }
              
              resolve({ data, error: null });
            }, 0);
          });
        }
      })
    })
  })
};
