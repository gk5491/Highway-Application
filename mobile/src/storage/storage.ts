import AsyncStorage from '@react-native-async-storage/async-storage';

const DATA_KEY = '@bsid_trucking_data';

export interface AppData {
  users: User[];
  settings: AppSettings;
}

export interface User {
  id: string;
  username: string;
  createdAt: string;
}

export interface AppSettings {
  onboardingComplete: boolean;
  lastVisited: string;
}

const DEFAULT_DATA: AppData = {
  users: [],
  settings: {
    onboardingComplete: false,
    lastVisited: new Date().toISOString(),
  },
};

export async function loadData(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(DATA_KEY);
    if (raw) {
      return JSON.parse(raw) as AppData;
    }
    return DEFAULT_DATA;
  } catch {
    return DEFAULT_DATA;
  }
}

export async function saveData(data: AppData): Promise<void> {
  try {
    await AsyncStorage.setItem(DATA_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data', e);
  }
}

export async function updateSettings(partial: Partial<AppSettings>): Promise<void> {
  const data = await loadData();
  data.settings = { ...data.settings, ...partial };
  await saveData(data);
}

export async function addUser(user: User): Promise<void> {
  const data = await loadData();
  data.users.push(user);
  await saveData(data);
}
