export type Language = 'en' | 'am';

export interface MottoItem {
  id: 'faith' | 'learning' | 'service';
  label: string;
  description: string;
}

export interface GuestTopic {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
}

export interface TranslationContent {
  brandName: string;
  brandAmharic: string;
  heroSubtitle: string;
  parishBadgeTitle: string;
  parishBadgeSubtitle: string;
  mottoItems: MottoItem[];
  mottoJoined: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  identifierLabel: string;
  identifierPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  showPassword: string;
  hidePassword: string;
  capsLockOn: string;
  rememberMe: string;
  demoFillLabel: string;
  signInButton: string;
  signingInButton: string;
  freeAccessButton: string;
  forgotPasswordLink: string;
  studentIdDetected: string;
  emailDetected: string;
  errors: {
    identifierRequired: string;
    identifierInvalid: string;
    passwordRequired: string;
    passwordShort: string;
  };
  forgotView: {
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    sendButton: string;
    sendingButton: string;
    sentTitle: string;
    sentDescription: string;
    secretariatNote: string;
    backToSignIn: string;
  };
  freeAccessView: {
    title: string;
    subtitle: string;
    enterGuestButton: string;
    backToSignIn: string;
    topics: GuestTopic[];
  };
  successView: {
    studentBadge: string;
    guestBadge: string;
    studentTitle: string;
    guestTitle: string;
    studentSubtitle: string;
    guestSubtitle: string;
    studentMeta: string;
    guestMeta: string;
    scopeNote: string;
    signOutButton: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    brandName: 'Felege Mihret',
    brandAmharic: 'ፈለገ ምሕረት ሰንበት ትምህርት ቤት',
    heroSubtitle:
      'Sunday School of St. Michael Church, Woldiya. Learn, sing and serve together.',
    parishBadgeTitle: 'St. Michael Church · Woldiya',
    parishBadgeSubtitle: 'Serving the Sunday School since 1979 E.C.',
    mottoItems: [
      {
        id: 'faith',
        label: 'FAITH',
        description: 'Grounded in Ethiopian Orthodox Tewahedo teachings & prayer.',
      },
      {
        id: 'learning',
        label: 'LEARNING',
        description: 'Structured Grade 1–5 courses, Holy Scripture & Zema hymns.',
      },
      {
        id: 'service',
        label: 'SERVICE',
        description: 'Fellowship, choir ministry & community volunteer outreach.',
      },
    ],
    mottoJoined: 'Faith  •  Learning  •  Service',
    welcomeTitle: 'Welcome back',
    welcomeSubtitle: 'Sign in to continue your lessons.',
    identifierLabel: 'Email or student ID',
    identifierPlaceholder: 'FM-0248',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    capsLockOn: 'Caps Lock is on',
    rememberMe: 'Keep me signed in',
    demoFillLabel: 'Demo: Selam (FM-0248)',
    signInButton: 'Sign In',
    signingInButton: 'Signing In...',
    freeAccessButton: 'Free Access',
    forgotPasswordLink: 'Forgot password?',
    studentIdDetected: 'Student ID format',
    emailDetected: 'Email format',
    errors: {
      identifierRequired: 'Please enter your email or student ID (e.g. FM-0248).',
      identifierInvalid: 'Enter a valid email or Student ID like FM-0248.',
      passwordRequired: 'Please enter your password.',
      passwordShort: 'Password must be at least 4 characters.',
    },
    forgotView: {
      title: 'Reset Password',
      subtitle:
        'Enter your registered Student ID or email and we will prepare a reset code.',
      inputLabel: 'Student ID or Email',
      inputPlaceholder: 'FM-0248 or name@example.com',
      sendButton: 'Send Reset Code',
      sendingButton: 'Sending...',
      sentTitle: 'Reset Request Ready',
      sentDescription:
        'A verification code has been queued for your account. Check your email or visit the Secretariat office on Sunday.',
      secretariatNote:
        'Need help right away? Contact the Sunday School Secretariat (Hall A).',
      backToSignIn: 'Back to Sign In',
    },
    freeAccessView: {
      title: 'Free Visitor Access',
      subtitle:
        'Explore public Sunday School resources without signing in. Select an area to preview:',
      enterGuestButton: 'Continue as Guest',
      backToSignIn: 'Back to Sign In',
      topics: [
        {
          id: 'mezmur',
          title: 'Public Mezmur Hymns',
          subtitle: 'Listen to St. Michael & everyday spiritual hymns',
          badge: '12 Hymns',
        },
        {
          id: 'church-history',
          title: 'St. Michael Church History',
          subtitle: 'Founding heritage, elders & parish milestones in Woldiya',
          badge: 'Archive',
        },
        {
          id: 'school-history',
          title: 'Sunday School Heritage',
          subtitle: 'Serving since 1979 E.C. · Vision, mission & formation',
          badge: 'Since 1979 E.C.',
        },
        {
          id: 'events',
          title: 'Public Events & Announcements',
          subtitle: 'Upcoming feasts, seminars & volunteer campaigns',
          badge: 'Open',
        },
      ],
    },
    successView: {
      studentBadge: 'Student Verified · Grade 2',
      guestBadge: 'Free Visitor Mode',
      studentTitle: 'Welcome back, Selam!',
      guestTitle: 'Guest Preview Ready',
      studentSubtitle:
        'ሰላም — Your Felege Mihret student session is authenticated.',
      guestSubtitle:
        'You are entering with open visitor access to public Sunday School sections.',
      studentMeta: 'Student ID: FM-0248 · St. Michael Church, Woldiya',
      guestMeta: 'Selected Preview:',
      scopeNote:
        'Sign-In UI preview complete — ready to connect to your Home & Course portal next.',
      signOutButton: 'Return to Sign In',
    },
  },
  am: {
    brandName: 'Felege Mihret',
    brandAmharic: 'ፈለገ ምሕረት ሰንበት ትምህርት ቤት',
    heroSubtitle:
      'የወልድያ ቅዱስ ሚካኤል ቤተ ክርስቲያን ሰንበት ትምህርት ቤት። በአንድነት እንማር፣ እንዘምር፣ እናገልግል።',
    parishBadgeTitle: 'ቅዱስ ሚካኤል ቤ/ክ · ወልድያ',
    parishBadgeSubtitle: 'ከ1979 ዓ.ም ጀምሮ በአገልግሎት ላይ',
    mottoItems: [
      {
        id: 'faith',
        label: 'እምነት',
        description: 'በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ትምህርትና ጸሎት የጸና።',
      },
      {
        id: 'learning',
        label: 'ትምህርት',
        description: 'ከ1ኛ–5ኛ ክፍል ትምህርቶች፣ መጽሐፍ ቅዱስና ዜማ።',
      },
      {
        id: 'service',
        label: 'አገልግሎት',
        description: 'መንፈሳዊ ኅብረት፣ መዝሙርና የበጎ ፈቃድ አገልግሎት።',
      },
    ],
    mottoJoined: 'እምነት  •  ትምህርት  •  አገልግሎት',
    welcomeTitle: 'እንኳን በደህና መጡ',
    welcomeSubtitle: 'ትምህርትዎን ለመቀጠል ይግቡ።',
    identifierLabel: 'ኢሜይል ወይም የተማሪ መታወቂያ',
    identifierPlaceholder: 'FM-0248',
    passwordLabel: 'የይለፍ ቃል',
    passwordPlaceholder: 'የይለፍ ቃልዎን ያስገቡ',
    showPassword: 'የይለፍ ቃል አሳይ',
    hidePassword: 'የይለፍ ቃል ደብቅ',
    capsLockOn: 'Caps Lock በርቷል',
    rememberMe: 'መግቢያዬን አስታውስ',
    demoFillLabel: 'ሙከራ: ሰላም (FM-0248)',
    signInButton: 'ግባ',
    signingInButton: 'በመግባት ላይ...',
    freeAccessButton: 'ነፃ መግቢያ',
    forgotPasswordLink: 'የይለፍ ቃል ረሱ?',
    studentIdDetected: 'የተማሪ መታወቂያ',
    emailDetected: 'የኢሜይል አድራሻ',
    errors: {
      identifierRequired: 'እባክዎ ኢሜይል ወይም የተማሪ መታወቂያ (ለምሳሌ FM-0248) ያስገቡ።',
      identifierInvalid: 'ትክክለኛ ኢሜይል ወይም የተማሪ መታወቂያ (FM-0248) ያስገቡ።',
      passwordRequired: 'እባክዎ የይለፍ ቃልዎን ያስገቡ።',
      passwordShort: 'የይለፍ ቃል ቢያንስ 4 ፊደላት መሆን አለበት።',
    },
    forgotView: {
      title: 'የይለፍ ቃል ዳግም ማስጀመር',
      subtitle: 'የተመዘገበውን የተማሪ መታወቂያ ወይም ኢሜይል ያስገቡ።',
      inputLabel: 'የተማሪ መታወቂያ ወይም ኢሜይል',
      inputPlaceholder: 'FM-0248 ወይም name@example.com',
      sendButton: 'መልዕክት ላክ',
      sendingButton: 'በመላክ ላይ...',
      sentTitle: 'ጥያቄው ተዘጋጅቷል',
      sentDescription:
        'የማረጋገጫ ኮድ ተዘጋጅቷል። ኢሜይልዎን ይመልከቱ ወይም እሁድ የጽሕፈት ቤት ቢሮን ይጎብኙ።',
      secretariatNote: 'ፈጣን እገዛ ከፈለጉ የሰንበት ትምህርት ቤቱን ጽሕፈት ቤት (አዳራሽ A) ያነጋግሩ።',
      backToSignIn: 'ወደ መግቢያ ተመለስ',
    },
    freeAccessView: {
      title: 'ነፃ የጎብኚ መግቢያ',
      subtitle: 'ያለ መለያ ክፍት የሆኑ የሰንበት ትምህርት ቤት መረጃዎችን ይመልከቱ፦',
      enterGuestButton: 'በጎብኚነት ቀጥል',
      backToSignIn: 'ወደ መግቢያ ተመለስ',
      topics: [
        {
          id: 'mezmur',
          title: 'መዝሙሮች',
          subtitle: 'የቅዱስ ሚካኤል እና የዘወትር መንፈሳዊ መዝሙሮች',
          badge: '12 መዝሙሮች',
        },
        {
          id: 'church-history',
          title: 'የቅዱስ ሚካኤል ቤ/ክ ታሪክ',
          subtitle: 'የቤተ ክርስቲያኑ አመሰራረት እና ታሪካዊ ቅርሶች',
          badge: 'ታሪክ',
        },
        {
          id: 'school-history',
          title: 'የሰንበት ትምህርት ቤቱ ታሪክ',
          subtitle: 'ከ1979 ዓ.ም ጀምሮ · ራዕይ፣ ተልዕኮ እና አመሰራረት',
          badge: '1979 ዓ.ም',
        },
        {
          id: 'events',
          title: 'ማስታወቂያዎች እና መርሐ ግብሮች',
          subtitle: 'የበዓላት፣ የጉባኤያት እና የበጎ ፈቃድ መረጃዎች',
          badge: 'ክፍት',
        },
      ],
    },
    successView: {
      studentBadge: 'ተማሪ ተረጋግጧል · 2ኛ ክፍል',
      guestBadge: 'ነፃ የጎብኚ መግቢያ',
      studentTitle: 'እንኳን በደህና መጡ፣ ሰላም!',
      guestTitle: 'የጎብኚ ቅድመ-ዕይታ ዝግጁ ነው',
      studentSubtitle: 'የፈለገ ምሕረት የተማሪ መግቢያዎ በተሳካ ሁኔታ ተረጋግጧል።',
      guestSubtitle: 'ክፍት የሆኑ የሰንበት ትምህርት ቤት ክፍሎችን ለመጎብኘት ዝግጁ ነዎት።',
      studentMeta: 'የተማሪ መታወቂያ: FM-0248 · ቅዱስ ሚካኤል ቤ/ክ፣ ወልድያ',
      guestMeta: 'የተመረጠው ክፍል፦',
      scopeNote: 'የመግቢያ ገጹ ዲዛይን ተጠናቋል — በቀጣይ ከዋናው ገጽ ጋር ለመገናኘት ዝግጁ ነው።',
      signOutButton: 'ወደ መግቢያ ተመለስ',
    },
  },
};
