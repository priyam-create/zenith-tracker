/**
 * Zenith Life & Wellness OS - Production Standalone Engine
 * Zero external dependencies. Self-contained runtime.
 */
(function() {
  'use strict';

  // --- 1. Knowledge Bases & Demo State ---
  /**
 * Zenith Life & Wellness OS - Initial Sample Data & Knowledge Bases
 */

const MOTIVATIONAL_THOUGHTS = [
  {
    id: 1,
    quote: "The impediment to action advances action. What stands in the way becomes the way.",
    author: "Marcus Aurelius",
    category: "Resilience",
    context: "Turn friction into fuel. Obstacles are not detours; they are the path."
  },
  {
    id: 2,
    quote: "We do not rise to the level of our goals. We fall to the level of our systems.",
    author: "James Clear",
    category: "Discipline",
    context: "Focus on the atomic routine today. The outcome will follow the architecture."
  },
  {
    id: 3,
    quote: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    category: "Purpose",
    context: "Clarify your core conviction. Everything else is just logistics."
  },
  {
    id: 4,
    quote: "Between stimulus and response there is a space. In that space is our power to choose our response.",
    author: "Viktor E. Frankl",
    category: "Mindfulness",
    context: "Pause before reacting. Your freedom lives in that microsecond."
  },
  {
    id: 5,
    quote: "No man is free who is not master of himself.",
    author: "Epictetus",
    category: "Mastery",
    context: "True autonomy is self-governance in small, repetitive moments."
  },
  {
    id: 6,
    quote: "You have power over your mind - not outside events. Realize this, and you will find strength.",
    author: "Marcus Aurelius",
    category: "Clarity",
    context: "Separate what you command from what you merely witness."
  },
  {
    id: 7,
    quote: "Simplicity is the prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
    category: "Focus",
    context: "Strip away the trivial noise. Deep work thrives in uncluttered environments."
  },
  {
    id: 8,
    quote: "It is not that we have a short time to live, but that we waste a lot of it.",
    author: "Seneca",
    category: "Time",
    context: "Time is the only irreversible currency. Spend it deliberately."
  },
  {
    id: 9,
    quote: "Do not pray for an easy life, pray for the strength to endure a difficult one.",
    author: "Bruce Lee",
    category: "Strength",
    context: "Endurance transforms resistance into unshakeable character."
  },
  {
    id: 10,
    quote: "The soul becomes dyed with the color of its thoughts.",
    author: "Marcus Aurelius",
    category: "Mindset",
    context: "Audit your internal narrative. It builds the lens through which you live."
  },
  {
    id: 11,
    quote: "Discipline equals freedom.",
    author: "Jocko Willink",
    category: "Discipline",
    context: "Rigorous consistency in fundamentals liberates your highest potential."
  },
  {
    id: 12,
    quote: "Small disciplines repeated with consistency every day lead to great achievements gained slowly over time.",
    author: "John C. Maxwell",
    category: "Consistency",
    context: "Compound interest governs biology, intellect, and habit alike."
  },
  {
    id: 13,
    quote: "Until you make the unconscious conscious, it will direct your life and you will call it fate.",
    author: "Carl Jung",
    category: "Awareness",
    context: "Investigate your automatic impulses. Clarity dissolves fatalism."
  },
  {
    id: 14,
    quote: "First say to yourself what you would be; and then do what you have to do.",
    author: "Epictetus",
    category: "Identity",
    context: "Let identity guide behavior. Cast a vote for your future self."
  },
  {
    id: 15,
    quote: "A person who never made a mistake never tried anything new.",
    author: "Albert Einstein",
    category: "Growth",
    context: "Errors are data points in the calibration of excellence."
  },
  {
    id: 16,
    quote: "Action may not always bring happiness, but there is no happiness without action.",
    author: "William James",
    category: "Action",
    context: "Motion breaks inertia. Begin before you feel completely ready."
  },
  {
    id: 17,
    quote: "Waste no more time arguing what a good man should be. Be one.",
    author: "Marcus Aurelius",
    category: "Integrity",
    context: "Theory without execution is vanity. Let actions speak."
  },
  {
    id: 18,
    quote: "Concentrate all your thoughts upon the work at hand. The sun's rays do not burn until brought to a focus.",
    author: "Alexander Graham Bell",
    category: "Focus",
    context: "Singular intensity cuts through resistance like a laser."
  },
  {
    id: 19,
    quote: "To know what you know and that you do not know what you do not know, that is true knowledge.",
    author: "Confucius",
    category: "Wisdom",
    context: "Intellectual humility is the foundation of genuine mastery."
  },
  {
    id: 20,
    quote: "We suffer more often in imagination than in reality.",
    author: "Seneca",
    category: "Calm",
    context: "Dismantle hypothetical catastrophes. Anchor your mind in this moment."
  }
];

const FOOD_DATABASE = [
  {
    id: 'food_1',
    name: 'Avocado Toast with Poached Egg',
    category: 'Breakfast',
    portion: '1 slice (180g)',
    calories: 340,
    protein: 14,
    carbs: 28,
    fat: 20,
    fiber: 7,
    sodium: 380,
    icon: 'utensils'
  },
  {
    id: 'food_2',
    name: 'Greek Yogurt with Blueberries & Honey',
    category: 'Breakfast',
    portion: '1 bowl (220g)',
    calories: 220,
    protein: 18,
    carbs: 26,
    fat: 4,
    fiber: 3,
    sodium: 65,
    icon: 'coffee'
  },
  {
    id: 'food_3',
    name: 'Steel Cut Oatmeal with Chia & Walnuts',
    category: 'Breakfast',
    portion: '1 medium bowl (250g)',
    calories: 310,
    protein: 10,
    carbs: 45,
    fat: 11,
    fiber: 8,
    sodium: 20,
    icon: 'wheat'
  },
  {
    id: 'food_4',
    name: 'Grilled Chicken Quinoa & Kale Bowl',
    category: 'Lunch',
    portion: '1 bowl (350g)',
    calories: 520,
    protein: 42,
    carbs: 48,
    fat: 16,
    fiber: 6,
    sodium: 490,
    icon: 'salad'
  },
  {
    id: 'food_5',
    name: 'Wild Atlantic Salmon with Roasted Asparagus',
    category: 'Dinner',
    portion: '1 fillet + sides (320g)',
    calories: 460,
    protein: 38,
    carbs: 8,
    fat: 30,
    fiber: 4,
    sodium: 390,
    icon: 'fish'
  },
  {
    id: 'food_6',
    name: 'Tofu Veggie Stir-Fry with Brown Rice',
    category: 'Dinner',
    portion: '1 plate (380g)',
    calories: 430,
    protein: 22,
    carbs: 56,
    fat: 14,
    fiber: 7,
    sodium: 540,
    icon: 'soup'
  },
  {
    id: 'food_7',
    name: 'Whey Protein Isolate Shake (Almond Milk)',
    category: 'Snack',
    portion: '1 shake (350ml)',
    calories: 190,
    protein: 28,
    carbs: 6,
    fat: 3,
    fiber: 1,
    sodium: 180,
    icon: 'cup-soda'
  },
  {
    id: 'food_8',
    name: 'Apple Slices with Natural Peanut Butter',
    category: 'Snack',
    portion: '1 apple + 2 tbsp (160g)',
    calories: 260,
    protein: 7,
    carbs: 30,
    fat: 15,
    fiber: 5,
    sodium: 110,
    icon: 'apple'
  },
  {
    id: 'food_9',
    name: 'Mediterranean Hummus & Warm Pita',
    category: 'Snack',
    portion: '4 tbsp + 1 pita (140g)',
    calories: 280,
    protein: 9,
    carbs: 38,
    fat: 10,
    fiber: 5,
    sodium: 410,
    icon: 'pie-chart'
  },
  {
    id: 'food_10',
    name: 'Black Bean & Sweet Potato Burrito Bowl',
    category: 'Lunch',
    portion: '1 bowl (400g)',
    calories: 490,
    protein: 18,
    carbs: 78,
    fat: 12,
    fiber: 14,
    sodium: 460,
    icon: 'utensils'
  },
  {
    id: 'food_11',
    name: 'Espresso with Steamed Oat Milk',
    category: 'Breakfast',
    portion: '1 cup (240ml)',
    calories: 110,
    protein: 3,
    carbs: 16,
    fat: 4,
    fiber: 1,
    sodium: 90,
    icon: 'coffee'
  },
  {
    id: 'food_12',
    name: 'Mixed Roasted Almonds & Walnuts',
    category: 'Snack',
    portion: '1 handful (30g)',
    calories: 185,
    protein: 5,
    carbs: 5,
    fat: 17,
    fiber: 3,
    sodium: 45,
    icon: 'circle-dot'
  }
];

const PHOTO_SAMPLE_PRESETS = [
  {
    id: 'photo_preset_1',
    label: 'Mediterranean Grain & Chicken Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    detectedFood: 'Mediterranean Grilled Chicken, Quinoa & Greens',
    confidence: 88,
    portion: '1 bowl (approx 360g)',
    estimatedCalories: 510,
    protein: 39,
    carbs: 46,
    fat: 18,
    fiber: 7,
    sodium: 440,
    notes: 'Detected ingredients: chicken breast (40%), cooked quinoa (30%), mixed field greens, cherry tomatoes, light olive oil dressing.'
  },
  {
    id: 'photo_preset_2',
    label: 'Sourdough Avocado & Poached Egg',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80',
    detectedFood: 'Avocado Toast with 2 Poached Eggs',
    confidence: 92,
    portion: '1 serving (approx 210g)',
    estimatedCalories: 380,
    protein: 18,
    carbs: 29,
    fat: 22,
    fiber: 8,
    sodium: 410,
    notes: 'Detected items: whole grain sourdough bread, mashed Hass avocado, poached cage-free eggs, chili flakes, microgreens.'
  },
  {
    id: 'photo_preset_3',
    label: 'Berry Protein Smoothie Bowl',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80',
    detectedFood: 'Acai & Mixed Berry Protein Bowl with Granola',
    confidence: 84,
    portion: '1 bowl (approx 300g)',
    estimatedCalories: 390,
    protein: 21,
    carbs: 58,
    fat: 9,
    fiber: 9,
    sodium: 120,
    notes: 'Detected items: blended frozen berries, protein powder base, pumpkin seeds, hemp hearts, artisan granola topping.'
  },
  {
    id: 'photo_preset_4',
    label: 'Pan-Seared Salmon with Green Beans',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80',
    detectedFood: 'Pan-Seared Salmon Fillet with Steamed Haricots Verts',
    confidence: 90,
    portion: '1 fillet + vegetables (approx 310g)',
    estimatedCalories: 440,
    protein: 36,
    carbs: 9,
    fat: 28,
    fiber: 4,
    sodium: 360,
    notes: 'Detected items: salmon steak, sautéed green beans with minced garlic, lemon wedge, olive oil glaze.'
  }
];

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return dateStr;
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function inferHabitStartDate(habit) {
  if (habit && typeof habit.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(habit.startDate)) {
    return habit.startDate;
  }
  const history = (habit && habit.history) || {};
  const trueDates = Object.keys(history)
    .filter((k) => Boolean(history[k]) && /^\d{4}-\d{2}-\d{2}$/.test(k))
    .sort();
  return trueDates.length > 0 ? trueDates[0] : getLocalDateStr();
}

function getInitialDemoState() {
  const today = getLocalDateStr();
  
  // Calculate previous dates for rich streak history
  const getPastDate = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return getLocalDateStr(d);
  };

  return {
    user: {
      id: 'usr_alex_chen',
      name: 'Alex Chen',
      email: 'alex.chen@university.edu',
      role: 'Personal Productivity',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      joinedDate: '2025-09-01'
    },
    settings: {
      theme: 'dark', // 'dark' | 'light'
      dailyCalorieGoal: 2150,
      dailyProteinGoal: 135,
      dailyCarbsGoal: 220,
      dailyFatGoal: 65,
      dailyFiberGoal: 32,
      dailySodiumMax: 2200,
      dailyWaterGoal: 2500, // ml
      dashboardWidgets: {
        habits: true,
        nutrition: true,
        water: true
      }
    },
    habits: [
      {
        id: 'hab_1',
        name: 'Morning Mindfulness & Breathwork',
        category: 'Mind & Body',
        icon: 'wind',
        targetTime: '07:30 AM',
        frequency: 'Everyday',
        startDate: getPastDate(29),
        currentStreak: 14,
        bestStreak: 28,
        history: {
          [today]: true,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true,
          [getPastDate(4)]: true,
          [getPastDate(5)]: true,
          [getPastDate(6)]: true,
          [getPastDate(7)]: true,
          [getPastDate(8)]: true,
          [getPastDate(9)]: true,
          [getPastDate(10)]: true,
          [getPastDate(11)]: true,
          [getPastDate(12)]: true,
          [getPastDate(13)]: true
        }
      },
      {
        id: 'hab_2',
        name: 'Deep Work: Algorithms & Problem Solving',
        category: 'Productivity',
        icon: 'code',
        targetTime: '09:00 AM',
        frequency: 'Weekdays',
        startDate: getPastDate(29),
        currentStreak: 9,
        bestStreak: 18,
        history: {
          [today]: true,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true,
          [getPastDate(4)]: true,
          [getPastDate(7)]: true,
          [getPastDate(8)]: true
        }
      },
      {
        id: 'hab_3',
        name: 'Hydration Target (2.5L Clean Water)',
        category: 'Fitness',
        icon: 'droplets',
        targetTime: 'All Day',
        frequency: 'Everyday',
        startDate: getPastDate(29),
        currentStreak: 6,
        bestStreak: 21,
        history: {
          [today]: false,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true,
          [getPastDate(4)]: true,
          [getPastDate(5)]: true,
          [getPastDate(6)]: true
        }
      },
      {
        id: 'hab_4',
        name: 'Read 20 Pages (Non-Fiction / Research)',
        category: 'Productivity',
        icon: 'book-open',
        targetTime: '09:30 PM',
        frequency: 'Everyday',
        startDate: getPastDate(29),
        currentStreak: 12,
        bestStreak: 15,
        history: {
          [today]: true,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true,
          [getPastDate(4)]: true,
          [getPastDate(5)]: true
        }
      },
      {
        id: 'hab_5',
        name: 'Strength Training / Movement',
        category: 'Fitness',
        icon: 'dumbbell',
        targetTime: '05:30 PM',
        frequency: '4x / week',
        startDate: getPastDate(29),
        currentStreak: 3,
        bestStreak: 11,
        history: {
          [today]: false,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true
        }
      },
      {
        id: 'hab_6',
        name: 'Digital Wind-down (No screens after 10:30 PM)',
        category: 'Mind & Body',
        icon: 'moon',
        targetTime: '10:30 PM',
        frequency: 'Everyday',
        startDate: getPastDate(29),
        currentStreak: 5,
        bestStreak: 14,
        history: {
          [today]: false,
          [getPastDate(1)]: true,
          [getPastDate(2)]: true,
          [getPastDate(3)]: true,
          [getPastDate(4)]: true
        }
      }
    ],
    nutrition: {
      waterMl: 1750,
      logs: [
        {
          id: 'meal_1',
          mealType: 'Breakfast',
          name: 'Avocado Toast with Poached Egg',
          portion: '1 slice (180g)',
          calories: 340,
          protein: 14,
          carbs: 28,
          fat: 20,
          fiber: 7,
          sodium: 380,
          isEstimate: false,
          confidence: null,
          time: '08:15 AM'
        },
        {
          id: 'meal_2',
          mealType: 'Breakfast',
          name: 'Espresso with Steamed Oat Milk',
          portion: '1 cup (240ml)',
          calories: 110,
          protein: 3,
          carbs: 16,
          fat: 4,
          fiber: 1,
          sodium: 90,
          isEstimate: false,
          confidence: null,
          time: '08:30 AM'
        },
        {
          id: 'meal_3',
          mealType: 'Lunch',
          name: 'Grilled Chicken Quinoa & Kale Bowl',
          portion: '1 bowl (350g)',
          calories: 520,
          protein: 42,
          carbs: 48,
          fat: 16,
          fiber: 6,
          sodium: 490,
          isEstimate: true,
          confidence: 88,
          source: 'Photo Estimate',
          time: '01:10 PM'
        },
        {
          id: 'meal_4',
          mealType: 'Snack',
          name: 'Whey Protein Isolate Shake',
          portion: '1 shake (350ml)',
          calories: 190,
          protein: 28,
          carbs: 6,
          fat: 3,
          fiber: 1,
          sodium: 180,
          isEstimate: false,
          confidence: null,
          time: '04:45 PM'
        }
      ]
    }
  };
}


  // --- 3. Philosophical Reflections Engine ---
  /**
 * Zenith Life & Wellness OS - Motivational Thoughts Engine
 * Delivers memorable, intense, thought-provoking philosophical reflections
 */



class QuotesEngine {
  constructor() {
    this.thoughts = MOTIVATIONAL_THOUGHTS;
    this.currentIndex = 0;
    this.historyIndices = [];
    this.init();
  }

  init() {
    // Pick an initial memorable quote
    const savedIdx = parseInt(sessionStorage.getItem('zenith_last_quote_idx'), 10);
    if (!isNaN(savedIdx) && savedIdx >= 0 && savedIdx < this.thoughts.length) {
      this.currentIndex = savedIdx;
    } else {
      this.currentIndex = Math.floor(Math.random() * this.thoughts.length);
      sessionStorage.setItem('zenith_last_quote_idx', this.currentIndex);
    }
    this.historyIndices.push(this.currentIndex);
  }

  getCurrent() {
    return this.thoughts[this.currentIndex] || this.thoughts[0];
  }

  nextThought() {
    if (this.thoughts.length <= 1) return this.getCurrent();

    let candidate = Math.floor(Math.random() * this.thoughts.length);
    // Avoid repeating last 4 quotes if pool allows
    let attempts = 0;
    while (this.historyIndices.slice(-4).includes(candidate) && attempts < 15) {
      candidate = Math.floor(Math.random() * this.thoughts.length);
      attempts++;
    }

    this.currentIndex = candidate;
    this.historyIndices.push(candidate);
    if (this.historyIndices.length > 20) {
      this.historyIndices.shift();
    }
    sessionStorage.setItem('zenith_last_quote_idx', this.currentIndex);
    return this.getCurrent();
  }

  onHabitCheckIn() {
    return this.nextThought();
  }
}

const quotesEngine = new QuotesEngine();


  // --- 4. User Storage & Auth Manager ---
  /**
 * Zenith Life & Wellness OS - Storage & Multi-user Authentication Manager
 */



const USERS_KEY = 'zenith_registered_users';
const ACTIVE_USER_ID_KEY = 'zenith_active_user_id';
const DATA_PREFIX = 'zenith_data_';

class StorageManager {
  constructor() {
    this.activeUserId = null;
    this.currentUser = null;
    this.state = null;
    this.listeners = new Set();
    this.init();
  }

  init() {
    this.ensureDefaultUsers();
    const savedActiveId = localStorage.getItem(ACTIVE_USER_ID_KEY);
    const users = this.getUsers();

    if (savedActiveId && users.find(u => u.id === savedActiveId)) {
      this.activeUserId = savedActiveId;
    } else if (users.length > 0) {
      this.activeUserId = users[0].id;
      localStorage.setItem(ACTIVE_USER_ID_KEY, this.activeUserId);
    }

    this.currentUser = users.find(u => u.id === this.activeUserId) || null;
    this.loadActiveUserState();
  }

  ensureDefaultUsers() {
    const rawUsers = localStorage.getItem(USERS_KEY);
    if (!rawUsers) {
      const demoUser = {
        id: 'usr_alex_chen',
        name: 'Alex Chen',
        email: 'alex.chen@university.edu',
        passwordHash: 'demo123', // Demo password
        role: 'Personal Productivity',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        joinedDate: '2025-09-01',
        isPro: false
      };
      localStorage.setItem(USERS_KEY, JSON.stringify([demoUser]));
      
      // Ensure initial demo state exists for Alex
      const demoDataKey = DATA_PREFIX + demoUser.id;
      if (!localStorage.getItem(demoDataKey)) {
        localStorage.setItem(demoDataKey, JSON.stringify(getInitialDemoState()));
      }
    }
  }

  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  loadActiveUserState() {
    if (!this.activeUserId) {
      this.state = getInitialDemoState();
      return;
    }

    const dataKey = DATA_PREFIX + this.activeUserId;
    const raw = localStorage.getItem(dataKey);
    if (raw) {
      try {
        this.state = JSON.parse(raw);
        this.stripLegacyState();
      } catch (e) {
        console.error('Failed to parse state for user:', this.activeUserId, e);
        this.state = getInitialDemoState();
      }
    } else {
      this.state = getInitialDemoState();
      this.state.user = { ...this.currentUser };
      this.saveState();
    }
  }

  stripLegacyState() {
    if (!this.state) return;
    delete this.state.academics;
    delete this.state.dues;
    delete this.state.scratchpad;
    delete this.state.brainDump;
    delete this.state.focusTimer;
    if (this.state.settings) {
      delete this.state.settings.soundEnabled;
      if (this.state.settings.theme !== 'light') {
        this.state.settings.theme = 'dark';
      }
      if (this.state.settings.dashboardWidgets) {
        delete this.state.settings.dashboardWidgets.academics;
        delete this.state.settings.dashboardWidgets.dues;
        delete this.state.settings.dashboardWidgets.scratchpad;
        delete this.state.settings.dashboardWidgets.brainDump;
        delete this.state.settings.dashboardWidgets.focusTimer;
      }
    }
    if (Array.isArray(this.state.habits)) {
      this.state.habits.forEach((h) => {
        h.startDate = inferHabitStartDate(h);
      });
    }
    try {
      localStorage.removeItem('zenith_braindump_content');
    } catch {}
  }

  saveState() {
    if (!this.activeUserId || !this.state) return;
    try {
      const dataKey = DATA_PREFIX + this.activeUserId;
      localStorage.setItem(dataKey, JSON.stringify(this.state));
      this.notifyListeners();
    } catch (e) {
      console.error('Error saving state to localStorage:', e);
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notifyListeners() {
    for (const listener of this.listeners) {
      try {
        listener(this.state);
      } catch (err) {
        console.error('State subscriber error:', err);
      }
    }
  }

  get isCurrentUserPro() {
    return Boolean(this.currentUser && this.currentUser.isPro === true);
  }

  setProStatus(isPro) {
    if (!this.currentUser) return;
    this.currentUser.isPro = Boolean(isPro);
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === this.currentUser.id);
    if (idx !== -1) {
      users[idx].isPro = this.currentUser.isPro;
      this.saveUsers(users);
    }
    if (this.state && this.state.user) {
      this.state.user.isPro = this.currentUser.isPro;
      this.saveState();
    }
    this.notifyListeners();
  }

  // --- Auth Methods ---
  login(email, password) {
    const users = this.getUsers();
    const cleanEmail = email.trim().toLowerCase();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { success: false, message: 'Account not found. Please sign up or try Demo account.' };
    }

    if (user.passwordHash !== password) {
      return { success: false, message: 'Invalid password. Please check your credentials.' };
    }

    this.activeUserId = user.id;
    this.currentUser = user;
    localStorage.setItem(ACTIVE_USER_ID_KEY, user.id);
    this.loadActiveUserState();
    this.notifyListeners();
    return { success: true, user };
  }

  signUp(name, email, password) {
    const users = this.getUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newId = 'usr_' + Date.now();
    const newUser = {
      id: newId,
      name: name.trim() || 'New Explorer',
      email: cleanEmail,
      passwordHash: password,
      role: 'Lifelong Learner',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      joinedDate: getLocalDateStr(),
      isPro: false
    };

    users.push(newUser);
    this.saveUsers(users);

    // Initialize fresh personalized state
    const initialState = getInitialDemoState();
    initialState.user = { ...newUser };
    
    // Customize habits for a fresh start while leaving sample templates
    initialState.nutrition.logs = [];
    initialState.nutrition.waterMl = 500;

    localStorage.setItem(DATA_PREFIX + newId, JSON.stringify(initialState));

    this.activeUserId = newId;
    this.currentUser = newUser;
    localStorage.setItem(ACTIVE_USER_ID_KEY, newId);
    this.loadActiveUserState();
    this.notifyListeners();

    return { success: true, user: newUser };
  }

  loginDemo() {
    const users = this.getUsers();
    const demoUser = users.find(u => u.id === 'usr_alex_chen') || users[0];
    if (demoUser) {
      this.activeUserId = demoUser.id;
      this.currentUser = demoUser;
      localStorage.setItem(ACTIVE_USER_ID_KEY, demoUser.id);
      this.loadActiveUserState();
      this.notifyListeners();
      return { success: true, user: demoUser };
    }
    return { success: false, message: 'Demo account unavailable.' };
  }

  logout() {
    this.activeUserId = null;
    this.currentUser = null;
    localStorage.removeItem(ACTIVE_USER_ID_KEY);
    this.loadActiveUserState();
    this.notifyListeners();
  }

  resetCurrentUserData() {
    if (!this.activeUserId) return;
    const fresh = getInitialDemoState();
    if (this.currentUser) {
      fresh.user = { ...this.currentUser };
    }
    this.state = fresh;
    this.saveState();
  }

  exportDataJson() {
    if (!this.state) return;
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenith_backup_${this.currentUser ? this.currentUser.name.replace(/\s+/g, '_') : 'user'}_${getLocalDateStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  importDataJson(jsonText) {
    try {
      const imported = JSON.parse(jsonText);
      if (!imported.habits || !imported.nutrition) {
        throw new Error('Invalid schema: Missing essential trackers.');
      }
      this.state = imported;
      this.stripLegacyState();
      this.saveState();
      return { success: true };
    } catch (e) {
      return { success: false, message: e.message || 'Malformed JSON file.' };
    }
  }
}

const storage = new StorageManager();


  // --- 5. Habit Tracker ---
  /**
 * Zenith Life & Wellness OS - Habit Tracker Controller
 */





class HabitTracker {
  constructor(app) {
    this.app = app;
    this.selectedCategory = 'All';
    this.currentDate = getLocalDateStr();
  }

  getHabits() {
    return storage.state.habits || [];
  }

  getFilteredHabits() {
    const habits = this.getHabits();
    if (this.selectedCategory === 'All') return habits;
    return habits.filter(h => h.category === this.selectedCategory);
  }

  getHabitCategories() {
    const habits = this.getHabits();
    const cats = new Set(['All']);
    habits.forEach(h => {
      if (h.category) cats.add(h.category);
    });
    return Array.from(cats);
  }

  isHabitActiveOn(habit, dateStr) {
    const start = inferHabitStartDate(habit);
    return start <= dateStr;
  }

  toggleCheckIn(habitId, date = this.currentDate) {
    const habit = this.getHabits().find(h => h.id === habitId);
    if (!habit) return false;

    const startDate = inferHabitStartDate(habit);
    habit.startDate = startDate;
    // Block check-ins before startDate or in the future
    if (date < startDate || date > this.currentDate) {
      return false;
    }

    if (!habit.history) habit.history = {};
    const wasChecked = Boolean(habit.history[date]);
    const newState = !wasChecked;
    habit.history[date] = newState;

    // Recalculate streak
    this.recalculateStreaks(habit);

    storage.saveState();

    if (newState) {
      this.triggerConfetti();
      // Rotate motivational thought on completion
      const newThought = quotesEngine.onHabitCheckIn();
      this.app.renderMotivationalBanner(newThought, true);
    }

    this.render();
    this.app.renderOverview();
    if (window.lucide) window.lucide.createIcons();
    return true;
  }

  recalculateStreaks(habit) {
    const startDate = inferHabitStartDate(habit);
    habit.startDate = startDate;
    const history = habit.history || {};
    const todayStr = this.currentDate;

    // Scheduled / future habit: streak is always 0
    if (startDate > todayStr) {
      habit.currentStreak = 0;
      return;
    }

    let currentStreak = 0;
    const checkDate = new Date();

    // If today is checked, start streak count.
    // If today is not checked yet, check if yesterday was checked (streak is still alive today).
    const checkTodayStr = getLocalDateStr(checkDate);
    if (checkTodayStr >= startDate && history[checkTodayStr]) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // Traverse backward continuously, stopping strictly at habit.startDate
    while (true) {
      const dStr = getLocalDateStr(checkDate);
      if (dStr < startDate) break;
      if (history[dStr]) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    habit.currentStreak = currentStreak;
    if (currentStreak > (habit.bestStreak || 0)) {
      habit.bestStreak = currentStreak;
    }
  }

  createHabit(habitData) {
    const startDate = habitData.startDate || this.currentDate;
    const newHabit = {
      id: 'hab_' + Date.now(),
      name: habitData.name.trim(),
      category: habitData.category || 'Productivity',
      icon: habitData.icon || 'check-square',
      targetTime: habitData.targetTime || 'Anytime',
      frequency: habitData.frequency || 'Everyday',
      startDate,
      currentStreak: 0,
      bestStreak: 0,
      history: {}
    };

    if (habitData.checkedToday && startDate <= this.currentDate) {
      newHabit.history[this.currentDate] = true;
      newHabit.currentStreak = 1;
      newHabit.bestStreak = 1;
    }

    storage.state.habits.push(newHabit);
    storage.saveState();
    this.render();
    this.app.renderOverview();
    if (window.lucide) window.lucide.createIcons();
    return newHabit;
  }

  updateHabit(habitId, updatedData) {
    const habits = this.getHabits();
    const index = habits.findIndex(h => h.id === habitId);
    if (index === -1) return false;

    const existing = habits[index];
    const startDate = updatedData.startDate || inferHabitStartDate(existing);
    habits[index] = {
      ...existing,
      name: updatedData.name.trim(),
      category: updatedData.category || existing.category,
      icon: updatedData.icon || existing.icon,
      targetTime: updatedData.targetTime || existing.targetTime,
      frequency: updatedData.frequency || existing.frequency,
      startDate
    };

    this.recalculateStreaks(habits[index]);
    storage.saveState();
    this.render();
    this.app.renderOverview();
    if (window.lucide) window.lucide.createIcons();
    return true;
  }

  deleteHabit(habitId) {
    const habits = this.getHabits();
    storage.state.habits = habits.filter(h => h.id !== habitId);
    storage.saveState();
    this.render();
    this.app.renderOverview();
    if (window.lucide) window.lucide.createIcons();
  }

  getPastDates(daysCount = 7) {
    const list = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      list.push({
        dateStr: getLocalDateStr(d),
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: d.getDate(),
        isToday: i === 0
      });
    }
    return list;
  }

  calculateStats() {
    const habits = this.getHabits();
    const todayStr = this.currentDate;
    const activeHabits = habits.filter(h => this.isHabitActiveOn(h, todayStr));

    if (activeHabits.length === 0) {
      return { total: 0, scheduledCount: habits.length, completedToday: 0, percentage: 0, totalStreaks: 0, bestStreak: 0 };
    }

    let completedToday = 0;
    let totalStreaks = 0;
    let bestStreak = 0;

    activeHabits.forEach(h => {
      this.recalculateStreaks(h);
      if (h.history && h.history[todayStr]) {
        completedToday++;
      }
      totalStreaks += (h.currentStreak || 0);
      if ((h.bestStreak || 0) > bestStreak) {
        bestStreak = h.bestStreak;
      }
    });

    return {
      total: activeHabits.length,
      scheduledCount: habits.length - activeHabits.length,
      completedToday,
      percentage: Math.round((completedToday / activeHabits.length) * 100),
      totalStreaks,
      bestStreak
    };
  }

  triggerConfetti() {
    const container = document.getElementById('confetti-canvas-container');
    if (!container) return;

    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#e4e4e7', '#6ee7b7'];
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement('div');
      dot.className = 'confetti-particle';
      dot.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      dot.style.left = `${50 + (Math.random() * 20 - 10)}%`;
      dot.style.top = `${45 + (Math.random() * 10 - 5)}%`;
      dot.style.setProperty('--dx', `${(Math.random() - 0.5) * 400}px`);
      dot.style.setProperty('--dy', `${(Math.random() - 0.8) * 350}px`);
      dot.style.setProperty('--dr', `${Math.random() * 720 - 360}deg`);
      container.appendChild(dot);

      setTimeout(() => dot.remove(), 900);
    }
  }

  render() {
    const container = document.getElementById('habits-view-content');
    if (!container) return;

    const habits = this.getFilteredHabits();
    const categories = this.getHabitCategories();
    const past7Days = this.getPastDates(7);
    const stats = this.calculateStats();

    let html = `
      <!-- Stats & Summary Row -->
      <div class="stats-grid">
        <div class="stat-card glass-panel">
          <div class="stat-header">
            <span class="stat-title">Today's Completion</span>
            <span class="stat-icon"><i data-lucide="target"></i></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${stats.percentage}%</div>
            <div class="stat-sub">${stats.completedToday} of ${stats.total} habits finished</div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill progress-emerald" style="width: ${stats.percentage}%;"></div>
          </div>
        </div>

        <div class="stat-card glass-panel">
          <div class="stat-header">
            <span class="stat-title">Active Streaks</span>
            <span class="stat-icon"></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${stats.totalStreaks} <span class="stat-unit">days</span></div>
            <div class="stat-sub">Combined active momentum</div>
          </div>
          <div class="stat-badge badge-streak">All systems active</div>
        </div>

        <div class="stat-card glass-panel">
          <div class="stat-header">
            <span class="stat-title">Personal Record</span>
            <span class="stat-icon"><i data-lucide="award"></i></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${stats.bestStreak} <span class="stat-unit">days</span></div>
            <div class="stat-sub">Longest continuous consistency</div>
          </div>
          <div class="stat-badge badge-gold">Benchmark</div>
        </div>
      </div>

      <!-- Category Filter Pills and Add Action -->
      <div class="section-actions-bar">
        <div class="filter-pills" id="habit-category-pills">
          ${categories.map(cat => `
            <button class="pill-btn ${this.selectedCategory === cat ? 'active' : ''}" data-cat="${cat}">
              ${cat}
            </button>
          `).join('')}
        </div>
        <button class="btn btn-primary btn-sm" id="btn-open-create-habit">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          New Habit
        </button>
      </div>

      <!-- Quick 7-Day Calendar Strip Header -->
      <div class="habits-list-container glass-panel">
        <div class="habits-table-header">
          <div class="col-habit-info">Habit & Frequency</div>
          <div class="col-habit-days">
            ${past7Days.map(d => `
              <div class="day-header-cell ${d.isToday ? 'today-cell' : ''}">
                <span class="day-lbl">${d.dayName}</span>
                <span class="day-num">${d.dayNumber}</span>
              </div>
            `).join('')}
          </div>
          <div class="col-habit-streak">Streak</div>
          <div class="col-habit-actions"></div>
        </div>

        <!-- Habits List Body -->
        <div class="habits-list-body">
    `;

    if (habits.length === 0) {
      html += `
        <div class="empty-state">
          <div class="empty-icon"></div>
          <h3>No habits in this category</h3>
          <p>Create your first habit to build atomic momentum daily.</p>
          <button class="btn btn-secondary btn-sm" id="btn-empty-create-habit">Create Habit</button>
        </div>
      `;
    } else {
      habits.forEach(habit => {
        const startDate = inferHabitStartDate(habit);
        habit.startDate = startDate;
        const isScheduled = startDate > this.currentDate;
        const isTodayDone = !isScheduled && Boolean(habit.history && habit.history[this.currentDate]);
        const startsLabel = formatShortDate(startDate);
        html += `
          <div class="habit-row ${isTodayDone ? 'row-completed' : ''} ${isScheduled ? 'row-scheduled' : ''}" data-id="${habit.id}">
            <div class="col-habit-info">
              <button class="habit-quick-check-btn ${isTodayDone ? 'checked' : ''} ${isScheduled ? 'is-disabled' : ''}"
                      data-id="${habit.id}"
                      ${isScheduled ? 'disabled aria-disabled="true"' : ''}
                      aria-label="${isScheduled ? `Starts ${startsLabel}` : `Toggle ${habit.name}`}">
                <span class="habit-icon"><i data-lucide="${habit.icon || 'check-square'}"></i></span>
                <span class="check-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
              </button>
              <div class="habit-details">
                <span class="habit-name">${habit.name}</span>
                <div class="habit-meta">
                  <span class="habit-badge">${habit.category}</span>
                  ${isScheduled ? `<span class="habit-badge badge-scheduled">Starts ${startsLabel}</span>` : ''}
                  <span class="habit-time"><i data-lucide="clock" style="width:12px;height:12px;display:inline;"></i> ${habit.targetTime}</span>
                  <span class="habit-freq">${habit.frequency}</span>
                </div>
              </div>
            </div>

            <!-- 7-Day Check-in Dots -->
            <div class="col-habit-days">
              ${past7Days.map(d => {
                const isBeforeStart = d.dateStr < startDate;
                const checked = !isBeforeStart && Boolean(habit.history && habit.history[d.dateStr]);
                return `
                  <button class="day-dot-btn ${checked ? 'dot-active' : ''} ${d.isToday ? 'dot-today' : ''} ${isBeforeStart ? 'dot-locked' : ''}"
                          data-id="${habit.id}" data-date="${d.dateStr}"
                          ${isBeforeStart ? 'disabled aria-disabled="true"' : ''}
                          title="${isBeforeStart ? `Not active yet (starts ${startsLabel})` : `${habit.name} on ${d.dateStr}: ${checked ? 'Completed' : 'Missed'}`}">
                    ${checked ? '✓' : ''}
                  </button>
                `;
              }).join('')}
            </div>

            <div class="col-habit-streak">
              ${isScheduled ? `
                <div class="streak-badge streak-scheduled">
                  <span class="streak-num">Scheduled</span>
                </div>
                <span class="streak-best" title="Starts ${startDate}">Starts ${startsLabel}</span>
              ` : `
                <div class="streak-badge ${habit.currentStreak > 0 ? 'streak-active' : 'streak-dormant'}">
                  <span class="flame-icon"><i data-lucide="flame" style="width:14px;height:14px;"></i></span>
                  <span class="streak-num">${habit.currentStreak || 0}</span>
                </div>
                <span class="streak-best" title="Best streak">Best: ${habit.bestStreak || 0}d</span>
              `}
            </div>

            <div class="col-habit-actions">
              <button class="btn-icon btn-edit-habit" data-id="${habit.id}" title="Edit habit">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button class="btn-icon btn-delete-habit" data-id="${habit.id}" title="Delete habit">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>
        `;
      });
    }

    html += `
        </div>
      </div>

      <!-- Monthly Mini-Heatmap Consistency Grid -->
      <div class="heatmap-panel glass-panel">
        <div class="heatmap-header">
          <div>
            <h4 class="heatmap-title">30-Day Consistency Matrix</h4>
            <p class="heatmap-desc">Visual density of atomic routine execution</p>
          </div>
          <div class="heatmap-legend">
            <span>Less</span>
            <span class="legend-box level-0"></span>
            <span class="legend-box level-1"></span>
            <span class="legend-box level-2"></span>
            <span class="legend-box level-3"></span>
            <span class="legend-box level-4"></span>
            <span>More</span>
          </div>
        </div>
        <div class="heatmap-grid" id="habit-heatmap-grid">
          ${this.renderHeatmapBoxes(habits)}
        </div>
      </div>
    `;

    container.innerHTML = html;
    this.attachEventListeners();
    if (window.lucide) window.lucide.createIcons();
  }

  renderHeatmapBoxes(habits) {
    let boxes = '';
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dStr = getLocalDateStr(d);

      const activeForDay = habits.filter(h => this.isHabitActiveOn(h, dStr));
      const totalForDay = activeForDay.length;
      let doneCount = 0;
      activeForDay.forEach(h => {
        if (h.history && h.history[dStr]) doneCount++;
      });

      const ratio = totalForDay > 0 ? (doneCount / totalForDay) : 0;
      let level = 0;
      if (doneCount > 0 && ratio <= 0.25) level = 1;
      else if (ratio > 0.25 && ratio <= 0.5) level = 2;
      else if (ratio > 0.5 && ratio <= 0.8) level = 3;
      else if (ratio > 0.8) level = 4;

      boxes += `
        <div class="heatmap-cell level-${level}" title="${dStr}: ${doneCount}/${totalForDay} habits (${Math.round(ratio * 100)}%)"></div>
      `;
    }
    return boxes;
  }

  attachEventListeners() {
    const container = document.getElementById('habits-view-content');
    if (!container) return;

    // Filter pills
    container.querySelectorAll('#habit-category-pills .pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedCategory = e.currentTarget.dataset.cat;
        this.render();
      });
    });

    // Quick 1-tap check-in buttons
    container.querySelectorAll('.habit-quick-check-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        this.toggleCheckIn(id, this.currentDate);
      });
    });

    // 7-day dot clicks
    container.querySelectorAll('.day-dot-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const date = e.currentTarget.dataset.date;
        this.toggleCheckIn(id, date);
      });
    });

    // Create buttons
    const btnCreate = container.querySelector('#btn-open-create-habit');
    if (btnCreate) {
      btnCreate.addEventListener('click', () => this.app.openHabitModal());
    }
    const btnEmptyCreate = container.querySelector('#btn-empty-create-habit');
    if (btnEmptyCreate) {
      btnEmptyCreate.addEventListener('click', () => this.app.openHabitModal());
    }

    // Edit button
    container.querySelectorAll('.btn-edit-habit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const habit = this.getHabits().find(h => h.id === id);
        if (habit) this.app.openHabitModal(habit);
      });
    });

    // Delete button
    container.querySelectorAll('.btn-delete-habit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        if (confirm('Are you sure you want to remove this habit?')) {
          this.deleteHabit(id);
        }
      });
    });
  }
}


  // --- 6. Food, Calorie & Nutrition Tracker ---
  /**
 * Zenith Life & Wellness OS - Food, Calorie & Nutrition Tracker
 */





