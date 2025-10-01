import { Linking, Platform } from 'react-native';


export function openMap({ lat, lng, label = 'Obstacle' }) {
  if (typeof lat !== 'number' || typeof lng !== 'number') return;


// URL universelle (ouvre Google Maps ou le navigateur)
  const google = `https://www.google.com/maps?q=${lat},${lng}(${encodeURIComponent(label)})`;


// iOS Apple Maps (si tu préfères forcer Apple Maps sur iOS)
// const apple = `http://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(label)}`;


  Linking.openURL(google);
}