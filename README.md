# # ⛽ Gracious Fuel Movers
### Fuel Transportation, Powered by Pi Network

Gracious Fuel Movers is a fuel delivery and transportation app built on Pi Network.
Customers can order diesel, petrol, and paraffin, track their tanker in real-time,
and pay securely with Pi (π).

> Moving Fuel With Grace, Speed & Trust.

---

## 🚀 Features

- **Book Fuel Delivery** - Diesel, Petrol, Paraffin for homes, businesses, farms & mines
- **Real-Time Tracking** - Track your tanker driver live on the map
- **Pay With Pi** - Fast, secure Pi payments via Pi SDK
- **Driver App** - Drivers accept jobs, update delivery status
- **Admin Dashboard** - Manage orders, fleet, drivers & pricing
- **Price Calculator** - Get instant quote by litres + distance
- **Proof of Delivery** - Photo + signature + Pi transaction ID

## 🛠 Tech Stack

- **Frontend:** React.js / Next.js
- **Backend:** Node.js + Express
- **Database:** MongoDB / Firebase
- **Payments:** Pi Network SDK
- **Maps:** Google Maps / Mapbox
- **Auth:** Pi Authentication

## 📱 How It Works

1.  Customer opens app and logs in with Pi
2.  Customer selects fuel type, litres, and delivery location
3.  App calculates price in Pi + ZAR
4.  Customer pays with Pi
5.  Nearest driver is assigned
6.  Customer tracks delivery live
7.  Driver delivers, customer confirms, Pi is released

## 💰 Fuel Types & Pricing

| Fuel Type | Use Case |
| --- | --- |
| Diesel | Trucks, Generators, Farms, Mines |
| Petrol 95 / 93 | Cars, Bakkies, Small Business |
| Paraffin | Homes, Heating, Cooking |
| Lubricants | Fleet Maintenance |

*Pricing is dynamic based on litres, distance, and current Pi rate.*

## 🔐 Pi Network Integration

This app uses Pi SDK for:
- Pi Authentication (`Pi.authenticate`)
- Pi Payments (`Pi.createPayment`)
- Pi Wallet Verification

```js
// Example: Pi Payment
const payment = await window.Pi.createPayment({
  amount: 12.5,
  memo: "Gracious Fuel Movers - 500L Diesel Delivery",
  metadata: { orderId: "GFM-001", litres: 500 }
});
Fuel Distributions Network 