class NutritionTracker {
  constructor(app) {
    this.app = app;
    this.activeMealFilter = 'All';
  }

  getLogs() {
    return (storage.state.nutrition && storage.state.nutrition.logs) || [];
  }

  getWater() {
    return (storage.state.nutrition && storage.state.nutrition.waterMl) || 0;
  }

  getGoals() {
    return {
      calories: storage.state.settings.dailyCalorieGoal || 2150,
      protein: storage.state.settings.dailyProteinGoal || 135,
      carbs: storage.state.settings.dailyCarbsGoal || 220,
      fat: storage.state.settings.dailyFatGoal || 65,
      fiber: storage.state.settings.dailyFiberGoal || 32,
      sodium: storage.state.settings.dailySodiumMax || 2200,
      water: storage.state.settings.dailyWaterGoal || 2500
    };
  }

  calculateTotals() {
    const logs = this.getLogs();
    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sodium: 0
    };

    logs.forEach(item => {
      totals.calories += Number(item.calories || 0);
      totals.protein += Number(item.protein || 0);
      totals.carbs += Number(item.carbs || 0);
      totals.fat += Number(item.fat || 0);
      totals.fiber += Number(item.fiber || 0);
      totals.sodium += Number(item.sodium || 0);
    });

    return totals;
  }

  addFoodLog(entry) {
    const newLog = {
      id: 'meal_' + Date.now(),
      mealType: entry.mealType || 'Breakfast',
      name: entry.name.trim(),
      portion: entry.portion || '1 serving',
      calories: Math.round(Number(entry.calories) || 0),
      protein: Math.round(Number(entry.protein) || 0),
      carbs: Math.round(Number(entry.carbs) || 0),
      fat: Math.round(Number(entry.fat) || 0),
      fiber: Math.round(Number(entry.fiber) || 0),
      sodium: Math.round(Number(entry.sodium) || 0),
      isEstimate: Boolean(entry.isEstimate),
      confidence: entry.confidence ? Math.round(entry.confidence) : null,
      source: entry.source || 'Manual',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    if (!storage.state.nutrition.logs) {
      storage.state.nutrition.logs = [];
    }

    storage.state.nutrition.logs.push(newLog);
    storage.saveState();
    this.render();
    this.app.renderOverview();
    return newLog;
  }

  removeFoodLog(logId) {
    const logs = this.getLogs();
    const item = logs.find(l => l.id === logId);
    storage.state.nutrition.logs = logs.filter(l => l.id !== logId);
    storage.saveState();
    this.render();
    this.app.renderOverview();
  }

  updateWater(deltaMl) {
    let current = this.getWater();
    if (deltaMl === 'reset') {
      current = 0;
    } else {
      current = Math.max(0, current + deltaMl);
    }
    storage.state.nutrition.waterMl = current;
    storage.saveState();
    this.renderWaterSection();
    this.app.renderOverview();
  }

  render() {
    const container = document.getElementById('nutrition-view-content');
    if (!container) return;

    const totals = this.calculateTotals();
    const goals = this.getGoals();
    const remainingCalories = goals.calories - totals.calories;
    const calPercentage = Math.min(100, Math.round((totals.calories / goals.calories) * 100));

    const proteinPct = Math.min(100, Math.round((totals.protein / goals.protein) * 100));
    const carbsPct = Math.min(100, Math.round((totals.carbs / goals.carbs) * 100));
    const fatPct = Math.min(100, Math.round((totals.fat / goals.fat) * 100));
    const fiberPct = Math.min(100, Math.round((totals.fiber / goals.fiber) * 100));
    const sodiumPct = Math.min(100, Math.round((totals.sodium / goals.sodium) * 100));

    const logs = this.getLogs();

    let html = `
      <!-- Mobile Quick Action Banner -->
      <div class="nutrition-quick-bar glass-panel">
        <div class="quick-bar-left">
          <span class="quick-badge">Quick Log</span>
          <span class="quick-hint">Choose logging method:</span>
        </div>
        <div class="quick-bar-buttons">
          <button class="btn btn-primary btn-sm" id="btn-quick-search-food">
            <i data-lucide="search"></i> Search Catalog
          </button>
          <button class="btn btn-secondary btn-sm" id="btn-quick-photo-food">
            <i data-lucide="camera"></i> Photo Estimate
          </button>
          <button class="btn btn-secondary btn-sm" id="btn-quick-manual-food">
            <i data-lucide="pen-line"></i> Custom Entry
          </button>
        </div>
      </div>

      <!-- Macro and Calorie Progress Dashboard -->
      <div class="nutrition-overview-grid">
        <!-- Calorie Ring Card -->
        <div class="calorie-summary-card glass-panel">
          <div class="calorie-card-header">
            <h3>Daily Energy Balance</h3>
            <span class="card-tag">Goal: ${goals.calories} kcal</span>
          </div>

          <div class="calorie-ring-wrapper">
            <svg class="calorie-svg-ring" viewBox="0 0 160 160">
              <circle class="ring-bg" cx="80" cy="80" r="68"></circle>
              <circle class="ring-fg" cx="80" cy="80" r="68"
                      stroke-dasharray="427.25"
                      stroke-dashoffset="${427.25 - (427.25 * calPercentage) / 100}"></circle>
            </svg>
            <div class="calorie-ring-center">
              <span class="ring-number">${totals.calories}</span>
              <span class="ring-label">Consumed (kcal)</span>
              <span class="ring-remaining ${remainingCalories < 0 ? 'text-danger' : ''}">
                ${remainingCalories >= 0 ? `${remainingCalories} remaining` : `${Math.abs(remainingCalories)} over goal`}
              </span>
            </div>
          </div>

          <div class="calorie-footer-stats">
            <div class="cal-mini-stat">
              <span class="mini-lbl">Base Goal</span>
              <span class="mini-val">${goals.calories}</span>
            </div>
            <div class="cal-mini-stat">
              <span class="mini-lbl">Logged</span>
              <span class="mini-val text-emerald">${totals.calories}</span>
            </div>
            <div class="cal-mini-stat">
              <span class="mini-lbl">Progress</span>
              <span class="mini-val">${calPercentage}%</span>
            </div>
          </div>
        </div>

        <!-- Macronutrients & Micronutrients Breakdown -->
        <div class="macros-summary-card glass-panel">
          <div class="macros-header">
            <h3>Macronutrients</h3>
            <span class="card-tag">Target Ratios</span>
          </div>

          <div class="macro-bars-list">
            <!-- Protein -->
            <div class="macro-bar-item">
              <div class="macro-bar-info">
                <span class="macro-name text-protein">Protein</span>
                <span class="macro-stat"><strong>${totals.protein}g</strong> / ${goals.protein}g (${proteinPct}%)</span>
              </div>
              <div class="progress-bar-track">
                <div class="progress-bar-fill progress-protein" style="width: ${proteinPct}%;"></div>
              </div>
            </div>

            <!-- Carbohydrates -->
            <div class="macro-bar-item">
              <div class="macro-bar-info">
                <span class="macro-name text-carbs">Carbohydrates</span>
                <span class="macro-stat"><strong>${totals.carbs}g</strong> / ${goals.carbs}g (${carbsPct}%)</span>
              </div>
              <div class="progress-bar-track">
                <div class="progress-bar-fill progress-carbs" style="width: ${carbsPct}%;"></div>
              </div>
            </div>

            <!-- Healthy Fats -->
            <div class="macro-bar-item">
              <div class="macro-bar-info">
                <span class="macro-name text-fats">Healthy Fats</span>
                <span class="macro-stat"><strong>${totals.fat}g</strong> / ${goals.fat}g (${fatPct}%)</span>
              </div>
              <div class="progress-bar-track">
                <div class="progress-bar-fill progress-fats" style="width: ${fatPct}%;"></div>
              </div>
            </div>
          </div>

          <!-- Micronutrients row -->
          <div class="micros-divider"></div>
          <div class="micros-grid">
            <div class="micro-badge">
              <span class="micro-title">Dietary Fiber</span>
              <span class="micro-val"><strong>${totals.fiber}g</strong> / ${goals.fiber}g</span>
              <div class="progress-bar-track mini-track">
                <div class="progress-bar-fill progress-fiber" style="width: ${fiberPct}%;"></div>
              </div>
            </div>
            <div class="micro-badge">
              <span class="micro-title">Sodium Limit</span>
              <span class="micro-val"><strong>${totals.sodium}mg</strong> / ${goals.sodium}mg</span>
              <div class="progress-bar-track mini-track">
                <div class="progress-bar-fill ${totals.sodium > goals.sodium ? 'progress-danger' : 'progress-amber'}" style="width: ${sodiumPct}%;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Water Tracker Card -->
      <div id="water-tracker-mount"></div>

      <!-- Transparency & Medical Disclaimer Banner -->
      <div class="transparency-disclaimer-banner glass-panel">
        <div class="disclaimer-icon">ℹ️</div>
        <div class="disclaimer-content">
          <h4>Nutritional Estimation Transparency & Medical Disclaimer</h4>
          <p>
            Photo-based recognition and visual portion tools calculate <strong>approximate estimations</strong> using geometric volume heuristics. Actual calories and micronutrient bioavailability vary significantly by ingredients, cooking oils, and individual metabolisms. These metrics are designed for personal habit awareness and are <strong>not medically precise</strong>. Always adjust portion sizes and ingredients to reflect your exact meal.
          </p>
        </div>
      </div>

      <!-- Meals Logged Timeline -->
      <div class="meals-timeline-section">
        <div class="timeline-header">
          <h3>Today's Food Journal</h3>
          <div class="meal-filter-tabs">
            ${['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'].map(m => `
              <button class="meal-tab-btn ${this.activeMealFilter === m ? 'active' : ''}" data-meal="${m}">${m}</button>
            `).join('')}
          </div>
        </div>

        <div class="meals-list" id="meals-list-container">
          ${this.renderMealsList(logs)}
        </div>
      </div>
    `;

    container.innerHTML = html;
    this.renderWaterSection();
    this.attachEventListeners();
  }

  renderWaterSection() {
    const mount = document.getElementById('water-tracker-mount');
    if (!mount) return;

    const currentMl = this.getWater();
    const goalMl = this.getGoals().water;
    const pct = Math.min(100, Math.round((currentMl / goalMl) * 100));

    mount.innerHTML = `
      <div class="water-card glass-panel">
        <div class="water-info">
          <div class="water-header">
            <span class="water-icon"><i data-lucide="droplets"></i></span>
            <div>
              <h4>Hydration Target</h4>
              <p class="water-sub">${currentMl} ml of ${goalMl} ml daily goal (${pct}%)</p>
            </div>
          </div>
          <div class="progress-bar-track water-track">
            <div class="progress-bar-fill progress-water" style="width: ${pct}%;"></div>
          </div>
        </div>
        <div class="water-actions">
          <button class="btn btn-outline btn-sm" id="btn-add-water-250">+250 ml</button>
          <button class="btn btn-outline btn-sm" id="btn-add-water-500">+500 ml</button>
          <button class="btn btn-subtle btn-sm" id="btn-reset-water" title="Reset water intake">↺</button>
        </div>
      </div>
    `;

    mount.querySelector('#btn-add-water-250')?.addEventListener('click', () => this.updateWater(250));
    mount.querySelector('#btn-add-water-500')?.addEventListener('click', () => this.updateWater(500));
    mount.querySelector('#btn-reset-water')?.addEventListener('click', () => {
      if (confirm('Reset today\'s logged water to 0ml?')) this.updateWater('reset');
    });
  }

  renderMealsList(logs) {
    const filtered = this.activeMealFilter === 'All'
      ? logs
      : logs.filter(l => l.mealType === this.activeMealFilter);

    if (filtered.length === 0) {
      return `
        <div class="empty-state glass-panel">
          <div class="empty-icon"><i data-lucide="apple"></i></div>
          <h4>No meals logged ${this.activeMealFilter !== 'All' ? `for ${this.activeMealFilter}` : 'today'}</h4>
          <p>Tap "Search Food" or "Photo Scan" above to log what you nourish your body with.</p>
        </div>
      `;
    }

    return filtered.map(item => `
      <div class="meal-log-card glass-panel" data-id="${item.id}">
        <div class="meal-type-pill pill-${item.mealType.toLowerCase()}">${item.mealType}</div>
        <div class="meal-main-info">
          <div class="meal-title-row">
            <span class="meal-name">${item.name}</span>
            ${item.isEstimate ? `
              <span class="estimate-tag" title="Visual estimate with ${item.confidence || 85}% algorithmic confidence">
                Est. ${item.confidence ? `${item.confidence}%` : ''}
              </span>
            ` : ''}
          </div>
          <div class="meal-meta-row">
            <span>${item.portion}</span>
            <span>${item.time}</span>
            ${item.source ? `<span class="source-tag">${item.source}</span>` : ''}
          </div>
        </div>

        <div class="meal-macro-badges">
          <div class="macro-cell">
            <span class="lbl">KCAL</span>
            <span class="val text-emerald">${item.calories}</span>
          </div>
          <div class="macro-cell">
            <span class="lbl">P</span>
            <span class="val text-protein">${item.protein}g</span>
          </div>
          <div class="macro-cell">
            <span class="lbl">C</span>
            <span class="val text-carbs">${item.carbs}g</span>
          </div>
          <div class="macro-cell">
            <span class="lbl">F</span>
            <span class="val text-fats">${item.fat}g</span>
          </div>
        </div>

        <button class="btn-icon btn-delete-meal" data-id="${item.id}" title="Remove entry">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      </div>
    `).join('');
  }

  attachEventListeners() {
    const container = document.getElementById('nutrition-view-content');
    if (!container) return;

    // Quick action buttons
    container.querySelector('#btn-quick-search-food')?.addEventListener('click', () => {
      this.app.openFoodModal('search');
    });
    container.querySelector('#btn-quick-photo-food')?.addEventListener('click', () => {
      if (storage.isCurrentUserPro) {
        this.app.openFoodModal('photo');
      } else {
        this.app.openProGateModal('AI Photo Meal Estimation');
      }
    });
    container.querySelector('#btn-quick-manual-food')?.addEventListener('click', () => {
      this.app.openFoodModal('manual');
    });

    // Meal filter tabs
    container.querySelectorAll('.meal-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeMealFilter = e.currentTarget.dataset.meal;
        this.render();
      });
    });

    // Delete meal buttons
    container.querySelectorAll('.btn-delete-meal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        this.removeFoodLog(id);
      });
    });
  }
}



