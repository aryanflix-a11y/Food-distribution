# NgoFood Network 🍲

NgoFood Network is a professional bridge designed to eliminate food waste in urban areas. It connects the hospitality sector (Hotels & Restaurants) with verified NGOs to ensure surplus food reaches those in need in real-time.

## 🚀 Key Features

- **Double-Sided Dashboard**: Specialized interfaces for both Restaurants (Donors) and NGOs (Receivers).
- **Real-time Inventory**: NGOs can see available food manifests instantly as they are posted.
- **In-App Coordination Chat**: Direct, real-time messaging between donor and receiver for smooth pickups.
- **Smart Tracking**: Visualization of active leads and distribution paths.
- **Organizational Roles**: Automated profile management based on organization type.
- **Security First**: Protected contact details and verified partner identifiers.

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS 4.0
- **Animations**: Motion (fka Framer Motion)
- **Backend & Database**: Firebase (Auth, Firestore)
- **Icons**: Lucide React
- **Deployment Ready**: Fully optimized for Cloud Run or Vercel.

## 📦 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- Firebase Account

### Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd ngo-food
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Firebase Configuration**:
   Create a `firebase-applet-config.json` in the root directory (or use the one exported from AI Studio) with your project credentials:
   ```json
   {
     "apiKey": "...",
     "authDomain": "...",
     "projectId": "...",
     "storageBucket": "...",
     "messagingSenderId": "...",
     "appId": "...",
     "firestoreDatabaseId": "..."
   }
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🔒 Security Rules

The project includes pre-configured Firestore Security Rules in `firestore.rules` that enforce the "Master Gate" pattern:
- Users can only modify their own profiles.
- Chat access is restricted strictly to the donor and the NGO assigned to the specific donation.
- Status updates follow a terminal state lock (available -> claimed -> completed).

## 📄 License

This project is licensed under the MIT License - feel free to build upon it and save more meals!

---

*Built with ❤️ to bridge the gap between waste and hunger.*
