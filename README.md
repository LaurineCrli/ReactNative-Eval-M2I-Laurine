# 🚛 Convoi Obstacles – Application mobile (Expo / React Native)

Cette application est conçue pour accompagner les convois de **transport exceptionnel**.  
Elle permet de mémoriser et de gérer une liste d’obstacles rencontrés sur un parcours, même **hors connexion**.

---

## 📱 Fonctionnalités principales

- 📋 **Liste des obstacles** rencontrés (feux tricolores à démonter, routes à couper, PN, etc.)
- ➕ **Ajout d’un obstacle** via un écran dédié
- 🗑️ **Suppression d’un obstacle** depuis la liste
- 📍 **Coordonnées GPS** :
  - saisie manuelle (latitude / longitude)
  - récupération automatique via le GPS du téléphone
- 📸 **Photo de l’obstacle** via l’appareil photo
- 🌍 **Lien vers Google Maps / Plans** pour localiser l’obstacle (sans composant cartographique)
- 📞 **Liste fixe de contacts utiles** (ex : chef convoi, mairie)
- 💾 **Sauvegarde persistante** dans le stockage local du téléphone (AsyncStorage)

---

## 🛠️ Technologies

- [Expo](https://expo.dev/)  
- [React Native](https://reactnative.dev/)  
- [React Navigation](https://reactnavigation.org/)  
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)  
- [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/)  
- [Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)

---

## 🚀 Utilisation

### Option 1 : via Snack (sans installation)
1. Ouvrez le projet sur [Snack](https://snack.expo.dev).
2. Scannez le **QR code** avec l’application **Expo Go** (iOS/Android).
3. Testez directement sur votre téléphone.

### Option 2 : en local avec Expo CLI
1. Téléchargez ce projet (`Download ZIP` depuis Snack ou clonez le repo Git).
2. Installez Expo CLI :
   ```bash
   npm install -g expo-cli