class ZenithApp {
  constructor() {
    this.currentView = 'overview'; // 'overview' | 'habits' | 'nutrition' | 'eisenhower' | 'breathwork' | 'converter' | 'settings'
    this.habits = new HabitTracker(this);
    this.nutrition = new NutritionTracker(this);
    this.init();
  }

  init() {
    this.applyTheme(storage.state.settings.theme === 'light' ? 'light' : 'dark');

    this.bindNavigation();
    this.bindTopBarEvents();
    this.bindModals();
    this.renderMotivationalBanner(quotesEngine.getCurrent());
    this.switchView('overview');
    if (window.lucide) window.lucide.createIcons();

    // Subscribe to state changes for auto-sync reflection
    storage.subscribe(() => {
      this.updateSyncStatus();
    });

    // Check if initial modal open requested or first visit
    this.updateUserHeader();
  }

  updateSyncStatus() {
    const el = document.getElementById('cloud-sync-status');
    if (!el) return;
    el.innerHTML = '<span class="sync-dot pulsing"></span> Saved locally • Just now';
    setTimeout(() => {
      if (el) el.innerHTML = '<span class="sync-dot"></span> Saved locally';
    }, 2000);
  }

  updateUserHeader() {
    const user = storage.currentUser || { name: 'Guest Explorer', role: 'Personal OS' };
    const nameEl = document.getElementById('header-user-name');
    const roleEl = document.getElementById('header-user-role');
    const avatarEl = document.getElementById('header-user-avatar');

    if (nameEl) nameEl.textContent = user.name;
    if (roleEl) roleEl.textContent = user.role;
    if (avatarEl && user.avatar) avatarEl.src = user.avatar;
  }

