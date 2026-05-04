# Rifa's Lux - Luxury Fashion E-Commerce Platform

A modern, brutalist-themed luxury fashion e-commerce platform built with React, TypeScript, and Tailwind CSS. Features 3D product viewing, Ghana mobile money payments (MTN MoMo, Telecel), and comprehensive admin management.

![Rifa's Lux Preview](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80)

## ✨ Features

### For Customers
- 🎯 **Modern Brutalist Design** - Bold aesthetics with smooth transitions
- 👗 **Product Categories** - Streetwear, Women, Intimates, Fragrance, Thrift, Official
- 📺 **3D Product Viewer** - Interactive 3D models with rotation and zoom
- 💳 **Ghana Mobile Money** - MTN MoMo & Telecel Cash integration
- 🛒 **Shopping Cart** - Persistent cart with quantity management
- ❤️ **Wishlist** - Save favorite items for later
- 🔍 **Advanced Filtering** - Filter by category, price, size
- 📱 **Fully Responsive** - Optimized for mobile and desktop

### For Admins
- 📊 **Dashboard** - Real-time sales and inventory analytics
- 📦 **Product Management** - Add, edit, delete products
- 📝 **Inventory Control** - Set stock levels, limited editions
- 📰 **Category Management** - Organize by category and subcategory
- 💼 **Order Management** - Track and update order statuses
- 👥 **Customer Management** - View customer data

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **State Management**: Zustand with persistence
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Backend**: Express.js (Node.js)
- **Security**: Helmet, Rate Limiting, JWT

## 📁 Project Structure

```
rifas-lux/
├── src/
│   ├── components/          # React components
│   │   ├── Product3DViewer.tsx  # 3D product display
│   │   ├── ProductCard.tsx      # Product card component
│   │   ├── Navigation.tsx       # Site navigation
│   │   ├── Cart.tsx             # Shopping cart
│   │   ├── PaymentModal.tsx     # Payment interface
│   │   └── Hero.tsx             # Hero section
│   ├── pages/               # Page components
│   │   ├── Home.tsx             # Homepage
│   │   ├── Shop.tsx             # Shop page
│   │   ├── ProductDetail.tsx    # Product details
│   │   ├── Login.tsx            # Login page
│   │   ├── Register.tsx         # Registration
│   │   └── admin/               # Admin pages
│   │       ├── Dashboard.tsx
│   │       └── Products.tsx
│   ├── store/               # Zustand store
│   ├── types/               # TypeScript types
│   └── App.tsx              # Main app component
├── server/              # Backend API
├── public/              # Static assets
└── docs/                # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/rifas-lux.git
cd rifas-lux
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

This will start both the frontend (Vite) and backend (Express) servers concurrently.

4. **Open in browser**
```
http://localhost:5173
```

### Demo Credentials

**Admin Account:**
- Email: `admin@rifaslux.com`
- Password: `admin123`

**Customer Account:**
- Register a new account or use any email with 6+ character password

## 🎨 Design System

### Colors
- `--lux-black`: #0a0a0a (Primary background)
- `--lux-charcoal`: #1a1a1a (Secondary background)
- `--lux-gray`: #2d2d2d (Borders, dividers)
- `--lux-gold`: #d4af37 (Primary accent)
- `--lux-silver`: #c0c0c0 (Secondary text)
- `--lux-light`: #f5f5f5 (Primary text)
- `--lux-accent`: #ff3366 (Alerts, CTAs)

### Typography
- **Display**: Playfair Display (Headings)
- **Body**: Inter (Body text)
- **Mono**: JetBrains Mono (Labels, prices)

### Design Philosophy
- **Brutalist**: Bold borders, stark contrasts, raw aesthetics
- **Luxury**: Gold accents, elegant typography, premium feel
- **Modern**: Smooth animations, 3D interactions, responsive design

## 💳 Payment Integration

The platform supports Ghana's mobile money services:

### MTN MoMo
- Phone format: 024 XXX XXXX
- Instant payment confirmation
- Secure transaction processing

### Telecel Cash
- Phone format: 023 XXX XXXX
- Seamless integration
- Real-time status updates

## 💾 Database Schema

### Products
```typescript
{
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  images: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockCount: number;
  isLimited: boolean;
  limitedCount?: number;
  soldCount: number;
  tags: string[];
  featured: boolean;
}
```

### Orders
```typescript
{
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  shipping: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered';
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentMethod: 'momo' | 'telecel';
  paymentPhone: string;
}
```

## 🛡️ Security Features

- 🔐 **Helmet.js** - Security headers
- 🔒 **Rate Limiting** - Prevent brute force attacks
- 🔐 **JWT Authentication** - Secure token-based auth
- 🔍 **Input Validation** - Form validation on client and server
- 🔒 **CORS Protection** - Configured for security
- 🖼️ **XSS Protection** - Sanitized inputs

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 SEO & Performance

- Semantic HTML structure
- Optimized images with lazy loading
- Smooth scroll behavior
- Fast page transitions
- Meta tags for social sharing

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | User login |
| GET | /api/products | Get all products |
| POST | /api/products | Create product (admin) |
| PUT | /api/products/:id | Update product (admin) |
| DELETE | /api/products/:id | Delete product (admin) |
| GET | /api/orders | Get all orders (admin) |
| POST | /api/orders | Create order |
| POST | /api/payment/momo | Process MoMo payment |

## 📋 Environment Variables

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-secret-key
MOMO_API_KEY=your-momo-key
TELECEL_API_KEY=your-telecel-key
```

## 🎨 Customization

### Adding New Categories

1. Update `categories` array in `src/pages/admin/Products.tsx`
2. Add subcategories to `subcategories` object
3. Update navigation in `src/components/Navigation.tsx`

### Changing Colors

1. Edit `tailwind.config.js` colors section
2. Update CSS variables in `src/index.css`

### Adding Payment Providers

1. Add new provider to `PaymentModal.tsx`
2. Implement backend handler in `server/index.js`

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📉 Future Enhancements

- [ ] Live chat with Socket.io
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] AI product recommendations
- [ ] AR try-on feature

## 📖 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Support

For support, email support@rifaslux.com or join our Slack channel.

---

Built with ❤️ by the Rifa's Lux Team
