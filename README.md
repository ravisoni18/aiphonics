# 🎵 AiPhonics - Kids Phonics Learning App

An interactive, cross-platform mobile application designed to help children learn phonics through engaging activities and AI-powered learning experiences.

## ✨ Features

- **🔐 Google Authentication** - Secure sign-in with Google accounts
- **🔤 Letter Sounds** - Learn individual letter sounds and phonemes
- **🔗 Blending Practice** - Master consonant blends (br, sn, tr, ch, sh, th, etc.)
- **📖 Word Building** - Progress from 2-letter to 4-letter words
- **🎨 Kid-Friendly Interface** - Colorful, intuitive design for young learners
- **📱 Cross-Platform** - Works on iOS, Android, and Web

## 🎯 Phonics Categories

1. **Letter Sounds** - Individual phonemes and letter recognition
2. **Blending Sounds** - Consonant blends and digraphs (br, sn, tr, ch, sh, th)
3. **Two-Letter Words** - Simple CVC patterns (at, it, in, on, up)
4. **Three-Letter Words** - Basic words (cat, dog, sun, run, fun)
5. **Four-Letter Words** - More complex words (book, jump, stop, play)

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd aiphonics

# Install dependencies
npm install

# Start the development server
npm start
```

### Configuration

1. **Set up Google OAuth credentials** (see [SETUP.md](SETUP.md) for detailed instructions)
2. **Update client IDs** in `src/services/googleAuth.ts`
3. **Run the app** on your preferred platform

For detailed setup instructions, see [SETUP.md](SETUP.md)

## 📱 Running the App

```bash
# Start Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## 🏗️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
- **Expo Auth Session** - Authentication handling
- **AsyncStorage** - Local data persistence

## 📂 Project Structure

```
aiphonics/
├── src/
│   ├── context/          # React Context (Authentication)
│   ├── navigation/       # Navigation configuration
│   ├── screens/          # Application screens
│   │   ├── LoginScreen.tsx
│   │   └── PhonicsOptionsScreen.tsx
│   ├── services/         # External services (Google Auth)
│   └── types/            # TypeScript type definitions
├── assets/               # Images, fonts, and other assets
├── App.tsx               # Application entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies and scripts
```

## 🎨 Screenshots

*(Screenshots to be added once app is running)*

## 🛠️ Development Roadmap

### Phase 1 - Foundation ✅
- [x] Project setup with React Native & Expo
- [x] Google Authentication implementation
- [x] Navigation structure
- [x] Login screen
- [x] Phonics options selection screen

### Phase 2 - Core Features (Next)
- [ ] Individual phonics activity screens
- [ ] Sound playback for letters and words
- [ ] Interactive word-building exercises
- [ ] Visual and audio feedback

### Phase 3 - Enhancement
- [ ] Progress tracking
- [ ] User achievements and rewards
- [ ] Parent dashboard
- [ ] Offline mode support

### Phase 4 - AI Integration
- [ ] AI-powered personalized learning paths
- [ ] Voice recognition for pronunciation
- [ ] Adaptive difficulty levels
- [ ] Smart recommendations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Navigation by [React Navigation](https://reactnavigation.org/)
- Icons and assets from various open-source projects

## 📞 Support

For setup help and troubleshooting, see [SETUP.md](SETUP.md)

---

Made with ❤️ for young learners everywhere
