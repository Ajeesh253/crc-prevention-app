# 🏥 Colorectal Cancer Prevention Mobile App

A comprehensive, evidence-based mobile application designed to educate patients about colorectal cancer (CRC) prevention, screening preparation, and healthy lifestyle choices. Built with React Native and Expo, this app provides medically-accurate, multilingual content for improved patient outcomes.

## 📱 Features

### 🛡️ Prevention Education
- **Risk Factors Analysis**: Evidence-based information on modifiable (alcohol, smoking, obesity) and non-modifiable (age, race, family history) risk factors
- **Protective Factors**: Detailed guidance on screening, physical activity, and dietary interventions
- **Healthy Living**: Comprehensive nutrition and exercise recommendations with interactive tools

### 🔬 Screening Preparation
- **Colonoscopy Instructions**: Complete preparation guide following "Colonoscopy Instructions 2026" guidelines
  - Interactive timeline with completion tracking
  - Medication management with search functionality
  - Clear liquid diet guidelines with visual aids
  - Bowel prep instructions for 5 different preparations (GoLYTELY, SuTab, SUPREP, Clenpiq, PLENVU)
  - Post-procedure care instructions
  - Next steps for polyp and cancer findings

- **FIT & Alternative Tests**: Information on other screening modalities
  - FIT (Fecal Immunochemical Test) step-by-step instructions
  - FIT-DNA (Cologuard®) information
  - Flexible Sigmoidoscopy details
  - CT Colonography (Virtual Colonoscopy)
  - Blood-based screening (Shield™/Guardant Health)

### 🎮 Interactive Tools
- **Plate Game**: Interactive drag-and-drop game teaching healthy eating portions
- **Medication Search**: Searchable database of medications to stop/continue before colonoscopy
- **Timeline Tracker**: Visual prep timeline with progress tracking

### 🎬 Multimedia Content
- Educational videos embedded throughout
- Voice-over narration for key sections (English)
- Illustrator-created icons and visual guides

### 🌐 Multilingual Support
- English (en)
- Spanish (es)
- Full i18n support via `react-i18next`

## 🛠️ Tech Stack

- **Framework**: [Expo SDK 54+](https://expo.dev/)
- **Language**: TypeScript
- **UI**: React Native
- **Styling**: NativeWind (TailwindCSS for React Native)
- **Navigation**: Expo Router (file-based routing)
- **Icons**: Lucide React Native
- **Animations**: Reanimated 3
- **Audio**: Expo AV
- **Video**: Expo Video
- **State Management**: Zustand
- **Internationalization**: i18next

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Studio (for Android development)

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/crc-prevention-app.git
cd crc-prevention-app

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Devices

```bash
# iOS
npx expo start --ios

# Android
npx expo start --android

# Web (experimental)
npx expo start --web
```

## 📂 Project Structure

```
crc-mobile-app/
├── app/                          # Expo Router pages
│   ├── (tabs)/                   # Tab navigation screens
│   │   ├── index.tsx             # Home screen
│   │   ├── prevention.tsx        # Prevention & healthy living
│   │   ├── screening.tsx         # Screening preparation
│   │   ├── resources.tsx         # Additional resources
│   │   └── healthy.tsx           # (Hidden) Healthy living content
│   └── _layout.tsx               # Root layout
├── components/
│   └── features/                 # Feature-specific components
│       ├── AfterTest/            # Post-procedure info
│       ├── BowelPrep/            # Bowel prep instructions
│       ├── Diet/                 # Diet guidelines
│       ├── FITTest/              # FIT test instructions
│       ├── Medications/          # Medication search
│       ├── NextSteps/            # Polyp/cancer results info
│       ├── OtherModalities/      # Alternative screening methods
│       ├── PlateGame/            # Interactive plate game
│       ├── Timeline/             # Prep timeline
│       ├── Video/                # Video player
│       └── VoiceOver/            # Voice-over audio player
├── assets/
│   ├── images/                   # Images and icons
│   └── videos/                   # Educational videos
├── locales/                      # i18n translations
│   ├── en.json                   # English
│   └── es.json                   # Spanish
├── constants/                    # App constants
├── services/                     # API services
├── store/                        # Zustand state management
└── hooks/                        # Custom React hooks
```

## 🎨 Design Philosophy

- **Evidence-Based**: All content sourced from ACS, USPSTF, WHO, WCRF, and peer-reviewed literature
- **Patient-Centered**: Clear, accessible language with visual aids
- **Premium UX**: Modern, vibrant design with smooth animations
- **Accessibility**: High contrast, readable fonts, voice-over support

## 📚 Content Sources

All medical content is based on current clinical guidelines:
- American Cancer Society (ACS) 2024 Guidelines
- U.S. Preventive Services Task Force (USPSTF) 2021 Recommendations
- American Gastroenterological Association (AGA) 2020 Guidelines
- U.S. Multi-Society Task Force (USMSTF) 2020 Surveillance Guidelines
- World Health Organization (WHO) / World Cancer Research Fund (WCRF)
- National Comprehensive Cancer Network (NCCN)

## 🔐 Privacy & Security

- **No PHI Collected**: App does not collect or store protected health information
- **Offline-First**: Core features work without internet connection
- **No Analytics**: No third-party tracking or analytics

## 🧪 Testing

```bash
# Run TypeScript type checking
npx tsc --noEmit

# Run linter
npm run lint
```

## 📝 License

This project is intended for educational and patient care purposes. All medical illustrations and content are used with appropriate permissions.

## 🤝 Contributing

This app was developed for the Rural & Urban Network for Cancer Prevention. For questions or contributions, please contact the development team.

## 📞 Support

For medical questions about colorectal cancer screening, please contact:
- **Phone**: 713-798-0960
- **Resources**: American Cancer Society (1-800-227-2345)

## 🙏 Acknowledgments

- **Medical Content**: Baylor College of Medicine Gastroenterology
- **Design**: Prevention App Development Team
- **Illustrations**: Custom illustrator artwork
- **Voice-Over**: Professional medical narration

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Maintained By**: Rural & Urban Network for Cancer Prevention