  // --- View Router ---
  switchView(viewName) {
    const validViews = new Set(['overview', 'habits', 'nutrition', 'settings', 'eisenhower', 'breathwork', 'converter']);
    const resolvedView = validViews.has(viewName) ? viewName : 'overview';
    this.currentView = resolvedView;

    // Update nav active classes (both sidebar & mobile bottom bar)
    document.querySelectorAll('.nav-link, .mobile-nav-btn').forEach(btn => {
      if (btn.dataset.view === resolvedView) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Hide all view sections, show active
    document.querySelectorAll('.app-view').forEach(view => {
      if (view.id === `view-${resolvedView}`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    // Render target view
    if (resolvedView === 'overview') this.renderOverview();
    else if (resolvedView === 'habits') this.habits.render();
    else if (resolvedView === 'nutrition') this.nutrition.render();
    else if (resolvedView === 'settings') this.renderSettings();
    else if (resolvedView === 'eisenhower') this.renderEisenhower();
    else if (resolvedView === 'breathwork') this.renderBreathwork();
    else if (resolvedView === 'converter') this.renderConverter();

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  bindNavigation() {
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.dataset.view;
        if (view) this.switchView(view);
      });
    });
  }

  bindTopBarEvents() {
    // Theme toggle button (Dark <-> Light only)
    document.getElementById('btn-toggle-theme')?.addEventListener('click', () => {
      const current = storage.state.settings.theme === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
    });

    // Profile button opens auth or profile modal
    document.getElementById('header-profile-btn')?.addEventListener('click', () => {
      this.openAuthModal();
    });

    // Spark Another Thought button
    document.getElementById('btn-spark-quote')?.addEventListener('click', () => {
      const nextThought = quotesEngine.nextThought();
      this.renderMotivationalBanner(nextThought, true);
    });
  }

  applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    storage.state.settings.theme = resolved;
    document.documentElement.setAttribute('data-theme', resolved);
    storage.saveState();

    const btn = document.getElementById('btn-toggle-theme');
    if (btn) {
      const iconName = resolved === 'dark' ? 'sun' : 'moon';
      const label = resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.innerHTML = `<i data-lucide="${iconName}"></i>`;
      if (window.lucide) window.lucide.createIcons();
    }
  }

  // --- Motivational Banner ---
  renderMotivationalBanner(thought, animated = false) {
    const banner = document.getElementById('motivational-banner');
    if (!banner) return;

    const quoteEl = banner.querySelector('.quote-text');
    const authorEl = banner.querySelector('.quote-author');
    const categoryEl = banner.querySelector('.quote-category');
    const contextEl = banner.querySelector('.quote-context');

    if (animated) {
      banner.classList.add('quote-updating');
      setTimeout(() => {
        if (quoteEl) quoteEl.textContent = `“${thought.quote}”`;
        if (authorEl) authorEl.textContent = `— ${thought.author}`;
        if (categoryEl) categoryEl.textContent = thought.category;
        if (contextEl) contextEl.textContent = thought.context;
        banner.classList.remove('quote-updating');
      }, 200);
    } else {
      if (quoteEl) quoteEl.textContent = `“${thought.quote}”`;
      if (authorEl) authorEl.textContent = `— ${thought.author}`;
      if (categoryEl) categoryEl.textContent = thought.category;
      if (contextEl) contextEl.textContent = thought.context;
    }
  }

  // --- Overview / Dashboard View ---
  renderOverview() {
    const container = document.getElementById('overview-view-content');
    if (!container) return;

    const habits = this.habits.getHabits();
    const habitStats = this.habits.calculateStats();

    const nutritionTotals = this.nutrition.calculateTotals();
    const nutritionGoals = this.nutrition.getGoals();
    const caloriesLeft = nutritionGoals.calories - nutritionTotals.calories;
    const waterMl = this.nutrition.getWater();
    const waterPct = Math.min(100, Math.round((waterMl / nutritionGoals.water) * 100));

    const widgets = storage.state.settings.dashboardWidgets || {
      habits: true, nutrition: true, water: true
    };

    let html = `
      <!-- Greeting & Daily Status Strip -->
      <div class="overview-welcome-row">
        <div>
          <h2 class="welcome-heading">Welcome back, ${storage.currentUser?.name.split(' ')[0] || 'Friend'}</h2>
          <p class="welcome-sub">Here is your life & wellness snapshot for ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}.</p>
        </div>
        <div class="welcome-quick-actions">
          <button class="btn btn-primary btn-sm" id="btn-dash-quick-log">
            + Log Food
          </button>
          <button class="btn btn-secondary btn-sm" id="btn-dash-new-habit">
            + New Habit
          </button>
        </div>
      </div>

      <!-- Core Vitals Summary Cards (Responsive 3-Grid) -->
      <div class="stats-grid">
        <!-- Habits Today -->
        <button type="button" class="stat-card glass-panel cursor-pointer" id="dash-card-habits" aria-label="Open daily habits, ${habitStats.completedToday} of ${habitStats.total} complete">
          <div class="stat-header">
            <span class="stat-title">Habits Done</span>
            <span class="stat-icon"><i data-lucide="check-square"></i></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${habitStats.completedToday}/${habitStats.total}</div>
            <div class="stat-sub">${habitStats.percentage}% completion today</div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill progress-emerald" style="width: ${habitStats.percentage}%;"></div>
          </div>
        </button>

        <!-- Calories Remaining -->
        <button type="button" class="stat-card glass-panel cursor-pointer" id="dash-card-nutrition" aria-label="Open nutrition journal, ${nutritionTotals.calories} calories consumed">
          <div class="stat-header">
            <span class="stat-title">Energy Consumed</span>
            <span class="stat-icon"><i data-lucide="apple"></i></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${nutritionTotals.calories} <span class="stat-unit">kcal</span></div>
            <div class="stat-sub ${caloriesLeft < 0 ? 'text-danger' : ''}">
              ${caloriesLeft >= 0 ? `${caloriesLeft} kcal left` : `${Math.abs(caloriesLeft)} kcal over`}
            </div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill progress-amber" style="width: ${Math.min(100, Math.round((nutritionTotals.calories / nutritionGoals.calories) * 100))}%;"></div>
          </div>
        </button>

        <!-- Hydration -->
        <button type="button" class="stat-card glass-panel cursor-pointer" id="dash-card-water" aria-label="Open hydration tracker, ${waterMl} of ${nutritionGoals.water} ml">
          <div class="stat-header">
            <span class="stat-title">Hydration</span>
            <span class="stat-icon"><i data-lucide="droplets"></i></span>
          </div>
          <div class="stat-main">
            <div class="stat-value">${waterMl} <span class="stat-unit">ml</span></div>
            <div class="stat-sub">${waterPct}% of ${nutritionGoals.water} ml goal</div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill progress-water" style="width: ${waterPct}%;"></div>
          </div>
        </button>
      </div>

      <!-- Main Dashboard Grid Layout -->
      <div class="dashboard-sections-grid">
        <!-- Left / Primary Column -->
        <div class="dashboard-col-main">
          <!-- Widget: Habits Quick Check-in Strip -->
          ${widgets.habits ? `
            <div class="dash-widget glass-panel">
              <div class="widget-header">
                <div>
                  <h3 class="widget-title">Today's Habits</h3>
                  <p class="widget-sub">1-tap check-in on desktop or phone</p>
                </div>
                <button class="btn-subtle-link" id="link-view-all-habits">View All →</button>
              </div>

              <div class="dash-habits-strip">
                ${habits.slice(0, 5).map(h => {
                  const startDate = inferHabitStartDate(h);
                  const isScheduled = startDate > this.habits.currentDate;
                  const done = !isScheduled && Boolean(h.history && h.history[this.habits.currentDate]);
                  return `
                    <div class="dash-habit-item ${done ? 'item-checked' : ''} ${isScheduled ? 'item-scheduled' : ''}" data-id="${h.id}">
                      <button class="habit-quick-check-btn ${done ? 'checked' : ''} ${isScheduled ? 'is-disabled' : ''}" data-id="${h.id}" ${isScheduled ? 'disabled aria-disabled="true"' : ''}>
                        <span class="habit-icon"><i data-lucide="${h.icon || 'check-square'}"></i></span>
                        <span class="check-indicator"><i data-lucide="check"></i></span>
                      </button>
                      <div class="item-text">
                        <span class="item-title">${h.name}</span>
                        <span class="item-meta">${isScheduled ? `Starts ${formatShortDate(startDate)}` : `${h.currentStreak || 0}d streak`} • ${h.category}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Right / Secondary Column -->
        <div class="dashboard-col-side">
          <!-- Widget: Nutrition & Macros Quick Overview -->
          ${widgets.nutrition ? `
            <div class="dash-widget glass-panel">
              <div class="widget-header">
                <div>
                  <h3 class="widget-title">Daily Nutrition & Macros</h3>
                  <p class="widget-sub">Target balance: ${nutritionGoals.calories} kcal</p>
                </div>
                <button class="btn-subtle-link" id="link-view-all-nutrition">Food Journal →</button>
              </div>

              <div class="dash-nutrition-row">
                <div class="macro-pill-summary">
                  <span class="macro-badge text-protein">P: ${nutritionTotals.protein}g / ${nutritionGoals.protein}g</span>
                  <span class="macro-badge text-carbs">C: ${nutritionTotals.carbs}g / ${nutritionGoals.carbs}g</span>
                  <span class="macro-badge text-fats">F: ${nutritionTotals.fat}g / ${nutritionGoals.fat}g</span>
                  <span class="macro-badge">Sodium: ${nutritionTotals.sodium}mg</span>
                </div>
                <div class="dash-food-actions">
                  <button class="btn btn-secondary btn-sm" id="dash-btn-search-food"><i data-lucide="search"></i> Search</button>
                  <button class="btn btn-secondary btn-sm" id="dash-btn-photo-food"><i data-lucide="camera"></i> Photo Scan</button>
                </div>
              </div>
            </div>
          ` : ''}

          <!-- Widget: Quick Water Tracker -->
          ${widgets.water ? `
            <div class="dash-widget glass-panel">
              <div class="widget-header">
                <h3 class="widget-title">Hydration Monitor</h3>
                <span class="water-ml-label">${waterMl} / ${nutritionGoals.water} ml</span>
              </div>
              <div class="progress-bar-track water-track">
                <div class="progress-bar-fill progress-water" style="width: ${waterPct}%;"></div>
              </div>
              <div class="water-quick-buttons">
                <button class="btn btn-outline btn-xs" id="dash-water-add-250">+250ml</button>
                <button class="btn btn-outline btn-xs" id="dash-water-add-500">+500ml</button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    container.innerHTML = html;
    this.attachOverviewEvents(container);
    if (window.lucide) window.lucide.createIcons();
  }

  attachOverviewEvents(container) {
    // Stat cards navigate to corresponding tabs
    container.querySelector('#dash-card-habits')?.addEventListener('click', () => this.switchView('habits'));
    container.querySelector('#dash-card-nutrition')?.addEventListener('click', () => this.switchView('nutrition'));
    container.querySelector('#dash-card-water')?.addEventListener('click', () => this.switchView('nutrition'));

    // Sub-links
    container.querySelector('#link-view-all-habits')?.addEventListener('click', () => this.switchView('habits'));
    container.querySelector('#link-view-all-nutrition')?.addEventListener('click', () => this.switchView('nutrition'));

    // Quick buttons
    container.querySelector('#btn-dash-quick-log')?.addEventListener('click', () => this.openFoodModal('search'));
    container.querySelector('#btn-dash-new-habit')?.addEventListener('click', () => this.openHabitModal());
    container.querySelector('#dash-btn-search-food')?.addEventListener('click', () => this.openFoodModal('search'));
    container.querySelector('#dash-btn-photo-food')?.addEventListener('click', () => {
      if (storage.isCurrentUserPro) {
        this.openFoodModal('photo');
      } else {
        this.openProGateModal('AI Photo Meal Estimation');
      }
    });

    // Habit check-in from dashboard
    container.querySelectorAll('.dash-habit-item .habit-quick-check-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        this.habits.toggleCheckIn(id);
      });
    });

    // Water buttons
    container.querySelector('#dash-water-add-250')?.addEventListener('click', () => this.nutrition.updateWater(250));
    container.querySelector('#dash-water-add-500')?.addEventListener('click', () => this.nutrition.updateWater(500));
  }

  // --- Settings View ---
  renderSettings() {
    const container = document.getElementById('settings-view-content');
    if (!container) return;

    const s = storage.state.settings;
    const widgets = s.dashboardWidgets || {
      habits: true, nutrition: true, water: true
    };

    container.innerHTML = `
      <div class="settings-grid">
        <!-- Nutrition Targets Settings -->
        <div class="settings-card glass-panel">
          <div class="settings-card-header">
            <h3>Daily Nutrition & Goals</h3>
            <p class="settings-sub">Set personalized macronutrient thresholds and calorie budgets.</p>
          </div>

          <form id="settings-nutrition-form" class="settings-form-grid">
            <div class="form-group">
              <label>Daily Calorie Target (kcal)</label>
              <input type="number" id="setting-cal" value="${s.dailyCalorieGoal || 2150}" min="1000" max="6000" class="form-input" />
            </div>

            <div class="form-group">
              <label>Protein Target (g)</label>
              <input type="number" id="setting-protein" value="${s.dailyProteinGoal || 135}" min="20" max="400" class="form-input" />
            </div>

            <div class="form-group">
              <label>Carbohydrates Target (g)</label>
              <input type="number" id="setting-carbs" value="${s.dailyCarbsGoal || 220}" min="20" max="600" class="form-input" />
            </div>

            <div class="form-group">
              <label>Healthy Fats Target (g)</label>
              <input type="number" id="setting-fat" value="${s.dailyFatGoal || 65}" min="15" max="250" class="form-input" />
            </div>

            <div class="form-group">
              <label>Dietary Fiber Target (g)</label>
              <input type="number" id="setting-fiber" value="${s.dailyFiberGoal || 32}" min="10" max="100" class="form-input" />
            </div>

            <div class="form-group">
              <label>Sodium Daily Limit (mg)</label>
              <input type="number" id="setting-sodium" value="${s.dailySodiumMax || 2200}" min="500" max="5000" class="form-input" />
            </div>

            <div class="form-group">
              <label>Hydration Goal (ml)</label>
              <input type="number" id="setting-water" value="${s.dailyWaterGoal || 2500}" min="500" max="6000" step="100" class="form-input" />
            </div>

            <div class="form-actions-full">
              <button type="submit" class="btn btn-primary btn-sm">Save Nutrition Goals</button>
            </div>
          </form>
        </div>

        <!-- Modular Dashboard Toggles -->
        <div class="settings-card glass-panel">
          <div class="settings-card-header">
            <h3>Modular Widgets</h3>
            <p class="settings-sub">Customize which sections appear on your overview screen.</p>
          </div>

          <div class="toggle-list">
            <label class="toggle-row">
              <div class="toggle-text">
                <span class="toggle-title">Habits Widget</span>
                <span class="toggle-sub">Show daily habits check-in on overview</span>
              </div>
              <input type="checkbox" id="toggle-widget-habits" class="switch-input" ${widgets.habits ? 'checked' : ''} />
            </label>

            <label class="toggle-row">
              <div class="toggle-text">
                <span class="toggle-title">Nutrition & Macro Balance</span>
                <span class="toggle-sub">Show calories and macro distribution rings</span>
              </div>
              <input type="checkbox" id="toggle-widget-nutrition" class="switch-input" ${widgets.nutrition ? 'checked' : ''} />
            </label>
          </div>
        </div>

        <!-- Data Management & Privacy -->
        <div class="settings-card glass-panel">
          <div class="settings-card-header">
            <h3>Account & Privacy</h3>
            <p class="settings-sub">Export your data to JSON, switch accounts, or restore defaults.</p>
          </div>

          <div class="data-actions-grid">
            <div class="data-action-item">
              <div>
                <h5>Export Personal Backup</h5>
                <p>Download a complete JSON snapshot of your habits, nutrition, and settings.</p>
              </div>
              <button class="btn btn-secondary btn-sm" id="btn-export-json">Export JSON</button>
            </div>

            <div class="data-action-item">
              <div>
                <h5>Restore from Backup</h5>
                <p>Upload a previously exported JSON backup file.</p>
                <div id="settings-import-feedback" class="inline-feedback" role="alert" aria-live="polite"></div>
              </div>
              <label class="btn btn-secondary btn-sm file-upload-label">
                Import JSON
                <input type="file" id="file-import-json" accept=".json" style="display: none;" />
              </label>
            </div>

            <div class="data-action-item">
              <div>
                <h5>Reset to Showcase Data</h5>
                <p>Reload realistic sample habits, hydration, and meal logs.</p>
              </div>
              <button class="btn btn-outline btn-sm text-amber" id="btn-reset-demo">↺ Reload Demo Data</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Nutrition Form
    container.querySelector('#settings-nutrition-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      storage.state.settings.dailyCalorieGoal = Number(document.getElementById('setting-cal').value);
      storage.state.settings.dailyProteinGoal = Number(document.getElementById('setting-protein').value);
      storage.state.settings.dailyCarbsGoal = Number(document.getElementById('setting-carbs').value);
      storage.state.settings.dailyFatGoal = Number(document.getElementById('setting-fat').value);
      storage.state.settings.dailyFiberGoal = Number(document.getElementById('setting-fiber').value);
      storage.state.settings.dailySodiumMax = Number(document.getElementById('setting-sodium').value);
      storage.state.settings.dailyWaterGoal = Number(document.getElementById('setting-water').value);
      storage.saveState();
      this.renderSettings();
    });

    // Widget toggles
    const bindToggle = (id, key) => {
      container.querySelector(id)?.addEventListener('change', (e) => {
        storage.state.settings.dashboardWidgets[key] = e.target.checked;
        storage.saveState();
      });
    };
    bindToggle('#toggle-widget-habits', 'habits');
    bindToggle('#toggle-widget-nutrition', 'nutrition');

    // Export/Import/Reset
    container.querySelector('#btn-export-json')?.addEventListener('click', () => {
      storage.exportDataJson();
    });

    container.querySelector('#file-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const feedback = container.querySelector('#settings-import-feedback');
      const reader = new FileReader();
      reader.onload = (event) => {
        const res = storage.importDataJson(event.target.result);
        if (res.success) {
          this.renderSettings();
          this.renderOverview();
        } else if (feedback) {
          feedback.textContent = `Import failed: ${res.message}`;
          feedback.className = 'inline-feedback is-error';
        }
      };
      reader.readAsText(file);
    });

    container.querySelector('#btn-reset-demo')?.addEventListener('click', () => {
      if (confirm('Reload the complete sample dataset for this account? Current unbacked changes will be replaced with fresh showcase data.')) {
        storage.resetCurrentUserData();
        this.renderSettings();
        this.renderOverview();
      }
    });
  }

  // --- Modals Controller ---
  bindModals() {
    // ESC and backdrop click handling for all dialog elements
    document.querySelectorAll('dialog').forEach(dialog => {
      dialog.addEventListener('click', (e) => {
        const rect = dialog.getBoundingClientRect();
        const isInDialog = (
          rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX && e.clientX <= rect.left + rect.width
        );
        if (!isInDialog) {
          dialog.close();
        }
      });

      dialog.querySelectorAll('.btn-close-dialog').forEach(btn => {
        btn.addEventListener('click', () => dialog.close());
      });
    });

    this.bindHabitModal();
    this.bindFoodModal();
    this.bindAuthModal();
  }

  // --- Habit Modal ---
  openHabitModal(existingHabit = null) {
    const dialog = document.getElementById('habit-dialog');
    if (!dialog) return;

    const titleEl = dialog.querySelector('#habit-modal-title');
    const form = dialog.querySelector('#habit-form');
    form.reset();

    if (existingHabit) {
      titleEl.textContent = 'Edit Atomic Habit';
      form.dataset.editId = existingHabit.id;
      document.getElementById('habit-input-name').value = existingHabit.name;
      document.getElementById('habit-input-category').value = existingHabit.category;
      document.getElementById('habit-input-icon').value = existingHabit.icon;
      document.getElementById('habit-input-time').value = existingHabit.targetTime;
      document.getElementById('habit-input-freq').value = existingHabit.frequency;
      const startInput = document.getElementById('habit-input-start-date');
      if (startInput) startInput.value = inferHabitStartDate(existingHabit);
      document.getElementById('habit-check-today-wrap').style.display = 'none';
    } else {
      titleEl.textContent = 'Create Habit';
      delete form.dataset.editId;
      const startInput = document.getElementById('habit-input-start-date');
      if (startInput) startInput.value = getLocalDateStr();
      const checkWrap = document.getElementById('habit-check-today-wrap');
      const checkBox = document.getElementById('habit-check-today');
      if (checkWrap) checkWrap.style.display = 'block';
      if (checkBox) {
        checkBox.disabled = false;
        checkBox.checked = false;
      }
    }

    dialog.showModal();
  }

  bindHabitModal() {
    const dialog = document.getElementById('habit-dialog');
    const form = dialog?.querySelector('#habit-form');
    if (!form) return;

    const startInput = document.getElementById('habit-input-start-date');
    const syncCheckTodayVisibility = () => {
      if (form.dataset.editId) return;
      const checkWrap = document.getElementById('habit-check-today-wrap');
      const checkBox = document.getElementById('habit-check-today');
      const isFuture = Boolean(startInput && startInput.value > getLocalDateStr());
      if (checkWrap) checkWrap.style.display = isFuture ? 'none' : 'block';
      if (checkBox) {
        checkBox.disabled = isFuture;
        if (isFuture) checkBox.checked = false;
      }
    };
    startInput?.addEventListener('change', syncCheckTodayVisibility);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const habitData = {
        name: document.getElementById('habit-input-name').value,
        category: document.getElementById('habit-input-category').value,
        icon: document.getElementById('habit-input-icon').value,
        targetTime: document.getElementById('habit-input-time').value,
        frequency: document.getElementById('habit-input-freq').value,
        startDate: document.getElementById('habit-input-start-date')?.value || getLocalDateStr(),
        checkedToday: document.getElementById('habit-check-today')?.checked
      };

      if (form.dataset.editId) {
        this.habits.updateHabit(form.dataset.editId, habitData);
      } else {
        this.habits.createHabit(habitData);
      }

      dialog.close();
    });
  }

  // --- Food Modal (Search, Photo AI Scan, Manual) ---
  openFoodModal(activeTab = 'search') {
    const dialog = document.getElementById('food-dialog');
    if (!dialog) return;

    this.switchFoodModalTab(activeTab);
    this.renderFoodDatabaseResults('');
    dialog.showModal();
  }

  switchFoodModalTab(tabName) {
    const dialog = document.getElementById('food-dialog');
    if (!dialog) return;

    dialog.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    dialog.querySelectorAll('.food-tab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === `food-pane-${tabName}`);
    });
  }

  bindFoodModal() {
    const dialog = document.getElementById('food-dialog');
    if (!dialog) return;

    // Tab buttons
    dialog.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.switchFoodModalTab(e.currentTarget.dataset.tab);
      });
    });

    // 1. Search Database Tab
    const searchInput = dialog.querySelector('#food-db-search-input');
    searchInput?.addEventListener('input', (e) => {
      this.renderFoodDatabaseResults(e.target.value);
    });

    // 2. Photo Scan Tab Preset Buttons
    this.renderPhotoPresets();

    // Custom File upload / Camera take photo input
    const photoInput = dialog.querySelector('#food-camera-input');
    photoInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        this.simulatePhotoAnalysis({
          label: file.name,
          imageUrl: event.target.result,
          detectedFood: 'Home-Prepared Balanced Dish',
          confidence: 82,
          portion: '1 bowl / plate (approx 340g)',
          estimatedCalories: 460,
          protein: 30,
          carbs: 45,
          fat: 16,
          fiber: 5,
          sodium: 480,
          notes: 'Estimated from visual contours and portion density. Please verify components before logging.'
        });
      };
      reader.readAsDataURL(file);
    });

    // Manual Food Form
    const manualForm = dialog.querySelector('#food-manual-form');
    manualForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.nutrition.addFoodLog({
        mealType: document.getElementById('food-manual-type').value,
        name: document.getElementById('food-manual-name').value,
        portion: document.getElementById('food-manual-portion').value,
        calories: document.getElementById('food-manual-cal').value,
        protein: document.getElementById('food-manual-protein').value,
        carbs: document.getElementById('food-manual-carbs').value,
        fat: document.getElementById('food-manual-fat').value,
        fiber: document.getElementById('food-manual-fiber').value,
        sodium: document.getElementById('food-manual-sodium').value,
        isEstimate: false,
        source: 'Manual'
      });
      dialog.close();
    });
  }

  renderFoodDatabaseResults(query) {
    const list = document.getElementById('food-db-results-list');
    if (!list) return;

    const q = query.trim().toLowerCase();
    const filtered = q
      ? FOOD_DATABASE.filter(f => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q))
      : FOOD_DATABASE;

    list.innerHTML = filtered.map(item => `
      <div class="food-db-item" data-id="${item.id}">
        <span class="food-db-icon">${item.icon}</span>
        <div class="food-db-info">
          <span class="food-db-name">${item.name}</span>
          <span class="food-db-portion">${item.portion} • ${item.category}</span>
        </div>
        <div class="food-db-macros">
          <span class="food-db-cal"><strong>${item.calories}</strong> kcal</span>
          <span class="food-db-pcf">P: ${item.protein}g | C: ${item.carbs}g | F: ${item.fat}g</span>
        </div>
        <button class="btn btn-primary btn-xs btn-log-db-food" data-id="${item.id}">
          + Log
        </button>
      </div>
    `).join('');

    list.querySelectorAll('.btn-log-db-food').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const item = FOOD_DATABASE.find(f => f.id === id);
        if (item) {
          const mealType = document.getElementById('food-db-meal-type')?.value || item.category;
          this.nutrition.addFoodLog({
            ...item,
            mealType,
            isEstimate: false,
            source: 'Database'
          });
          document.getElementById('food-dialog')?.close();
        }
      });
    });
  }

  renderPhotoPresets() {
    const mount = document.getElementById('photo-presets-mount');
    if (!mount) return;

    mount.innerHTML = PHOTO_SAMPLE_PRESETS.map(p => `
      <div class="photo-preset-card" data-id="${p.id}">
        <img src="${p.imageUrl}" alt="${p.label}" class="preset-img" />
        <span class="preset-title">${p.label}</span>
      </div>
    `).join('');

    mount.querySelectorAll('.photo-preset-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const preset = PHOTO_SAMPLE_PRESETS.find(p => p.id === id);
        if (preset) {
          this.simulatePhotoAnalysis(preset);
        }
      });
    });
  }

  simulatePhotoAnalysis(preset) {
    const analysisCard = document.getElementById('photo-analysis-results-card');
    if (!analysisCard) return;

    // Show simulated AI scanning animation
    analysisCard.innerHTML = `
      <div class="photo-scanning-animation">
        <div class="scanner-spinner"></div>
        <h4>Analyzing Visual Portions & Density...</h4>
        <p>Detecting macronutrient markers and volumetric contours</p>
      </div>
    `;
    analysisCard.style.display = 'block';

    setTimeout(() => {
      analysisCard.innerHTML = `
        <div class="analysis-result-box">
          <div class="analysis-preview-row">
            <img src="${preset.imageUrl}" class="analyzed-dish-thumb" alt="Dish photo" />
            <div class="analysis-dish-details">
              <div class="confidence-badge">
                <span class="confidence-dot"></span>
                <span>Visual Estimation: ~${preset.confidence}% confidence</span>
              </div>
              <h4 class="detected-title">${preset.detectedFood}</h4>
              <p class="detected-notes">${preset.notes}</p>
            </div>
          </div>

          <!-- Medical Disclaimer for Photo Results -->
          <div class="modal-disclaimer-callout">
            <strong>Notice:</strong> Photographic volume heuristics provide broad estimates. Actual caloric and macronutrient density depends on preparation and oils. <em>Adjust portions and values below before logging.</em>
          </div>

          <!-- Editable Fields Before Saving -->
          <form id="form-confirm-photo-food" class="photo-confirm-grid">
            <div class="form-group">
              <label>Meal Category</label>
              <select id="photo-confirm-meal-type" class="form-select">
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch" selected>Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>

            <div class="form-group">
              <label>Dish Description</label>
              <input type="text" id="photo-confirm-name" value="${preset.detectedFood}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Serving Portion</label>
              <input type="text" id="photo-confirm-portion" value="${preset.portion}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Estimated Calories (kcal)</label>
              <input type="number" id="photo-confirm-cal" value="${preset.estimatedCalories}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Protein (g)</label>
              <input type="number" id="photo-confirm-protein" value="${preset.protein}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Carbohydrates (g)</label>
              <input type="number" id="photo-confirm-carbs" value="${preset.carbs}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Fat (g)</label>
              <input type="number" id="photo-confirm-fat" value="${preset.fat}" class="form-input" />
            </div>

            <div class="form-group">
              <label>Fiber (g)</label>
              <input type="number" id="photo-confirm-fiber" value="${preset.fiber}" class="form-input" />
            </div>

            <div class="form-actions-full">
              <button type="submit" class="btn btn-primary btn-sm">
                ✓ Confirm & Log Estimated Meal
              </button>
            </div>
          </form>
        </div>
      `;

      analysisCard.querySelector('#form-confirm-photo-food')?.addEventListener('submit', (ev) => {
        ev.preventDefault();
        this.nutrition.addFoodLog({
          mealType: document.getElementById('photo-confirm-meal-type').value,
          name: document.getElementById('photo-confirm-name').value,
          portion: document.getElementById('photo-confirm-portion').value,
          calories: document.getElementById('photo-confirm-cal').value,
          protein: document.getElementById('photo-confirm-protein').value,
          carbs: document.getElementById('photo-confirm-carbs').value,
          fat: document.getElementById('photo-confirm-fat').value,
          fiber: document.getElementById('photo-confirm-fiber').value,
          sodium: preset.sodium,
          isEstimate: true,
          confidence: preset.confidence,
          source: 'Photo Estimate'
        });
        document.getElementById('food-dialog')?.close();
      });
    }, 600);
  }

  // --- Auth & Account Modal ---
  openAuthModal() {
    const dialog = document.getElementById('auth-dialog');
    if (!dialog) return;

    const users = storage.getUsers();
    const usersMount = dialog.querySelector('#auth-existing-users-list');
    if (usersMount) {
      usersMount.innerHTML = users.map(u => `
        <div class="user-switch-item ${u.id === storage.activeUserId ? 'active-user' : ''}" data-id="${u.id}">
          <img src="${u.avatar}" class="user-item-avatar" alt="${u.name}" />
          <div class="user-item-info">
            <span class="user-item-name">${u.name} ${u.id === storage.activeUserId ? '(Active)' : ''}</span>
            <span class="user-item-email">${u.email}</span>
          </div>
          ${u.id !== storage.activeUserId ? `
            <button class="btn btn-secondary btn-xs btn-switch-user" data-id="${u.id}">Switch</button>
          ` : ''}
        </div>
      `).join('');

      usersMount.querySelectorAll('.btn-switch-user').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.dataset.id;
          storage.activeUserId = id;
          storage.currentUser = storage.getUsers().find(u => u.id === id);
          localStorage.setItem('zenith_active_user_id', id);
          storage.loadActiveUserState();
          storage.notifyListeners();
          this.updateUserHeader();
          this.switchView(this.currentView);
          dialog.close();
        });
      });
    }

    dialog.showModal();
  }

  bindAuthModal() {
    const dialog = document.getElementById('auth-dialog');
    if (!dialog) return;

    const setInlineFeedback = (id, message, type = 'error') => {
      const el = dialog.querySelector(id);
      if (!el) return;
      el.textContent = message || '';
      el.className = message ? `inline-feedback is-${type}` : 'inline-feedback';
    };

    const forgotForm = dialog.querySelector('#auth-forgot-form');

    // Login Form
    dialog.querySelector('#auth-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      setInlineFeedback('#auth-login-feedback', '');
      const email = document.getElementById('auth-login-email').value;
      const pass = document.getElementById('auth-login-password').value;
      const res = storage.login(email, pass);
      if (res.success) {
        this.updateUserHeader();
        this.switchView(this.currentView);
        dialog.close();
      } else {
        setInlineFeedback('#auth-login-feedback', res.message, 'error');
      }
    });

    // Sign Up Form
    dialog.querySelector('#auth-signup-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      setInlineFeedback('#auth-signup-feedback', '');
      const name = document.getElementById('auth-signup-name').value;
      const email = document.getElementById('auth-signup-email').value;
      const pass = document.getElementById('auth-signup-password').value;
      const res = storage.signUp(name, email, pass);
      if (res.success) {
        this.updateUserHeader();
        this.switchView('overview');
        dialog.close();
      } else {
        setInlineFeedback('#auth-signup-feedback', res.message, 'error');
      }
    });

    // 1-Click Demo Login
    dialog.querySelector('#btn-auth-demo-instant')?.addEventListener('click', () => {
      const res = storage.loginDemo();
      if (res.success) {
        this.updateUserHeader();
        this.switchView(this.currentView);
        dialog.close();
      }
    });

    // Open inline Forgot Password form (replaces fake prompt/toast)
    dialog.querySelector('#btn-forgot-password')?.addEventListener('click', () => {
      setInlineFeedback('#auth-forgot-feedback', '');
      const loginEmail = document.getElementById('auth-login-email')?.value || '';
      const forgotEmail = document.getElementById('auth-forgot-email');
      if (forgotEmail && loginEmail && !forgotEmail.value) forgotEmail.value = loginEmail;
      if (forgotForm) forgotForm.style.display = 'block';
    });

    dialog.querySelector('#btn-forgot-cancel')?.addEventListener('click', () => {
      setInlineFeedback('#auth-forgot-feedback', '');
      if (forgotForm) forgotForm.style.display = 'none';
    });

    // Real backend password-reset request (no simulated success)
    forgotForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('auth-forgot-email');
      const submitBtn = dialog.querySelector('#btn-forgot-submit');
      const email = (emailInput?.value || '').trim().toLowerCase();

      if (!email) {
        setInlineFeedback('#auth-forgot-feedback', 'Please enter a valid email address.', 'error');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      setInlineFeedback('#auth-forgot-feedback', 'Sending request...', 'info');

      try {
        const resp = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok) {
          setInlineFeedback(
            '#auth-forgot-feedback',
            data.message || 'If an account exists for that email, a reset link has been sent.',
            'success'
          );
        } else {
          setInlineFeedback(
            '#auth-forgot-feedback',
            data.error || data.message || 'Password reset email service is unavailable.',
            'error'
          );
        }
      } catch {
        setInlineFeedback(
          '#auth-forgot-feedback',
          'Could not reach the password reset server. Start the backend with SMTP configured.',
          'error'
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // --- Pro Gate Dialog ---
    const proDialog = document.getElementById('pro-gate-dialog');
    if (proDialog) {
      proDialog.querySelectorAll('.btn-close-dialog').forEach(btn => {
        btn.addEventListener('click', () => proDialog.close());
      });
      proDialog.querySelector('#btn-pro-checkout')?.addEventListener('click', () => {
        proDialog.close();
      });
    }
  }


  // --- Mankind Suite Mini-Tools ---

  // 1. Eisenhower Matrix
  renderEisenhower() {
    const container = document.getElementById('eisenhower-view-content');
    if (!container) return;

    let tasks = [];
    try {
      tasks = JSON.parse(localStorage.getItem('zenith_eisenhower_tasks') || '[]');
    } catch {
      tasks = [];
    }

    if (tasks.length === 0) {
      tasks = [
        { id: '1', title: 'Complete Bioengineering Deliverable', quadrant: 'q1', done: false },
        { id: '2', title: 'Schedule Algorithms Exam Review', quadrant: 'q2', done: false },
        { id: '3', title: 'Batch respond to administrative emails', quadrant: 'q3', done: false },
        { id: '4', title: 'Organize desktop browser bookmarks', quadrant: 'q4', done: true }
      ];
      localStorage.setItem('zenith_eisenhower_tasks', JSON.stringify(tasks));
    }

    const quadrants = [
      { id: 'q1', name: 'Urgent & Important', badge: 'badge-q1', sub: 'Do Immediately' },
      { id: 'q2', name: 'Not Urgent & Important', badge: 'badge-q2', sub: 'Schedule' },
      { id: 'q3', name: 'Urgent & Not Important', badge: 'badge-q3', sub: 'Delegate / Batch' },
      { id: 'q4', name: 'Not Urgent & Not Important', badge: 'badge-q4', sub: 'Eliminate' }
    ];

    container.innerHTML = `
      <div class="tool-view-wrapper">
        <div class="tool-header-card glass-panel">
          <div>
            <h2 class="tool-title"><i data-lucide="grid"></i> Eisenhower Matrix</h2>
            <p class="tool-subtitle">Prioritize tasks by urgency and long-term significance.</p>
          </div>
        </div>

        <div class="eisenhower-grid">
          ${quadrants.map(q => {
            const qTasks = tasks.filter(t => t.quadrant === q.id);
            return `
              <div class="quadrant-card glass-panel" data-quadrant="${q.id}">
                <div class="quadrant-header">
                  <div>
                    <h4 style="font-size: 0.95rem; font-weight: 600;">${q.name}</h4>
                    <span style="font-size: 0.74rem; color: var(--text-muted);">${q.sub}</span>
                  </div>
                  <span class="quadrant-badge ${q.badge}">${qTasks.filter(t => !t.done).length} Pending</span>
                </div>

                <div class="quadrant-task-list">
                  ${qTasks.map(t => `
                    <div class="quadrant-task-item ${t.done ? 'done' : ''}" data-id="${t.id}">
                      <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; flex: 1;">
                        <input type="checkbox" class="task-checkbox" data-id="${t.id}" ${t.done ? 'checked' : ''} />
                        <span>${t.title}</span>
                      </label>
                      <button class="btn-icon btn-delete-matrix-task" data-id="${t.id}" title="Remove task">✕</button>
                    </div>
                  `).join('') || '<div class="empty-state-sm">No items in this quadrant.</div>'}
                </div>

                <form class="quadrant-add-form" data-quadrant="${q.id}">
                  <input type="text" placeholder="Add task..." required class="form-input-sm" style="flex: 1;" />
                  <button type="submit" class="btn btn-secondary btn-sm">+</button>
                </form>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.task-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        const task = tasks.find(t => t.id === id);
        if (task) {
          task.done = e.target.checked;
          localStorage.setItem('zenith_eisenhower_tasks', JSON.stringify(tasks));
          this.renderEisenhower();
        }
      });
    });

    container.querySelectorAll('.btn-delete-matrix-task').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        tasks = tasks.filter(t => t.id !== id);
        localStorage.setItem('zenith_eisenhower_tasks', JSON.stringify(tasks));
        this.renderEisenhower();
      });
    });

    container.querySelectorAll('.quadrant-add-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        const title = input.value.trim();
        const qId = form.dataset.quadrant;
        if (title) {
          tasks.push({ id: 'task_' + Date.now(), title, quadrant: qId, done: false });
          localStorage.setItem('zenith_eisenhower_tasks', JSON.stringify(tasks));
          this.renderEisenhower();
        }
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // 2. Breathwork Pacer
  renderBreathwork() {
    const container = document.getElementById('breathwork-view-content');
    if (!container) return;

    if (!this.breathState) {
      this.breathState = {
        isRunning: false,
        intervalId: null,
        cycles: 0,
        phase: 'Ready',
        countdown: 4
      };
    }

    container.innerHTML = `
      <div class="tool-view-wrapper">
        <div class="tool-header-card glass-panel">
          <div>
            <h2 class="tool-title"><i data-lucide="wind"></i> Breathwork Pacer</h2>
            <p class="tool-subtitle">Box breathing (4-4-4-4) to regulate autonomic nervous system states.</p>
          </div>
          <span class="stat-badge badge-emerald" id="breath-cycle-badge">Cycles Completed: ${this.breathState.cycles}</span>
        </div>

        <div class="breathwork-card glass-panel">
          <div class="breathwork-circle-wrap">
            <div class="breathwork-circle" id="breath-circle">
              <span class="breathwork-phase-lbl" id="breath-phase">${this.breathState.phase}</span>
              <span class="breathwork-sec-lbl" id="breath-seconds">${this.breathState.countdown}s</span>
            </div>
          </div>

          <div style="display: flex; gap: 12px;">
            <button class="btn btn-primary btn-md" id="btn-breath-toggle" style="min-width: 140px;">
              ${this.breathState.isRunning ? 'Pause Pacer' : 'Begin Pacing'}
            </button>
            <button class="btn btn-secondary btn-md" id="btn-breath-reset">Reset</button>
          </div>
        </div>
      </div>
    `;

    const circleEl = container.querySelector('#breath-circle');
    const phaseEl = container.querySelector('#breath-phase');
    const secEl = container.querySelector('#breath-seconds');
    const toggleBtn = container.querySelector('#btn-breath-toggle');
    const cycleBadge = container.querySelector('#breath-cycle-badge');

    const phases = [
      { name: 'Inhale', duration: 4, scale: 'scale(1.35)' },
      { name: 'Hold', duration: 4, scale: 'scale(1.35)' },
      { name: 'Exhale', duration: 4, scale: 'scale(1.0)' },
      { name: 'Hold', duration: 4, scale: 'scale(1.0)' }
    ];

    let currentPhaseIndex = 0;
    let secLeft = 4;

    const stopPacer = () => {
      if (this.breathState.intervalId) {
        clearInterval(this.breathState.intervalId);
        this.breathState.intervalId = null;
      }
      this.breathState.isRunning = false;
      if (toggleBtn) toggleBtn.textContent = 'Begin Pacing';
      if (phaseEl) phaseEl.textContent = 'Ready';
      if (circleEl) circleEl.style.transform = 'scale(1.0)';
    };

    const startPacer = () => {
      this.breathState.isRunning = true;
      if (toggleBtn) toggleBtn.textContent = 'Pause Pacer';
      currentPhaseIndex = 0;
      secLeft = phases[0].duration;

      if (phaseEl) phaseEl.textContent = phases[0].name;
      if (circleEl) circleEl.style.transform = phases[0].scale;
      if (secEl) secEl.textContent = `${secLeft}s`;

      this.breathState.intervalId = setInterval(() => {
        secLeft--;
        if (secLeft <= 0) {
          currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
          if (currentPhaseIndex === 0) {
            this.breathState.cycles++;
            if (cycleBadge) cycleBadge.textContent = `Cycles Completed: ${this.breathState.cycles}`;
          }
          const curr = phases[currentPhaseIndex];
          secLeft = curr.duration;
          if (phaseEl) phaseEl.textContent = curr.name;
          if (circleEl) circleEl.style.transform = curr.scale;
        }
        if (secEl) secEl.textContent = `${secLeft}s`;
      }, 1000);
    };

    toggleBtn?.addEventListener('click', () => {
      if (this.breathState.isRunning) {
        stopPacer();
      } else {
        startPacer();
      }
    });

    container.querySelector('#btn-breath-reset')?.addEventListener('click', () => {
      stopPacer();
      this.breathState.cycles = 0;
      if (cycleBadge) cycleBadge.textContent = 'Cycles Completed: 0';
      if (secEl) secEl.textContent = '4s';
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // 3. Universal Converter
  renderConverter() {
    const container = document.getElementById('converter-view-content');
    if (!container) return;

    const conversions = {
      length: {
        units: ['Meters', 'Kilometers', 'Feet', 'Inches', 'Miles'],
        toBase: { Meters: 1, Kilometers: 1000, Feet: 0.3048, Inches: 0.0254, Miles: 1609.34 }
      },
      weight: {
        units: ['Kilograms', 'Grams', 'Pounds', 'Ounces'],
        toBase: { Kilograms: 1, Grams: 0.001, Pounds: 0.453592, Ounces: 0.0283495 }
      },
      data: {
        units: ['Megabytes', 'Gigabytes', 'Terabytes', 'Kilobytes'],
        toBase: { Megabytes: 1, Gigabytes: 1024, Terabytes: 1048576, Kilobytes: 0.0009765625 }
      }
    };

    let activeCategory = 'length';

    const renderForm = (catKey) => {
      const cat = conversions[catKey];
      return `
        <div class="converter-card glass-panel">
          <div class="converter-tabs">
            <button class="converter-tab-btn ${catKey === 'length' ? 'active' : ''}" data-cat="length">Length</button>
            <button class="converter-tab-btn ${catKey === 'weight' ? 'active' : ''}" data-cat="weight">Weight & Mass</button>
            <button class="converter-tab-btn ${catKey === 'data' ? 'active' : ''}" data-cat="data">Digital Data</button>
          </div>

          <div class="converter-row">
            <div class="form-group" style="margin: 0;">
              <label>From</label>
              <input type="number" id="conv-from-val" value="1" step="any" class="form-input" />
              <select id="conv-from-unit" class="form-select" style="margin-top: 8px;">
                ${cat.units.map(u => `<option value="${u}">${u}</option>`).join('')}
              </select>
            </div>

            <div class="converter-swap-icon">
              <i data-lucide="arrow-left-right"></i>
            </div>

            <div class="form-group" style="margin: 0;">
              <label>To Result</label>
              <input type="number" id="conv-to-val" readonly class="form-input" style="background: var(--bg-card);" />
              <select id="conv-to-unit" class="form-select" style="margin-top: 8px;">
                ${cat.units.map((u, i) => `<option value="${u}" ${i === 1 ? 'selected' : ''}>${u}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="tool-view-wrapper">
        <div class="tool-header-card glass-panel">
          <div>
            <h2 class="tool-title"><i data-lucide="arrow-left-right"></i> Universal Converter</h2>
            <p class="tool-subtitle">Instant precision conversion between scientific and everyday units.</p>
          </div>
        </div>
        <div id="converter-mount">
          ${renderForm(activeCategory)}
        </div>
      </div>
    `;

    const calculate = () => {
      const fromVal = parseFloat(container.querySelector('#conv-from-val')?.value || 0);
      const fromUnit = container.querySelector('#conv-from-unit')?.value;
      const toUnit = container.querySelector('#conv-to-unit')?.value;
      const toValInput = container.querySelector('#conv-to-val');
      if (!toValInput) return;

      const cat = conversions[activeCategory];
      const baseValue = fromVal * cat.toBase[fromUnit];
      const result = baseValue / cat.toBase[toUnit];
      toValInput.value = parseFloat(result.toFixed(6));
    };

    const attachConvEvents = () => {
      container.querySelector('#conv-from-val')?.addEventListener('input', calculate);
      container.querySelector('#conv-from-unit')?.addEventListener('change', calculate);
      container.querySelector('#conv-to-unit')?.addEventListener('change', calculate);

      container.querySelectorAll('.converter-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          activeCategory = e.currentTarget.dataset.cat;
          const mount = container.querySelector('#converter-mount');
          if (mount) {
            mount.innerHTML = renderForm(activeCategory);
            attachConvEvents();
            calculate();
            if (window.lucide) window.lucide.createIcons();
          }
        });
      });
    };

    attachConvEvents();
    calculate();
    if (window.lucide) window.lucide.createIcons();
  }

}

// Instantiate and attach globally
window.addEventListener('DOMContentLoaded', () => {
  window.zenith = new ZenithApp();
});


})();
