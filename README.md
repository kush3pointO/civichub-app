# CivicHub

**Find your government, fast.**

CivicHub is a mobile app that aggregates and organizes civic complaint information from Indian government websites, making it easy for citizens to find who to contact for issues like potholes, garbage collection, water supply, and more.

## 🎯 Vision

We are **NOT** a complaint portal. We are a **directory and navigator** for government services - like Google Maps for civic administration.

- ✅ Aggregate official government contact information
- ✅ Organize by location and issue type
- ✅ Show escalation paths
- ❌ Do NOT file complaints on behalf of users
- ❌ Do NOT track complaint resolution
- ❌ Do NOT claim responsibility for government services

## 📱 Features

### For Citizens:
- **Location-based**: Start with your city and ward
- **Issue-specific contacts**: Direct phone/email for each problem type
- **Escalation paths**: Know who to contact if there's no response
- **Browse mode**: Explore all departments and officers
- **Always verified**: Links back to official sources

### Current Coverage:
- ✅ Gurugram, Haryana (Complete)
- 🚧 Delhi (Coming soon)
- 🚧 Mumbai (Coming soon)

## 🏗️ Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **State**: React Context
- **Storage**: AsyncStorage (offline caching)
- **Data**: Static JSON (bundled in app)

## 📂 Project Structure

```
civichub-app/
├── src/
│   ├── screens/
│   │   ├── CitySelectionScreen.js
│   │   ├── AreaSelectionScreen.js
│   │   ├── IssueCategoryScreen.js
│   │   ├── ContactDisplayScreen.js
│   │   └── ExploreScreen.js
│   ├── data/
│   │   └── gurugram.json
│   ├── constants/
│   │   └── theme.js
│   └── ...
├── App.js
├── package.json
└── README.md
```

## 🎨 Design System

**Colors:**
- Primary: #2563EB (Bright Blue)
- Accent: #F97316 (Orange)
- Modern, friendly, approachable

**Philosophy:**
- Mobile-first
- Big tap targets
- Card-based layouts
- Rounded corners
- Clean and fast

## 🚀 Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 📊 Data Sources

All data is extracted from official .gov.in and .nic.in websites:
- mcg.gov.in (Municipal Corporation Gurugram)
- gmda.gov.in (Gurugram Metropolitan Development Authority)
- ulbharyana.gov.in (Urban Local Bodies Haryana)

Every data point includes:
- Source URL
- Verification timestamp
- Confidence score

## ⚖️ Legal Disclaimer

CivicHub aggregates publicly available information from official government websites. We are not affiliated with, endorsed by, or connected to any government body. We do not file complaints, track resolutions, or claim responsibility for government services.

For the most current and official information, always refer to the official government portals.

## 🛠️ Roadmap

**Phase 1 (Current):**
- [x] Basic app structure
- [x] Gurugram data integration
- [x] Location-based navigation
- [x] Issue category selection
- [x] Contact display
- [x] Explore mode

**Phase 2:**
- [ ] Add more cities
- [ ] Ward auto-detection (GPS)
- [ ] Offline mode
- [ ] "Ask Me Anything" chatbot
- [ ] Multi-language support

**Phase 3:**
- [ ] Automated data updates
- [ ] User feedback system
- [ ] Analytics dashboard

## 📄 License

[To be determined]

## 👥 Team

Built with ❤️ for Indian citizens

---

**CivicHub** - Simplifying civic engagement, one contact at a time.
