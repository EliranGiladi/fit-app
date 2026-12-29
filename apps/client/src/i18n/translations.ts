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
      progress: 'Progress',
      managementPage: 'Admin',
      language: 'Language',
    },
    footer: {
      title: 'Fit — your daily calorie budget',
      description:
        'Log what you eat, tell us how you trained, and always know how much you have left for today.',
      copyright: (year: number) => `© ${year} Fit. All rights reserved.`,
      privacy: 'Privacy Policy',
      deleteAccount: 'Delete account',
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
    progress: {
      title: 'Your progress',
      subtitle: 'Log your weight every day and see how you move toward your goal.',
      loadError: 'Could not load your progress. Please refresh the page.',
      logTitle: "Log today's weight",
      logSubtitle: "Record your weight for today. We'll keep it on the graph.",
      weightLabel: 'Weight',
      save: 'Save weight',
      saving: 'Saving...',
      saved: 'Weight saved',
      saveError: 'Could not save weight',
      invalidWeight: 'Enter a valid weight (20-500).',
      historyTitle: 'Recent entries',
      chartTitle: 'Weight over time',
      chartSubtitle: 'Your logged weight compared to your target.',
      graphAria: 'Weight progress chart',
      noData: 'No weight entries yet. Log your first weight to see the graph.',
      targetLabel: 'Target',
      goalNote: 'Goal',
      weeklyPace: 'Weekly pace',
      current: 'Current weight',
      target: 'Target weight',
      toGo: 'Remaining',
      atGoal: 'At goal',
      above: 'above target',
      below: 'below target',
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
    legal: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: December 29, 2026',
        intro:
          'Fit ("the app", "we") helps you track your daily calorie budget, meals, workouts and weight progress. This policy explains what information we collect, why we collect it, and the choices you have.',
        sections: [
          {
            heading: 'Information we collect',
            body: 'Account details: your email address and a hashed password. Fitness data you enter: current weight, target weight, weekly pace, meals (name and calories), workouts (type and duration) and daily weight logs. We also store the calories and daily allowance calculated from that data.',
          },
          {
            heading: 'How we use your information',
            body: 'We use your data only to provide the app: calculating your daily calorie allowance, showing your meal and workout history, drawing your weight progress graph, and keeping you signed in. We do not sell your data, and the app contains no advertising.',
          },
          {
            heading: 'AI meal estimation',
            body: 'When you use the AI meal estimate, the text description you type is sent to the Google Gemini API to estimate a meal name and calories. Do not include personal details in that description. The estimate is saved like any other meal you log.',
          },
          {
            heading: 'Cookies',
            body: 'We use two strictly necessary, httpOnly cookies to keep you signed in: an access token (about 15 minutes) and a refresh token (up to 7 days). We do not use analytics or advertising cookies. You can clear them at any time by logging out.',
          },
          {
            heading: 'Where your data is stored',
            body: 'Your data is stored in a PostgreSQL database hosted on Supabase, encrypted in transit with TLS. Passwords are hashed with bcrypt and never stored in plain text.',
          },
          {
            heading: 'Data retention and deletion',
            body: 'Your data is kept for as long as your account exists. You can delete your account and all associated data at any time from the Delete Account page. Deletion is immediate and permanent.',
          },
          {
            heading: 'Children',
            body: 'The app is not directed to children under 13, and we do not knowingly collect data from them.',
          },
          {
            heading: 'Changes to this policy',
            body: 'We may update this policy as the app evolves. The latest version is always available on this page, with the update date shown above.',
          },
        ],
        contactHeading: 'Contact',
        contactBody:
          'For privacy questions or deletion requests you cannot complete in the app, contact us at',
      },
      accountDeletion: {
        title: 'Delete your account',
        intro:
          'You can permanently delete your Fit account and all your data right here. This page also serves as the account deletion request page for Google Play.',
        dataTitle: 'What will be deleted',
        data: [
          'Your account and email address',
          'Your profile: current weight, target weight and weekly pace',
          'All meal entries and calorie history',
          'All workout entries and burned-calorie history',
          'All daily weight logs used for the progress graph',
          'All active sessions on every device',
        ],
        warning:
          'This action is permanent and cannot be undone. Your account and all data listed above are erased immediately.',
        signedInNote:
          'You are signed in. Deleting your account will sign you out on all devices.',
        signedOutNote:
          'To delete your account, sign in first so we can verify that the account is yours.',
        loginLink: 'Go to login',
        deleteButton: 'Delete my account permanently',
        confirmTitle: 'Delete your account?',
        confirmText:
          'This will erase your account and all your data immediately. It cannot be undone.',
        confirmYes: 'Yes, delete permanently',
        confirmCancel: 'Cancel',
        deleting: 'Deleting...',
        deleted: 'Your account and all your data have been deleted.',
        error: 'Could not delete your account. Please try again.',
        supportTitle: 'Cannot sign in?',
        supportText:
          'If you no longer have access to your account, email us from the address associated with the account and we will delete it for you:',
      },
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
      progress: 'התקדמות',
      managementPage: 'ניהול',
      language: 'שפה',
    },
    footer: {
      title: 'Fit — תקציב הקלוריות היומי שלך',
      description:
        'רשמו מה אכלתם, ספרו לנו איך התאמנתם, ותמיד תדעו כמה נשאר לכם להיום.',
      copyright: (year: number) => `© ${year} Fit. כל הזכויות שמורות.`,
      privacy: 'מדיניות פרטיות',
      deleteAccount: 'מחיקת חשבון',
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
    progress: {
      title: 'ההתקדמות שלי',
      subtitle: 'רשמו את המשקל כל יום וראו את ההתקדמות לעבר היעד.',
      loadError: 'לא ניתן היה לטעון את ההתקדמות. רעננו את העמוד.',
      logTitle: 'רישום משקל היום',
      logSubtitle: 'תעדכנו את המשקל של היום ונשמור אותו בגרף.',
      weightLabel: 'משקל',
      save: 'שמירת משקל',
      saving: 'שומר...',
      saved: 'המשקל נשמר',
      saveError: 'לא ניתן היה לשמור את המשקל',
      invalidWeight: 'הזינו משקל תקין (20-500).',
      historyTitle: 'רישומים אחרונים',
      chartTitle: 'משקל לאורך זמן',
      chartSubtitle: 'המשקל שרשמתם להשוואת היעד.',
      graphAria: 'גרף התקדמות משקל',
      noData: 'עדיין אין רישומי משקל. רשמו משקל כדי לראות את הגרף.',
      targetLabel: 'יעד',
      goalNote: 'יעד',
      weeklyPace: 'קצב שבועי',
      current: 'משקל נוכחי',
      target: 'משקל יעד',
      toGo: 'נותר',
      atGoal: 'הגעתם ליעד',
      above: 'מעל היעד',
      below: 'מתחת ליעד',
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
    legal: {
      privacy: {
        title: 'מדיניות פרטיות',
        updated: 'עדכון אחרון: 29 בדצמבר 2026',
        intro:
          'Fit ("האפליקציה", "אנחנו") עוזרת לכם לעקוב אחר תקציב הקלוריות היומי, הארוחות, האימונים וההתקדמות במשקל. המדיניות הזו מסבירה איזה מידע אנחנו אוספים, למה, ואילו אפשרויות יש לכם.',
        sections: [
          {
            heading: 'המידע שאנחנו אוספים',
            body: 'פרטי חשבון: כתובת האימייל שלכם וסיסמה מוצפנת. נתוני כושר שאתם מזינים: משקל נוכחי, משקל יעד, קצב שבועי, ארוחות (שם וקלוריות), אימונים (סוג ומשך) ורישומי משקל יומיים. אנחנו שומרים גם את הקלוריות והתקציב היומי שחושבו מהנתונים האלה.',
          },
          {
            heading: 'איך אנחנו משתמשים במידע',
            body: 'אנחנו משתמשים בנתונים רק כדי לספק את האפליקציה: חישוב תקציב הקלוריות היומי, הצגת היסטוריית הארוחות והאימונים, ציור גרף ההתקדמות במשקל ושמירה על החיבור לחשבון. אנחנו לא מוכרים את המידע שלכם, והאפליקציה אינה מכילה פרסומות.',
          },
          {
            heading: 'הערכת ארוחה עם AI',
            body: 'כשאתם משתמשים בהערכת ארוחה עם AI, תיאור הטקסט שאתם מקלידים נשלח ל-Google Gemini API כדי להעריך שם ארוחה וקלוריות. אל תכללו בתיאור פרטים אישיים. ההערכה נשמרת כמו כל ארוחה אחרת שאתם רושמים.',
          },
          {
            heading: 'עוגיות (Cookies)',
            body: 'אנחנו משתמשים בשתי עוגיות הכרחיות בלבד (httpOnly) כדי לשמור על החיבור לחשבון: access token (כ-15 דקות) ו-refresh token (עד 7 ימים). אנחנו לא משתמשים בעוגיות אנליטיקה או פרסום. אפשר למחוק אותן בכל עת על ידי התנתקות.',
          },
          {
            heading: 'איפה המידע נשמר',
            body: 'המידע שלכם נשמר במסד נתונים PostgreSQL המתארח ב-Supabase, ומוצפן בתעבורה עם TLS. סיסמאות מוצפנות עם bcrypt ולא נשמרות בטקסט גלוי.',
          },
          {
            heading: 'שמירת מידע ומחיקה',
            body: 'המידע נשמר כל עוד החשבון שלכם קיים. אפשר למחוק את החשבון ואת כל המידע הקשור אליו בכל עת מעמוד מחיקת החשבון. המחיקה מיידית ובלתי הפיכה.',
          },
          {
            heading: 'ילדים',
            body: 'האפליקציה אינה מיועדת לילדים מתחת לגיל 13, ואיננו אוספים ביודעין מידע מהם.',
          },
          {
            heading: 'שינויים במדיניות',
            body: 'אנחנו עשויים לעדכן את המדיניות הזו ככל שהאפליקציה מתפתחת. הגרסה העדכנית תמיד זמינה בעמוד הזה, עם תאריך העדכון שלמעלה.',
          },
        ],
        contactHeading: 'יצירת קשר',
        contactBody:
          'לשאלות פרטיות או בקשות מחיקה שלא הצלחתם לבצע באפליקציה, כתבו לנו לכתובת',
      },
      accountDeletion: {
        title: 'מחיקת חשבון',
        intro:
          'אפשר למחוק לצמיתות את חשבון ה-Fit שלכם ואת כל המידע שלכם ממש כאן. העמוד הזה משמש גם כעמוד בקשת מחיקת חשבון עבור Google Play.',
        dataTitle: 'מה יימחק',
        data: [
          'החשבון וכתובת האימייל שלכם',
          'הפרופיל: משקל נוכחי, משקל יעד וקצב שבועי',
          'כל רישומי הארוחות והיסטוריית הקלוריות',
          'כל רישומי האימונים והיסטוריית הקלוריות שנשרפו',
          'כל רישומי המשקל היומיים ששימשו לגרף ההתקדמות',
          'כל הסשנים הפעילים בכל המכשירים',
        ],
        warning:
          'הפעולה בלתי הפיכה. החשבון וכל המידע המפורט למעלה יימחקו מיידית.',
        signedInNote:
          'אתם מחוברים. מחיקת החשבון תנתק אתכם מכל המכשירים.',
        signedOutNote:
          'כדי למחוק את החשבון, התחברו קודם כדי שנוכל לוודא שהחשבון שלכם.',
        loginLink: 'מעבר להתחברות',
        deleteButton: 'מחיקת החשבון לצמיתות',
        confirmTitle: 'למחוק את החשבון?',
        confirmText:
          'הפעולה תמחק מיידית את החשבון ואת כל המידע שלכם. אי אפשר לבטל אותה.',
        confirmYes: 'כן, למחוק לצמיתות',
        confirmCancel: 'ביטול',
        deleting: 'מוחק...',
        deleted: 'החשבון וכל המידע שלכם נמחקו.',
        error: 'לא ניתן היה למחוק את החשבון. נסו שוב.',
        supportTitle: 'לא מצליחים להתחבר?',
        supportText:
          'אם אין לכם יותר גישה לחשבון, כתבו לנו מהכתובת המשויכת לחשבון ונמחק אותו עבורכם:',
      },
    },
  },
};

export type Translations = (typeof translations)['en'];

