# 🚖 UCab - MERN Stack Cab Booking Application

## 📌 Project Overview

UCab is a full-stack cab booking web application developed using the MERN Stack (MongoDB, Express.js, React.js, Node.js).

The main purpose of this project is to develop a cab booking platform where users can register, login, book rides, manage their trips, and track booking status.

This project demonstrates the basic workflow of a real-world cab booking system by implementing authentication, booking management, database operations, and role-based booking status updates.

---

## 🎯 Project Objective

The main objective of UCab is to provide a simple and user-friendly cab booking experience.

The system allows users to:

👤 Create an account  
🔐 Login securely  
🚖 Book a cab  
📍 Enter pickup and drop locations  
📅 Select travel date and time  
💰 View fare details  
📋 Manage previous trips  
❌ Cancel bookings  
🔄 Track ride status  

---

## ✨ Features Implemented

The following features are implemented in UCab:

### 👤 User Module

The User Module provides all customer-side functionalities.

Implemented features:

- User Registration
- User Login
- Secure authentication
- Cab booking
- View trip history
- Cancel bookings
- Track booking status


### 🔐 Authentication

Authentication is implemented using JWT (JSON Web Token).

Used for:

- Secure user login
- User verification
- Protected routes
- Secure API access


### 🚖 Cab Booking Module

Users can book a cab by entering:

- Pickup location
- Drop location
- Cab type
- Travel date
- Travel time

After confirming the ride, booking details are stored in MongoDB.


### 🚘 Cab Types

UCab supports different cab categories:

🚕 Mini  
- Budget-friendly ride option

🚗 Sedan  
- Comfortable ride option

🚙 SUV  
- Spacious ride option for multiple passengers


### 📋 My Trips Module

My Trips allows users to view their previous and current bookings.

Users can:

- View booking history
- Check ride details
- Track booking status
- Cancel upcoming rides


### 📄 Displayed Details

Each booking displays:

- Pickup location
- Drop location
- Cab type
- Date
- Time
- Fare
- Booking status


### 🔄 Booking Status

The system maintains different booking statuses:

🟡 Pending  
- Booking created and waiting for confirmation

🔵 Confirmed  
- Ride accepted/confirmed

🟢 Completed  
- Ride successfully completed

🔴 Cancelled  
- Ride cancelled by user or admin


### ❌ Cancel Booking

Users can cancel their bookings from the My Trips section.

After cancellation:

Booking Status → Cancelled

The updated status is stored in the database.

---

## 👨‍💼 Admin Dashboard (Role-Based Simulation)

An admin dashboard is implemented to simulate how a real cab management system works.

Admin functionalities:

- View all user bookings
- View ride details
- Update booking status


### Updated Booking Status

Admin can update ride status:

Pending → Confirmed → Completed

or

Pending → Cancelled


The updated status is reflected on the user's My Trips page.


Note:
The Admin Dashboard is a role-based simulation developed for project demonstration. It represents the booking management workflow of a real cab application but does not include a real company admin panel, live drivers, or fleet management.

---

## 🔄 Admin Simulation Flow

Admin Dashboard  
⬇️  
Fetch User Bookings  
⬇️  
View Ride Details  
⬇️  
Update Booking Status  
⬇️  
Status Stored in Database  
⬇️  
User Views Updated Status


---

## 🏗️ Application Architecture

React.js Frontend

⬇️

Axios API Requests

⬇️

Node.js + Express.js Backend

⬇️

MongoDB Database


---

## 🛠️ Technologies Used

### Frontend

⚛️ React.js  
🎨 CSS  
✨ Framer Motion  


### Backend

🟢 Node.js  
🚀 Express.js  


### Database

🍃 MongoDB  


### Authentication

🔐 JWT  


### Tools

💻 VS Code  
📮 Postman  
🐙 GitHub  
📦 npm  


---

## 🌍 Real World Relation

UCab is inspired by real-world cab booking applications like Uber and Ola.

Real-world workflow:

Customer Books Ride  
⬇️  
Driver/Admin Receives Request  
⬇️  
Ride Accepted  
⬇️  
Trip Started  
⬇️  
Trip Completed


UCab follows a similar workflow:

User Creates Booking  
⬇️  
Booking Stored in Database  
⬇️  
Admin Simulation Updates Status  
⬇️  
User Views Updated Ride Status


---

## ⚠️ Current Limitations

The current version is a project-level implementation.

Real-world features not included:

❌ Real-time driver tracking  
❌ Google Maps integration  
❌ Live location updates  
❌ Online payment gateway  
❌ Real driver application  
❌ Real company admin panel  
❌ Distance-based dynamic fare calculation  
❌ Push notifications  


---

## 🚀 Future Enhancements

Possible improvements:

📍 Google Maps integration  
🚗 Real-time ride tracking  
💳 Online payment system  
👨‍✈️ Driver application  
🔔 Push notifications  
⭐ User ratings and reviews  
📊 Advanced analytics dashboard