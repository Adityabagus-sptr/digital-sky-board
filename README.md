<div align="center">

![Digital Sky Board Banner](.github/hero-banner.png)

# ✈️ Digital Sky Board
### Flight Information Display System (FIDS)

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/digital-sky-board)
[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?logo=laravel)](https://laravel.com)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js)](https://nextjs.org)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker)](https://www.docker.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

**Professional Flight Information Display System with Microservices Architecture**

[🚀 Quick Start](#-quick-start) • [📖 Documentation](#-features) • [🛠️ Tech Stack](#-tech-stack) • [🐛 Troubleshooting](#-troubleshooting)

</div>

---

## 🌟 Overview

**Digital Sky Board** adalah sistem papan informasi penerbangan digital yang modern dan profesional, dibangun dengan arsitektur microservices menggunakan Docker. Sistem ini menampilkan informasi penerbangan secara real-time dengan tampilan yang menarik dan mudah digunakan, cocok untuk bandara, kantor maskapai, atau proyek edukasi.

### ✨ Highlights

- 🎯 **Real-time Updates** - Auto-refresh setiap 30 detik
- 🔐 **Secure Authentication** - Laravel Sanctum untuk keamanan API
- 🐳 **Docker Ready** - Deploy dengan satu perintah
- 📱 **Responsive Design** - Tampil sempurna di semua perangkat
- 🎨 **Modern UI** - Glassmorphism dengan animasi smooth
- ⚡ **High Performance** - Optimized untuk kecepatan

---

## 🖼️ Features Showcase

<div align="center">

![Features](.github/features.png)

**1. Real-time Flight Board** | **2. Admin Dashboard** | **3. Mobile Responsive** | **4. Secure Login**

</div>

### 🎯 Key Features

#### 🛫 Public Display Board
- ✅ Real-time flight information dengan auto-refresh
- ✅ Live clock display dengan timezone support
- ✅ Professional airport styling dengan animasi status
- ✅ Status penerbangan dinamis (Boarding, Delayed, Departed, dll)
- ✅ Responsive design untuk berbagai ukuran layar

#### 🔐 Admin Dashboard
- ✅ Secure authentication dengan Laravel Sanctum
- ✅ Complete CRUD operations untuk data penerbangan
- ✅ Smart dropdowns & auto-fill untuk input data
- ✅ Form validation yang comprehensive
- ✅ Real-time data synchronization
- ✅ Upload airline logos

#### 📊 Flight Information
Setiap penerbangan mencakup:
- Flight number & airline code
- Airline name dengan logo
- Destination & IATA code
- Scheduled, estimated, dan actual times
- Gate & terminal information
- Flight status dengan color coding
- Aircraft type
- Remarks/notes

---

## 🏗️ Architecture

<div align="center">

![Architecture Diagram](.github/architecture.png)

**Microservices Architecture dengan 5 Docker Containers**

</div>

### 🐳 Docker Services

| Service | Technology | Port | Description |
|---------|-----------|------|-------------|
| **ui-digiboard** | Next.js 14 + TypeScript | 3000 | Frontend application dengan public display & admin dashboard |
| **api-digiboard** | Laravel 11 + PHP 8.2 | 8000 | RESTful API backend dengan Sanctum authentication |
| **db-digiboard** | MySQL 8.0 | 3306 | Database server untuk penyimpanan data |
| **assets-digiboard** | Nginx | 8080 | Static file server untuk airline logos & images |
| **phpmyadmin-digiboard** | PHPMyAdmin | 8081 | Database management tool (dev mode only) |

---

## 🛠️ Tech Stack

<div align="center">

![Tech Stack](.github/tech-stack.png)

</div>

### Frontend
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type-safe JavaScript
- **Custom CSS** - Glassmorphism design system
- **React 18** - Latest React features

### Backend
- **Laravel 11** - Modern PHP framework
- **Laravel Sanctum** - API authentication
- **PHP 8.2** - Latest PHP version
- **RESTful API** - Clean API architecture

### Database & Infrastructure
- **MySQL 8.0** - Relational database
- **Docker & Docker Compose** - Containerization
- **Nginx** - Web server & reverse proxy
- **Supervisor** - Process manager

---

## 🚀 Quick Start

### Prerequisites

```bash
✅ Docker Desktop installed and running
✅ Ports 3000, 8000, 8080, 8081, 3306 available
✅ Minimum 2GB RAM available
✅ Git installed
```

### Installation

#### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/digital-sky-board.git
cd digital-sky-board
```

#### 2️⃣ Setup Environment Files

```bash
# Laravel API
copy api-digiboard\.env.example api-digiboard\.env

# Next.js Frontend
copy ui-digiboard\.env.example ui-digiboard\.env.local
```

#### 3️⃣ Build Docker Containers

```bash
docker-compose build
```

#### 4️⃣ Start Services

**Development Mode** (dengan PHPMyAdmin):
```bash
docker-compose --profile dev up -d
```

**Production Mode** (tanpa PHPMyAdmin):
```bash
docker-compose up -d
```

#### 5️⃣ Setup Laravel Backend

```bash
# Enter Laravel container
docker exec -it api-digiboard bash

# Install dependencies
composer install

# Generate application key
php artisan key:generate

# Run migrations and seed database
php artisan migrate --seed

# Create storage link
php artisan storage:link

# Exit container
exit
```

#### 6️⃣ Install Frontend Dependencies

```bash
docker exec -it ui-digiboard npm install
```

#### 7️⃣ Access Application

| Service | URL | Description |
|---------|-----|-------------|
| 🖥️ **Public Display** | http://localhost:3000 | Flight information board |
| 🔐 **Admin Login** | http://localhost:3000/login | Admin authentication |
| 📊 **Admin Dashboard** | http://localhost:3000/admin/dashboard | Flight management |
| 🔌 **API Endpoint** | http://localhost:8000/api | RESTful API |
| 🖼️ **Assets Server** | http://localhost:8080 | Static files |
| 🗄️ **PHPMyAdmin** | http://localhost:8081 | Database management |

---

## 🔐 Default Credentials

```
📧 Email: admin@digiboard.com
🔑 Password: admin123
```

> ⚠️ **Important:** Ganti credentials default setelah deployment!

---

## 📁 Project Structure

```
digital-sky-board/
├── 📄 docker-compose.yml              # Docker orchestration
├── 📄 .env                            # Docker environment
│
├── 📁 ui-digiboard/                   # Next.js Frontend
│   ├── 📁 src/
│   │   ├── 📁 app/                    # Next.js 14 App Router
│   │   │   ├── page.tsx              # Public display board
│   │   │   ├── 📁 login/             # Login page
│   │   │   └── 📁 admin/             # Protected admin area
│   │   ├── 📁 components/            # React components
│   │   │   ├── FlightBoard.tsx       # Main display
│   │   │   ├── FlightRow.tsx         # Flight row
│   │   │   └── StatusBadge.tsx       # Status indicator
│   │   ├── 📁 lib/                   # Utilities
│   │   │   ├── api.ts                # API client
│   │   │   ├── auth.ts               # Auth helpers
│   │   │   └── types.ts              # TypeScript types
│   │   └── 📁 styles/
│   │       └── globals.css           # Custom styles
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── 📁 api-digiboard/                  # Laravel Backend
│   ├── 📁 app/
│   │   ├── 📁 Models/
│   │   │   ├── User.php
│   │   │   └── Flight.php
│   │   └── 📁 Http/Controllers/
│   │       ├── AuthController.php
│   │       ├── FlightController.php
│   │       └── UploadController.php
│   ├── 📁 database/
│   │   ├── 📁 migrations/
│   │   └── 📁 seeders/
│   │       ├── UserSeeder.php
│   │       └── FlightSeeder.php
│   ├── 📁 routes/
│   │   └── api.php                   # API routes
│   ├── 📁 config/
│   │   ├── cors.php                  # CORS config
│   │   └── sanctum.php               # Auth config
│   └── composer.json
│
├── 📁 db-digiboard/                   # MySQL Database
│   └── 📄 README.md
│
└── 📁 assets-digiboard/               # Static Assets
    └── 📁 public/
        └── 📁 airlines/               # Airline logos
            ├── garuda.png
            ├── lion.png
            ├── citilink.png
            ├── airasia.png
            └── default.png
```

---

## 🔌 API Documentation

### Public Endpoints

```http
GET /api/flights
```
Mendapatkan semua data penerbangan (tidak perlu authentication)

### Authentication Endpoints

```http
POST /api/login
Content-Type: application/json

{
  "email": "admin@digiboard.com",
  "password": "admin123"
}
```

```http
POST /api/logout
Authorization: Bearer {token}
```

```http
GET /api/user
Authorization: Bearer {token}
```

### Flight Management (Protected)

```http
# Create Flight
POST /api/flights
Authorization: Bearer {token}
Content-Type: application/json

{
  "flight_number": "GA123",
  "airline_code": "GA",
  "airline_name": "Garuda Indonesia",
  "destination": "Singapore",
  "destination_code": "SIN",
  "scheduled_time": "14:30",
  "estimated_time": "14:30",
  "gate": "A12",
  "terminal": "3",
  "status": "Scheduled",
  "aircraft_type": "Boeing 737-800",
  "remarks": "On time"
}
```

```http
# Update Flight
PUT /api/flights/{id}
Authorization: Bearer {token}
```

```http
# Delete Flight
DELETE /api/flights/{id}
Authorization: Bearer {token}
```

### File Upload

```http
POST /api/upload/airline-logo
Authorization: Bearer {token}
Content-Type: multipart/form-data

{
  "logo": <file>
}
```

---

## 🎨 Design System

### Color Palette

**Board Theme:**
```css
--bg-dark: #0B1120;      /* Main background */
--bg-navy: #1A2332;      /* Cards and headers */
--border-blue: #2D3E50;  /* Borders */
--accent-blue: #3B82F6;  /* Highlights */
```

**Flight Status Colors:**
```css
--status-scheduled: #64748B;  /* Gray */
--status-checkin: #3B82F6;    /* Blue */
--status-boarding: #10B981;   /* Green (animated pulse) */
--status-delayed: #EF4444;    /* Red (blinking) */
--status-departed: #6366F1;   /* Purple */
--status-cancelled: #DC2626;  /* Dark Red */
--status-landed: #8B5CF6;     /* Violet */
```

### Typography

- **Display Board:** Orbitron (digital airport look)
- **Flight Numbers:** JetBrains Mono (monospace)
- **Admin UI:** Inter (clean and modern)

---

## 🛠️ Development

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f ui-digiboard
docker-compose logs -f api-digiboard
docker-compose logs -f db-digiboard
```

### Rebuild After Changes

```bash
# Rebuild specific service
docker-compose build ui-digiboard
docker-compose build api-digiboard

# Restart service
docker-compose restart ui-digiboard
docker-compose restart api-digiboard
```

### Stop Services

```bash
# Stop all services
docker-compose --profile dev down

# Stop and remove volumes
docker-compose --profile dev down -v
```

### Database Management

Access PHPMyAdmin di http://localhost:8081 (dev mode):
- **Server:** `db-digiboard`
- **Username:** `laravel_user`
- **Password:** `laravel_password`

### Run Laravel Commands

```bash
# Enter container
docker exec -it api-digiboard bash

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Create new migration
php artisan make:migration create_table_name

# Create new controller
php artisan make:controller ControllerName
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Check what's using the port (Windows)
netstat -ano | findstr :3000
netstat -ano | findstr :8000

# Kill the process
taskkill /PID <PID> /F

# Or change ports in docker-compose.yml
```

### Database Connection Failed

```bash
# Check if database container is healthy
docker-compose ps

# Restart database
docker-compose restart db-digiboard

# Check logs
docker-compose logs db-digiboard

# Recreate database
docker-compose down -v
docker-compose --profile dev up -d
```

### Frontend Can't Connect to API

1. ✅ Verify API is running: http://localhost:8000/api/flights
2. ✅ Check CORS configuration in `api-digiboard/config/cors.php`
3. ✅ Ensure `.env.local` has correct `NEXT_PUBLIC_API_URL`
4. ✅ Restart both containers:
   ```bash
   docker-compose restart ui-digiboard api-digiboard
   ```

### Docker Build Fails

```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check Docker Desktop is running
```

### Permission Errors (Laravel)

```bash
# Enter container
docker exec -it api-digiboard bash

# Fix permissions
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

---

## 🚢 Production Deployment

### Preparation

1. **Update Environment Variables**
   ```bash
   # api-digiboard/.env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://yourdomain.com
   
   # ui-digiboard/.env.local
   NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
   ```

2. **Build Production Images**
   ```bash
   docker-compose build --no-cache
   ```

3. **Start Production Services**
   ```bash
   docker-compose up -d
   ```

4. **Setup SSL with Nginx/Traefik**
   - Configure reverse proxy
   - Setup Let's Encrypt certificates
   - Enable HTTPS redirect

5. **Security Checklist**
   - ✅ Change default admin credentials
   - ✅ Disable debug mode
   - ✅ Setup firewall rules
   - ✅ Enable rate limiting
   - ✅ Regular database backups
   - ✅ Monitor logs

---

## 📊 Performance Optimization

### Frontend
- ✅ Next.js automatic code splitting
- ✅ Image optimization dengan Next.js Image
- ✅ CSS minification
- ✅ Lazy loading components

### Backend
- ✅ Laravel query optimization
- ✅ Database indexing
- ✅ API response caching
- ✅ Nginx gzip compression

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Inspired by real airport flight information display systems
- Built with modern web technologies
- Designed for educational and commercial use

---

## 📞 Support

Jika Anda memiliki pertanyaan atau menemukan bug, silakan:
- 🐛 [Open an issue](https://github.com/yourusername/digital-sky-board/issues)
- 💬 [Start a discussion](https://github.com/yourusername/digital-sky-board/discussions)
- 📧 Email: support@digiboard.com

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

Made with ❤️ for aviation enthusiasts and developers

[⬆ Back to Top](#-digital-sky-board)

</div>
