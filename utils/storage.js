import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'obstacles';

export async function getObstacles() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    // Migration : garantir un id pour les anciens items
    let changed = false;
    const now = Date.now();
    const migrated = list.map((o, i) => {
      if (o && !o.id) {
        changed = true;
        return { ...o, id: `obs_${now}_${i}` };
      }
      return o;
    });
    if (changed) await AsyncStorage.setItem(KEY, JSON.stringify(migrated));
    return migrated;
  } catch (e) {
    console.warn('getObstacles error', e);
    return [];
  }
}

export async function saveObstacles(list) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('saveObstacles error', e);
  }
}

export async function addObstacle(obstacle) {
  const items = await getObstacles();
  const updated = [obstacle, ...items];
  await saveObstacles(updated);
  return updated;
}

export async function deleteObstacleById(id) {
  const items = await getObstacles();
  const updated = items.filter((o) => o.id !== id);
  await saveObstacles(updated);
  return updated;
}
