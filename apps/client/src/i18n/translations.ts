export type Lang = 'en' | 'he';

export const LANG_STORAGE_KEY = 'fit-lang';

export const translations = {
  en: {
    meta: {
      title: 'Fit — Daily Calorie Budget',
    },
    languagePicker: {
      title: 'Choose your language',
      subtitle: 'You can change this later from the header.',
      english: 'English',
      hebrew: 'עברית',
      continue: 'Continue',
    },
    generic: {
      toast: {
        success: 'Saved successfully',
        error: 'Something went wrong. Please try again.',
      },
    },
    header: {
      title: 'Fit',
      login: 'Log in',
      signUp: 'Sign up',
      signout: 'Log out',
      dashboard: 'Dashboard',
      managementPage: 'Admin',
      language: 'Language',
    },
    footer: {
      title: 'Fit — your daily calorie budget',
      description:
        'Log what you eat, tell us how you trained, and always know how much you have left for today.',
      copyright: (year: number) => `© ${year} Fit. All rights reserved.`,
    },
    home: {
      hero: {
        title: 'Know your calories. Own your day.',
        description:
          'Set your weight and goal, log every meal in seconds, and see how your workout earns calories back.',
        contentButtonText: 'See how it works',
      },
      features: {
        title: 'How Fit works',
        items: [
          {
            title: 'Set your baseline',
            description:
              'Enter your current weight in kg or lbs and pick a goal — lose, maintain or gain. Fit turns that into your daily calorie allowance.',
          },
          {
            title: 'Log your meals',
            description:
              'Add each food item with its calories. Fit sums them up so you always know exactly what you have eaten today.',
          },
          {
            title: 'Move and earn back',
            description:
              "Tell Fit if you worked out and for how long. It estimates calories burned from your weight and adds them back to today's budget.",
          },
        ],
      },
      cta: {
        signedIn: 'Go to your dashboard',
        signedOut: "Get started — it's free",
      },
    },
    login: {
      identification: 'Welcome back',
      subtitle: "Log in to see today's calorie budget",
      connect: 'Log in',
      welcome: 'Logged in successfully',
      emailPlaceholder: 'Email',
      passwordPlaceholder: 'Password',
    },
    signup: {
      title: 'Create your account',
      subtitle: 'Start tracking your meals and workouts today',
      form: {
        emailPlaceholder: 'Email',
        passwordPlaceholder: 'Password',
      },
      passwordHint: 'At least 8 characters with upper-case, lower-case and a digit.',
      created: 'Account created — please log in',
    },
    dashboard: {
      title: "Today's dashboard",
      subtitle: 'Your allowance, your meals, your workouts — all in one place.',
      loading: 'Loading your day...',
      loadError: 'Could not load your summary. Please refresh the page.',
      summary: {
        allowance: 'Daily allowance',
        consumed: 'Eaten',
        burned: 'Burned',
        remaining: 'Remaining today',
        over: 'Over budget by',
        unit: 'kcal',
      },
      profile: {
        title: 'Your profile',
        subtitle: 'Set your current weight, target, and weekly pace to calculate your daily calories.',
        weightLabel: 'Current weight',
        targetWeightLabel: 'Target weight',
        unitLabel: 'Unit',
        weeklyChangeLabel: 'Weekly change',
        weeklyChangeHint: 'How much you want to gain/lose per week (0 to keep weight).',
        save: 'Update budget',
        saved: 'Profile updated',
        saveError: 'Could not update profile',
        dailyNeed: 'You need about',
        perDay: 'kcal per day',
        toReach: 'to reach your goal.',
      },
      meals: {
        title: 'Meals',
        subtitle: 'Log what you ate, or describe it and let AI estimate the calories.',
        describeLabel: 'Describe a meal',
        describePlaceholder: 'e.g. a glass of rice and 2 eggs',
        estimate: 'Estimate with AI',
        estimating: 'Estimating...',
        estimatedOne: 'Meal added from your description',
        estimatedMany: (count: number) => `${count} meals added from your description`,
        estimateError: 'Could not estimate calories. Try describing the meal differently.',
        nameLabel: 'Food item',
        namePlaceholder: 'e.g. Greek yogurt with berries',
        caloriesLabel: 'Calories',
        caloriesPlaceholder: 'e.g. 180',
        add: 'Add meal',
        added: 'Meal added',
        addError: 'Could not add meal. Check the name and calories.',
        removed: 'Meal removed',
        removeError: 'Could not remove meal',
        empty: 'Nothing logged yet today.',
        total: 'Total eaten',
        removeAria: (name: string) => `Remove ${name}`,
      },
      workouts: {
        title: 'Workouts',
        subtitle: 'Tell us if you worked out and for how long — we estimate the burn.',
        typeLabel: 'Workout',
        durationLabel: 'Duration (minutes)',
        durationPlaceholder: 'e.g. 30',
        add: 'Log workout',
        added: 'Workout logged',
        addError: 'Could not log workout',
        removed: 'Workout removed',
        removeError: 'Could not remove workout',
        empty: 'No workouts logged yet today.',
        total: 'Total burned',
        minutesShort: 'min',
        removeAria: (name: string) => `Remove ${name} workout`,
      },
      goalOptions: {
        lose: 'Lose weight',
        maintain: 'Maintain weight',
        gain: 'Gain weight',
      },
      workoutTypes: {
        walking: 'Walking',
        cardio: 'Cardio',
        strength: 'Strength training',
        hiit: 'HIIT',
        yoga: 'Yoga',
      },
    },
    admin: {
      title: 'Admin panel',
      description: 'Manage the users of the Fit app.',
      usersLink: 'Open users table',
    },
    usersTable: {
      title: 'Users',
      columns: {
        id: 'ID',
        email: 'Email',
        user_role: 'Role',
      },
    },
    notFound: {
      title: '404',
      description: 'This page does not exist',
      buttonText: 'Back to home',
    },
    tablePagination: {
      page: 'Page ',
      of: ' of ',
    },
    popup: {
      close: 'Close',
    },
  },
  he: {
    meta: {
      title: 'Fit — תקציב קלוריות יומי',
    },
    languagePicker: {
      title: 'בחרו שפה',
      subtitle: 'אפשר לשנות את זה אחר כך מהכותרת העליונה.',
      english: 'English',
      hebrew: 'עברית',
      continue: 'המשך',
    },
    generic: {
      toast: {
        success: 'נשמר בהצלחה',
        error: 'משהו השתבש. נסו שוב.',
      },
    },
    header: {
      title: 'Fit',
      login: 'התחברות',
      signUp: 'הרשמה',
      signout: 'התנתקות',
      dashboard: 'לוח בקרה',
      managementPage: 'ניהול',
      language: 'שפה',
    },
    footer: {
      title: 'Fit — תקציב הקלוריות היומי שלך',
      description:
        'רשמו מה אכלתם, ספרו לנו איך התאמנתם, ותמיד תדעו כמה נשאר לכם להיום.',
      copyright: (year: number) => `© ${year} Fit. כל הזכויות שמורות.`,
    },
    home: {
      hero: {
        title: 'תכירו את הקלוריות. שלטו ביום שלכם.',
        description:
          'הגדירו משקל ומטרה, רשמו כל ארוחה בשניות, וראו איך האימון מחזיר לכם קלוריות.',
        contentButtonText: 'איך זה עובד',
      },
      features: {
        title: 'איך Fit עובד',
        items: [
          {
            title: 'קובעים בסיס',
            description:
              'הזינו משקל נוכחי, משקל יעד וקצב שבועי. Fit יהפוך את זה לתקציב קלוריות יומי.',
          },
          {
            title: 'רושמים ארוחות',
            description:
              'הוסיפו כל פריט מזון עם הקלוריות שלו. Fit מסכמת הכל כדי שתדעו בדיוק מה אכלתם היום.',
          },
          {
            title: 'זזים ומרוויחים בחזרה',
            description:
              'ספרו ל-Fit אם התאמנתם וכמה זמן. היא מעריכה את שריפת הקלוריות לפי המשקל שלכם ומוסיפה אותן חזרה לתקציב של היום.',
          },
        ],
      },
      cta: {
        signedIn: 'ללוח הבקרה שלכם',
        signedOut: 'מתחילים — בחינם',
      },
    },
    login: {
      identification: 'ברוכים השבים',
      subtitle: 'התחברו כדי לראות את תקציב הקלוריות של היום',
      connect: 'התחברות',
      welcome: 'התחברתם בהצלחה',
      emailPlaceholder: 'אימייל',
      passwordPlaceholder: 'סיסמה',
    },
    signup: {
      title: 'יצירת חשבון',
      subtitle: 'התחילו לעקוב אחרי הארוחות והאימונים כבר היום',
      form: {
        emailPlaceholder: 'אימייל',
        passwordPlaceholder: 'סיסמה',
      },
      passwordHint: 'לפחות 8 תווים עם אות גדולה, אות קטנה וספרה.',
      created: 'החשבון נוצר — אפשר להתחבר',
    },
    dashboard: {
      title: 'לוח הבקרה של היום',
      subtitle: 'התקציב, הארוחות, האימונים — הכול במקום אחד.',
      loading: 'טוען את היום שלכם...',
      loadError: 'לא ניתן לטעון את הסיכום. רעננו את הדף.',
      summary: {
        allowance: 'תקציב יומי',
        consumed: 'נצרכו',
        burned: 'נשרפו',
        remaining: 'נשאר להיום',
        over: 'חריגה מהתקציב',
        unit: 'קק"ל',
      },
      profile: {
        title: 'הפרופיל שלכם',
        subtitle: 'הגדירו משקל נוכחי, יעד וקצב שבועי כדי לחשב את הקלוריות היומיות.',
        weightLabel: 'משקל נוכחי',
        targetWeightLabel: 'משקל יעד',
        unitLabel: 'יחידה',
        weeklyChangeLabel: 'שינוי שבועי',
        weeklyChangeHint: 'כמה אתם רוצים להעלות/להוריד בשבוע (0 לשמירה על המשקל).',
        save: 'עדכון תקציב',
        saved: 'הפרופיל עודכן',
        saveError: 'לא ניתן לעדכן את הפרופיל',
        dailyNeed: 'אתם צריכים בערך',
        perDay: 'קק"ל ליום',
        toReach: 'כדי להגיע ליעד.',
      },
      meals: {
        title: 'ארוחות',
        subtitle: 'רשמו מה אכלתם, או תארו את הארוחה וה-AI יעריך את הקלוריות.',
        describeLabel: 'תארו ארוחה',
        describePlaceholder: 'לדוגמה: כוס אורז ו-2 ביצים',
        estimate: 'הערכת קלוריות עם AI',
        estimating: 'מחשב...',
        estimatedOne: 'הארוחה נוספה לפי התיאור',
        estimatedMany: (count: number) => `${count} פריטים נוספו לפי התיאור`,
        estimateError: 'לא ניתן היה להעריך קלוריות. נסו לתאר את הארוחה אחרת.',
        nameLabel: 'פריט מזון',
        namePlaceholder: 'לדוגמה: יוגורט יווני עם פירות יער',
        caloriesLabel: 'קלוריות',
        caloriesPlaceholder: 'לדוגמה: 180',
        add: 'הוספת ארוחה',
        added: 'הארוחה נוספה',
        addError: 'לא ניתן להוסיף ארוחה. בדקו את השם והקלוריות.',
        removed: 'הארוחה הוסרה',
        removeError: 'לא ניתן להסיר את הארוחה',
        empty: 'עוד לא נרשמו ארוחות היום.',
        total: 'סה"כ נצרכו',
        removeAria: (name: string) => `הסרת ${name}`,
      },
      workouts: {
        title: 'אימונים',
        subtitle: 'ספרו לנו אם התאמנתם וכמה זמן — נחשב את השריפה.',
        typeLabel: 'אימון',
        durationLabel: 'משך (דקות)',
        durationPlaceholder: 'לדוגמה: 30',
        add: 'רישום אימון',
        added: 'האימון נרשם',
        addError: 'לא ניתן לרשום אימון',
        removed: 'האימון הוסר',
        removeError: 'לא ניתן להסיר את האימון',
        empty: 'עוד לא נרשמו אימונים היום.',
        total: 'סה"כ נשרפו',
        minutesShort: "דק'",
        removeAria: (name: string) => `הסרת אימון ${name}`,
      },
      goalOptions: {
        lose: 'ירידה במשקל',
        maintain: 'שמירה על המשקל',
        gain: 'עלייה במשקל',
      },
      workoutTypes: {
        walking: 'הליכה',
        cardio: 'אירובי',
        strength: 'אימון כוח',
        hiit: 'HIIT',
        yoga: 'יוגה',
      },
    },
    admin: {
      title: 'לוח ניהול',
      description: 'ניהול המשתמשים של אפליקציית Fit.',
      usersLink: 'פתיחת טבלת משתמשים',
    },
    usersTable: {
      title: 'משתמשים',
      columns: {
        id: 'מזהה',
        email: 'אימייל',
        user_role: 'תפקיד',
      },
    },
    notFound: {
      title: '404',
      description: 'העמוד הזה לא קיים',
      buttonText: 'חזרה לדף הבית',
    },
    tablePagination: {
      page: 'עמוד ',
      of: ' מתוך ',
    },
    popup: {
      close: 'סגירה',
    },
  },
};

export type Translations = (typeof translations)['en'];

