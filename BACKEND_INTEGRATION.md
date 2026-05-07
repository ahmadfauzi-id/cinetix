# Backend Integration Guide

Dokumen ini menjelaskan cara mengintegrasikan UI frontend dengan backend Java/Spring Boot.

## Overview Arsitektur

```
Frontend (HTML/CSS/JavaScript)
        ↓
   (HTTP/AJAX)
        ↓
Backend (Java Spring Boot)
        ↓
  Database (MySQL)
```

## API Endpoints yang Diperlukan

### 1. Authentication APIs

#### POST `/api/auth/login`
**Request:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login berhasil",
  "token": "jwt_token_here",
  "userId": 1,
  "username": "testuser"
}
```

---

#### POST `/api/auth/register`
**Request:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registrasi berhasil",
  "userId": 1
}
```

---

### 2. Movie APIs

#### GET `/api/movies`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "MERSAL",
      "genre": "Action",
      "duration": 150,
      "rating": "PG"
    }
  ]
}
```

---

#### GET `/api/movies/{id}`
**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "MERSAL",
    "genre": "Action",
    "duration": 150,
    "rating": "PG",
    "description": "..."
  }
}
```

---

### 3. Theater APIs

#### GET `/api/theaters`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Shrishnu Theater",
      "location": "Downtown",
      "capacity": 500
    }
  ]
}
```

---

### 4. Showtime APIs

#### GET `/api/showtimes?movieId={id}&theaterId={id}&date={date}`
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "time": "7:00 AM",
      "availableSeats": 245,
      "totalSeats": 500
    }
  ]
}
```

---

### 5. Booking APIs

#### POST `/api/bookings`
**Request:**
```json
{
  "userId": 1,
  "movieId": 1,
  "theaterId": 1,
  "showTimeId": 1,
  "date": "2024-12-15",
  "noOfTickets": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking berhasil",
  "bookingId": "BK123456",
  "totalAmount": 200,
  "bookingDetails": {
    "bookingId": "BK123456",
    "movieName": "MERSAL",
    "theater": "Shrishnu",
    "date": "2024-12-15",
    "time": "7:00 AM",
    "tickets": 2,
    "fare": 200
  }
}
```

---

#### GET `/api/bookings/{bookingId}`
**Response:**
```json
{
  "success": true,
  "data": {
    "bookingId": "BK123456",
    "movieName": "MERSAL",
    "theater": "Shrishnu",
    "date": "2024-12-15",
    "time": "7:00 AM",
    "tickets": 2,
    "fare": 200,
    "status": "CONFIRMED"
  }
}
```

---

#### DELETE `/api/bookings/{bookingId}`
**Response:**
```json
{
  "success": true,
  "message": "Booking dibatalkan",
  "refundAmount": 180
}
```

---

### 6. Payment APIs

#### POST `/api/payments`
**Request:**
```json
{
  "bookingId": "BK123456",
  "amount": 200,
  "paymentMethod": "debit_card",
  "cardNumber": "1234567890123456",
  "cardHolder": "John Doe",
  "cvv": "123",
  "expMonth": "12",
  "expYear": "2025"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Pembayaran berhasil",
  "transactionId": "TXN123456",
  "status": "COMPLETED"
}
```

---

## Implementation Steps

### Step 1: Modify script.js untuk AJAX Calls

```javascript
// Base API URL
const API_BASE = 'http://localhost:8080/api';

// Login function dengan backend
async function loginUser(username, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('userId', data.userId);
            showSection('movieSelectionSection');
        } else {
            alert('Login gagal: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Login error');
    }
}

// Register function dengan backend
async function registerUser(name, email, phone, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                phone: phone,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Registrasi berhasil! Silakan login.');
            showSection('loginSection');
        } else {
            alert('Registrasi gagal: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Registration error');
    }
}

// Get movies from backend
async function loadMovies() {
    try {
        const response = await fetch(`${API_BASE}/movies`);
        const data = await response.json();
        
        if (data.success) {
            const movieSelect = document.getElementById('selectMovie');
            movieSelect.innerHTML = '<option value="">-- Choose Movie --</option>';
            
            data.data.forEach(movie => {
                const option = document.createElement('option');
                option.value = movie.id;
                option.textContent = movie.name;
                movieSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading movies:', error);
    }
}

// Get theaters from backend
async function loadTheaters() {
    try {
        const response = await fetch(`${API_BASE}/theaters`);
        const data = await response.json();
        
        if (data.success) {
            const theaterSelect = document.getElementById('selectTheatre');
            theaterSelect.innerHTML = '<option value="">-- Choose Theatre --</option>';
            
            data.data.forEach(theater => {
                const option = document.createElement('option');
                option.value = theater.id;
                option.textContent = theater.name;
                theaterSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading theaters:', error);
    }
}

// Create booking
async function createBooking(movieId, theaterId, date, time, tickets) {
    try {
        const userId = localStorage.getItem('userId');
        
        const response = await fetch(`${API_BASE}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            },
            body: JSON.stringify({
                userId: userId,
                movieId: movieId,
                theaterId: theaterId,
                date: date,
                time: time,
                noOfTickets: tickets
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('bookingId', data.bookingDetails.bookingId);
            return data.bookingDetails;
        } else {
            alert('Booking gagal: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Booking error');
    }
}

// Process payment
async function processPayment(paymentData) {
    try {
        const response = await fetch(`${API_BASE}/payments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            },
            body: JSON.stringify(paymentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Pembayaran berhasil!');
            showSection('receiptSection');
        } else {
            alert('Pembayaran gagal: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Payment error');
    }
}
```

---

### Step 2: Tambahkan Header Authorization

Untuk setiap request yang membutuhkan authentication, tambahkan header:

```javascript
headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('token')
}
```

---

### Step 3: Error Handling

```javascript
async function apiCall(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        };
        
        if (body) {
            options.body = JSON.stringify(body);
        }
        
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        
        if (response.status === 401) {
            // Token expired or invalid
            localStorage.clear();
            showSection('loginSection');
            throw new Error('Sesi Anda telah berakhir. Silakan login kembali.');
        }
        
        const data = await response.json();
        return data;
        
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}
```

---

## CORS Configuration (Backend)

Pastikan backend sudah dikonfigurasi untuk CORS:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:3000", "http://localhost:8000")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .allowedHeaders("*")
                    .allowCredentials(true);
            }
        };
    }
}
```

---

## Testing API Integration

### 1. Gunakan Postman atau Insomnia untuk test endpoints

### 2. Check browser console untuk debugging:
   - Ctrl + Shift + J (Chrome)
   - Cek Network tab untuk melihat requests

### 3. Validasi response format

---

## Security Considerations

1. **Token Storage**: Gunakan secure storage (HttpOnly cookies lebih baik)
2. **Password**: Jangan pernah send plain password, gunakan HTTPS
3. **Validation**: Validate di client dan server
4. **Rate Limiting**: Implementasi rate limiting untuk API
5. **SQL Injection**: Gunakan prepared statements
6. **XSS Prevention**: Sanitize input/output

---

## Production Checklist

- [ ] Ganti `API_BASE` ke production URL
- [ ] Implement proper error handling
- [ ] Add loading indicators
- [ ] Implement timeout handling
- [ ] Add retry logic untuk network requests
- [ ] Use environment variables untuk API URL
- [ ] Test di berbagai browser
- [ ] Performance optimization
- [ ] Security audit

---

## References

- REST API Best Practices
- Spring Boot Documentation
- JavaScript Fetch API
- JWT Authentication
- CORS Configuration

---

**Next Step:** Implement backend APIs sesuai dengan spesifikasi di atas.
