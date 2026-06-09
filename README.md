# ⚽ FIFA 2026 BetZone — সেটআপ গাইড

## 🔥 Firebase সেটআপ (বাধ্যতামূলক)

### ধাপ ১: Firebase Project তৈরি করুন
1. https://console.firebase.google.com যান
2. "Add project" ক্লিক করুন
3. Project নাম দিন: `fifa2026-betzone`
4. Google Analytics চালু করুন (ঐচ্ছিক)

### ধাপ ২: Authentication চালু করুন
1. বাম মেনু → **Authentication** → **Get started**
2. **Sign-in method** ট্যাব → **Google** এনাবল করুন
3. Project support email দিন → **Save**

### ধাপ ৩: Firestore Database তৈরি করুন
1. বাম মেনু → **Firestore Database** → **Create database**
2. **Start in test mode** সিলেক্ট করুন (Development এর জন্য)
3. Location: `asia-south1` (Mumbai, বাংলাদেশের কাছে)

### ধাপ ৪: Firebase Config নিন
1. Project Settings (⚙️) → **General** ট্যাব
2. "Your apps" সেকশনে → **</>** (Web) ক্লিক
3. App nickname: `betzone-web`
4. **Register app** → Config কপি করুন

### ধাপ ৫: `firebase-config.js` আপডেট করুন
```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",           // আপনার কী
  authDomain: "fifa2026-betzone.firebaseapp.com",
  projectId: "fifa2026-betzone",
  storageBucket: "fifa2026-betzone.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc..."
};
```

### ধাপ ৬: Firestore Security Rules
Firebase Console → Firestore → **Rules** ট্যাবে নিচের rules বসান:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users: নিজের ডেটা পড়তে/লিখতে পারবে
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null;
    }
    // Bets: নিজের বেট তৈরি ও পড়া
    match /bets/{betId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null;
      allow update, delete: if false; // Admin only via SDK
    }
    // Transactions
    match /transactions/{txId} {
      allow create, read: if request.auth != null;
    }
    // Matches (read-only for users)
    match /matches/{matchId} {
      allow read: if true;
      allow write: if false; // Admin only
    }
  }
}
```

---

## 🚀 ওয়েবসাইট চালু করুন

### লোকাল টেস্ট:
```bash
# Python দিয়ে
python -m http.server 8000
# অথবা Node.js দিয়ে  
npx serve .
```

তারপর: http://localhost:8000

### Hosting (Firebase Hosting):
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

---

## 📁 ফাইল স্ট্রাকচার

```
fifa-betting/
├── index.html          # মূল ওয়েবসাইট
├── admin.html          # অ্যাডমিন প্যানেল
├── style.css           # স্টাইল
├── app.js              # মূল অ্যাপ লজিক
├── data.js             # FIFA 2026 ম্যাচ ডেটা
├── firebase-config.js  # Firebase সেটআপ ← আপডেট করুন
└── README.md           # এই ফাইল
```

---

## 🔑 অ্যাডমিন প্যানেল

- **URL**: `admin.html` (ফুটারের Admin লিংক)
- **Username**: `admin`
- **Password**: `admin123`
- পাসওয়ার্ড Settings পেজ থেকে পরিবর্তন করা যাবে

---

## ✨ ফিচার তালিকা

| ফিচার | স্ট্যাটাস |
|-------|----------|
| Google Login | ✅ |
| লাইভ বেটিং | ✅ |
| ম্যাচ সময়সূচি | ✅ |
| গ্রুপ স্ট্যান্ডিংস | ✅ |
| নকআউট ব্র্যাকেট | ✅ |
| ডিপোজিট/উইথড্রো | ✅ |
| অ্যাডমিন প্যানেল | ✅ |
| ফলাফল এন্ট্রি | ✅ |
| স্বয়ংক্রিয় পে-আউট | ✅ |
| বেট ইতিহাস | ✅ |
| রেসপন্সিভ ডিজাইন | ✅ |

---

## ⚠️ গুরুত্বপূর্ণ নোট

- এটি **বিনোদনমূলক** উদ্দেশ্যে তৈরি
- Production এ Firestore rules কঠোর করুন
- Admin password অবশ্যই পরিবর্তন করুন
- Real money transaction এর জন্য Payment Gateway integrate করুন
