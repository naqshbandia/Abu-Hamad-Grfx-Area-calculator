import type { UnitScale } from './units';

export type Language = 'en' | 'ur';

export interface TranslationStrings {
  appName: string;
  engineerTitle: string;
  subtitle: string;
  navCalculator: string;
  navSaved: string;
  navGuide: string;
  resetAll: string;
  installApp: string;
  installIOS: string;
  iosGuideTitle: string;
  iosStep1: string;
  iosStep2: string;
  close: string;
  offlineBanner: string;
  readyOffline: string;
  languageLabel: string;
  scaleLabel: string;
  marlaStandardLabel: string;
  marlaStd272: string;
  marlaStd225: string;
  triangleLabel: string;
  side1: string;
  side2: string;
  side3: string;
  areaCol: string;
  semiPerimeter: string;
  ftPlaceholder: string;
  inPlaceholder: string;
  addTriangle: string;
  removeTriangle: string;
  calculateBtn: string;
  resultsHeading: string;
  combinedBreakdownLabel: string;
  totalSqFt: string;
  totalKanal: string;
  totalMarla: string;
  totalSarsai: string;
  sqMeters: string;
  sqYards: string;
  acres: string;
  hectares: string;
  kanalUnit: string;
  marlaUnit: string;
  sarsaiUnit: string;
  sqftUnit: string;
  sqmUnit: string;
  sqydUnit: string;
  acreUnit: string;
  savePlotBtn: string;
  plotNamePlaceholder: string;
  saveConfirmBtn: string;
  cancel: string;
  copySummaryBtn: string;
  copiedNotice: string;
  exportSectionLabel: string;
  downloadPdfBtn: string;
  downloadJpgBtn: string;
  shareJpgBtn: string;
  exportingLabel: string;
  exportDoneLabel: string;
  exportDownloadedFallback: string;
  previewTitle: string;
  previewEmpty: string;
  previewHint: string;
  errIncomplete: string;
  errPositive: string;
  errInequality: string;
  noResultsTitle: string;
  noResultsBody: string;
  savedEmptyTitle: string;
  savedEmptyBody: string;
  loadIntoCalc: string;
  deletePlot: string;
  trianglesCount: string;
  clientDetailsLabel: string;
  clientNameLabel: string;
  clientNamePlaceholder: string;
  clientPhoneLabel: string;
  clientPhonePlaceholder: string;
  plotLocationLabel: string;
  plotLocationPlaceholder: string;
  searchSavedPlaceholder: string;
  searchNoMatch: string;
  reportClientPrefix: string;
  reportPhonePrefix: string;
  reportPlotPrefix: string;
  regTitle: string;
  regSubtitle: string;
  regNoticeOffline: string;
  regFeeLabel: string;
  regFeeValue: string;
  regAccountLabel: string;
  regAccountName: string;
  regCopyNumber: string;
  regCopiedNumber: string;
  regNamePlaceholder: string;
  regPhonePlaceholder: string;
  regDeviceIdLabel: string;
  regSubmitBtn: string;
  regAlreadyHaveCode: string;
  regNeedInternetErr: string;
  regInvalidFieldsErr: string;
  lockTitle: string;
  lockSubtitle: string;
  lockCodePlaceholder: string;
  lockUnlockBtn: string;
  lockWhatsAppBtn: string;
  lockResetBtn: string;
  lockResetConfirm: string;
  lockInvalidCodeErr: string;
  lockUnlockedMember: string;
  ownerPortalBtn: string;
  guidanceHeading: string;
  guidanceBody: string;
  guidanceBtn: string;
  guidanceWhatsAppPrefill: string;
  otaUpdateReady: string;
  otaApplyNow: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  menuHeading: string;
  menuAboutTitle: string;
  menuFeaturesTitle: string;
  menuPrivacyTitle: string;
  menuShareAppTitle: string;
  menuMoreAppsTitle: string;
  menuShareCopied: string;
  aboutModalHeading: string;
  aboutModalBody: string[];
  featuresModalHeading: string;
  featuresItems: string[];
  privacyModalHeading: string;
  privacySections: { title: string; body: string }[];
  moreAppsModalHeading: string;
  moreAppsOpenBrowser: string;
  guideTitle: string;
  guideFormulaTitle: string;
  guideFormulaDesc: string;
  guideUnitsTitle: string;
  guideScaleTableTitle: string;
  unitNames: Record<UnitScale, string>;
  unitShort: Record<UnitScale, string>;
  areaUnitShort: Record<UnitScale, string>;
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    appName: 'Abu-Hamad Grfx',
    engineerTitle: 'Abu-Hamad Grfx',
    subtitle: 'Area Calculator · Scalene Triangle',
    navCalculator: 'Calculator',
    navSaved: 'Saved Plots',
    navGuide: 'Unit Guide',
    resetAll: 'Reset',
    installApp: 'Install App',
    installIOS: 'Install App',
    iosGuideTitle: 'Install on iPhone / iPad',
    iosStep1: '1. Tap the Share button in Safari toolbar.',
    iosStep2: '2. Scroll down and tap Add to Home Screen.',
    close: 'Close',
    offlineBanner: 'Offline Mode — Working locally without internet',
    readyOffline: 'Offline Ready',
    languageLabel: 'Language',
    scaleLabel: 'Measurement Scale',
    marlaStandardLabel: 'Marla Standard',
    marlaStd272: '272.25 Sq.Ft (Standard)',
    marlaStd225: '225 Sq.Ft (Housing)',
    triangleLabel: 'Triangle',
    side1: '1st Side',
    side2: '2nd Side',
    side3: '3rd Side',
    areaCol: 'Area',
    semiPerimeter: 'S',
    ftPlaceholder: 'ft',
    inPlaceholder: 'in',
    addTriangle: 'Add Triangle',
    removeTriangle: 'Remove triangle',
    calculateBtn: 'ENTER · Calculate Area',
    resultsHeading: 'Total Survey Results',
    combinedBreakdownLabel: 'Combined Kanal · Marla · Sarsai',
    totalSqFt: 'Total Area (Sq.Ft)',
    totalKanal: 'Total Kanal',
    totalMarla: 'Total Marla',
    totalSarsai: 'Total Sarsai (Safai)',
    sqMeters: 'Square Meters',
    sqYards: 'Square Yards (Gaz)',
    acres: 'Acres',
    hectares: 'Hectares',
    kanalUnit: 'Kanal',
    marlaUnit: 'Marla',
    sarsaiUnit: 'Sarsai',
    sqftUnit: 'Sq.Ft',
    sqmUnit: 'Sq.m',
    sqydUnit: 'Sq.yd',
    acreUnit: 'Acre',
    savePlotBtn: 'Save Plot',
    plotNamePlaceholder: 'Plot name or location (e.g. Chak 42 North)',
    saveConfirmBtn: 'Save Offline',
    cancel: 'Cancel',
    copySummaryBtn: 'Copy Text',
    copiedNotice: 'Copied!',
    exportSectionLabel: 'Save & Share Report (HD)',
    downloadPdfBtn: 'Save PDF',
    downloadJpgBtn: 'Save JPG',
    shareJpgBtn: 'WhatsApp Share (HD JPG)',
    exportingLabel: 'Preparing...',
    exportDoneLabel: 'Saved to device!',
    exportDownloadedFallback: 'JPG saved — attach it in WhatsApp!',
    previewTitle: 'Geometry Preview',
    previewEmpty: 'Enter 3 valid sides to preview the scaled triangle geometry.',
    previewHint: 'Click any valid triangle row to inspect its proportions.',
    errIncomplete: 'Enter all 3 sides to calculate this triangle.',
    errPositive: 'All 3 sides must be greater than zero.',
    errInequality: 'Invalid triangle: sum of any two sides must exceed the third side.',
    noResultsTitle: 'Ready for Measurement',
    noResultsBody: 'Enter side lengths for one or more triangles, select your measurement unit above, and press ENTER.',
    savedEmptyTitle: 'No Saved Plots Yet',
    savedEmptyBody: 'Calculate any plot area and tap Save Plot to keep a permanent offline record on this device.',
    loadIntoCalc: 'Load',
    deletePlot: 'Delete',
    trianglesCount: 'triangles',
    clientDetailsLabel: 'Client & Plot Details (Included on PDF / JPG & Saved)',
    clientNameLabel: 'Client Name',
    clientNamePlaceholder: 'e.g. Haji Tariq Mehmood',
    clientPhoneLabel: 'Mobile Number',
    clientPhonePlaceholder: 'e.g. 0300-1234567',
    plotLocationLabel: 'Plot / Location',
    plotLocationPlaceholder: 'e.g. Chak 42 North',
    searchSavedPlaceholder: 'Search by name, mobile number, or plot...',
    searchNoMatch: 'No saved plots match your search.',
    reportClientPrefix: 'Client',
    reportPhonePrefix: 'Mobile',
    reportPlotPrefix: 'Plot',
    regTitle: 'App Registration & Activation',
    regSubtitle: 'One-time lifetime registration is required to use Abu-Hamad Grfx Area Calculator.',
    regNoticeOffline: 'Internet is required once for registration. After unlocking, the app works 100% offline or online for life.',
    regFeeLabel: 'One-Time Lifetime Fee',
    regFeeValue: '550 PKR',
    regAccountLabel: 'EasyPaisa Account',
    regAccountName: 'Qudrat Ullah Khan',
    regCopyNumber: 'Copy Number',
    regCopiedNumber: 'Copied!',
    regNamePlaceholder: 'Enter your full name',
    regPhonePlaceholder: 'Enter your mobile number (e.g. 03001234567)',
    regDeviceIdLabel: 'Device ID',
    regSubmitBtn: 'Submit Registration',
    regAlreadyHaveCode: 'Already paid? Enter Unlock Code',
    regNeedInternetErr: 'Please connect to the internet for first-time registration.',
    regInvalidFieldsErr: 'Please enter your name and a valid mobile number (at least 10 digits).',
    lockTitle: 'Security Activation Lock',
    lockSubtitle: 'Send your fee screenshot on WhatsApp to receive your lifetime unlock code.',
    lockCodePlaceholder: 'Enter Unlock Code',
    lockUnlockBtn: 'Unlock App for Life',
    lockWhatsAppBtn: 'Get Unlock Code on WhatsApp',
    lockResetBtn: 'Change Details / Re-register',
    lockResetConfirm: 'Clear registration info and return to the form?',
    lockInvalidCodeErr: 'Invalid unlock code. Please verify your mobile number, Device ID, and code.',
    lockUnlockedMember: 'Lifetime License',
    ownerPortalBtn: 'Owner Portal',
    guidanceHeading: 'Need guidance, consultation, or a custom business app?',
    guidanceBody: 'Contact Abu-Hamad Grfx on WhatsApp for help or fast digital systems for your business.',
    guidanceBtn: 'Message on WhatsApp · Contact Us',
    guidanceWhatsAppPrefill:
      'Assalam-o-Alaikum Qudrat Ullah Bhai! I need guidance / consultation regarding Abu-Hamad Grfx Area Calculator or a custom business system.',
    otaUpdateReady: 'New app update downloaded and ready',
    otaApplyNow: 'Apply Now',
    menuOpenLabel: 'Open menu',
    menuCloseLabel: 'Close menu',
    menuHeading: 'App Menu',
    menuAboutTitle: 'About App (Introduction)',
    menuFeaturesTitle: 'App Features',
    menuPrivacyTitle: 'Privacy Policy & Terms',
    menuShareAppTitle: 'Share App Link',
    menuMoreAppsTitle: 'More Apps',
    menuShareCopied: 'App download link copied!',
    aboutModalHeading: 'About Abu-Hamad Grfx Area Calculator',
    aboutModalBody: [
      'Abu-Hamad Grfx Area Calculator is a fast, accurate, and 100% offline land-surveying mobile application designed for Patwaris, Revenue staff, Property Dealers, Civil Engineers, Surveyors, Contractors, and Landowners.',
      'It enables effortless calculation of straight, angled, and irregular land plots by dividing them into triangles and measuring all three sides in any local or international scale.',
      'Developed by Qudrat Ullah Khan (Abu-Hamad Grfx) with bilingual Urdu & English support, HD PDF/JPG reporting, and permanent local plot archiving.',
    ],
    featuresModalHeading: 'App Key Features',
    featuresItems: [
      '100% Offline Survey Tool: Works everywhere in the field without internet once activated.',
      'Irregular Land Precision: Divide any plot into triangles and calculate exact area from all three sides.',
      '7 Measurement Scales: Supports Feet, Feet & Inches, Meters, Yards (Gaz), Inches, Centimeters, and Karam (5.5 ft).',
      'Standard & Housing Marla: Automatic Kanal, Marla, Sarsai, Sq.Ft, Sq.m, Sq.yd, and Acre conversions for both 272.25 and 225 Sq.Ft standards.',
      'HD PDF & JPG Survey Reports: Includes client name, mobile number, plot name, full triangle table, and scaled triangle geometry diagrams.',
      'Offline Record Keeper: Save unlimited plots locally with instant search by name, mobile, or plot.',
    ],
    privacyModalHeading: 'Privacy Policy & Data Safety',
    privacySections: [
      {
        title: '1. Local & Offline Data Storage',
        body: 'All calculations, plot records, and client details are stored strictly locally on your device. We do not collect, upload, or sell your personal land survey data.',
      },
      {
        title: '2. Device Activation ID',
        body: 'A 4-digit Device ID is generated from your device solely to verify your one-time lifetime license and protect against unauthorized copying.',
      },
      {
        title: '3. Device Permissions',
        body: 'Storage/File and Share permissions are used only when you export or share PDF/JPG reports or share the app link.',
      },
      {
        title: '4. Support & Contact',
        body: 'For any questions, guidance, or custom business apps, tap the Contact on WhatsApp button in the app menu or footer.',
      },
    ],
    moreAppsModalHeading: 'More Apps · Abu-Hamad Grfx',
    moreAppsOpenBrowser: 'Open in Browser',
    guideTitle: 'Survey Reference & Conversion Guide',
    guideFormulaTitle: 'Three-Side Triangle Area Formula',
    guideFormulaDesc: 'Divide irregular land plots into triangles, measure all three sides (a, b, c) of each triangle, then sum the individual areas.',
    guideUnitsTitle: 'Land Area Unit Equivalents',
    guideScaleTableTitle: 'Supported Linear Scales',
    unitNames: {
      feet: 'Feet (Decimal ft)',
      feet_inches: 'Feet & Inches (ft, in)',
      meters: 'Meters (m)',
      inches: 'Inches (in)',
      yards: 'Yards / Gaz (yd)',
      centimeters: 'Centimeters (cm)',
      karam: 'Karam (5.5 ft)',
    },
    unitShort: {
      feet: 'ft',
      feet_inches: 'ft',
      meters: 'm',
      inches: 'in',
      yards: 'yd',
      centimeters: 'cm',
      karam: 'Karam',
    },
    areaUnitShort: {
      feet: 'Sq.Ft',
      feet_inches: 'Sq.Ft',
      meters: 'Sq.m',
      inches: 'Sq.in',
      yards: 'Sq.yd',
      centimeters: 'Sq.cm',
      karam: 'Sq.Karam',
    },
  },
  ur: {
    appName: 'Abu-Hamad Grfx',
    engineerTitle: 'Abu-Hamad Grfx',
    subtitle: 'ایریا کیلکولیٹر · مختلف الاضلاع مثلث',
    navCalculator: 'کیلکولیٹر',
    navSaved: 'محفوظ رقبے',
    navGuide: 'پیمانہ گائیڈ',
    resetAll: 'ری سیٹ',
    installApp: 'ایپ انسٹال کریں',
    installIOS: 'ایپ انسٹال کریں',
    iosGuideTitle: 'آئی فون / آئی پیڈ پر انسٹال کریں',
    iosStep1: '1. سفاری کے نیچے Share بٹن کو دبائیں۔',
    iosStep2: '2. نیچے اسکرول کریں اور Add to Home Screen منتخب کریں۔',
    close: 'بند کریں',
    offlineBanner: 'آف لائن موڈ — انٹرنیٹ کے بغیر محفوظ طریقے سے کام کر رہا ہے',
    readyOffline: 'آف لائن تیار',
    languageLabel: 'زبان',
    scaleLabel: 'پیمائش کا پیمانہ',
    marlaStandardLabel: 'مرلہ کا معیار',
    marlaStd272: '272.25 مربع فٹ (معیاری)',
    marlaStd225: '225 مربع فٹ (شہری)',
    triangleLabel: 'مثلث',
    side1: 'پہلا ضلع',
    side2: 'دوسرا ضلع',
    side3: 'تیسرا ضلع',
    areaCol: 'رقبہ',
    semiPerimeter: 'S',
    ftPlaceholder: 'فٹ',
    inPlaceholder: 'انچ',
    addTriangle: 'نیا مثلث شامل کریں',
    removeTriangle: 'مثلث حذف کریں',
    calculateBtn: 'حساب لگائیں (ENTER)',
    resultsHeading: 'مجموعی پیمائش کے نتائج',
    combinedBreakdownLabel: 'کل کنال · مرلہ · سرسائی',
    totalSqFt: 'کل رقبہ (مربع فٹ)',
    totalKanal: 'کل کنال',
    totalMarla: 'کل مرلہ',
    totalSarsai: 'کل سرسائی (صفائی)',
    sqMeters: 'مربع میٹر',
    sqYards: 'مربع گز (یارڈ)',
    acres: 'ایکڑ',
    hectares: 'ہیکٹر',
    kanalUnit: 'کنال',
    marlaUnit: 'مرلہ',
    sarsaiUnit: 'سرسائی',
    sqftUnit: 'مربع فٹ',
    sqmUnit: 'مربع میٹر',
    sqydUnit: 'مربع گز',
    acreUnit: 'ایکڑ',
    savePlotBtn: 'رقبہ محفوظ کریں',
    plotNamePlaceholder: 'پلاٹ کا نام یا جگہ لکھیں (مثلاً چک 42)',
    saveConfirmBtn: 'آف لائن محفوظ کریں',
    cancel: 'منسوخ',
    copySummaryBtn: 'متن کاپی کریں',
    copiedNotice: 'کاپی ہو گیا!',
    exportSectionLabel: 'ایچ ڈی رپورٹ محفوظ اور شیئر کریں',
    downloadPdfBtn: 'PDF محفوظ کریں',
    downloadJpgBtn: 'JPG محفوظ کریں',
    shareJpgBtn: 'واٹس ایپ پر شیئر کریں (HD JPG)',
    exportingLabel: 'تیار ہو رہا ہے...',
    exportDoneLabel: 'فائل محفوظ ہو گئی!',
    exportDownloadedFallback: 'JPG محفوظ ہو گئی — اب واٹس ایپ میں بھیج دیں!',
    previewTitle: 'مثلث کا نقشہ',
    previewEmpty: 'نقشہ دیکھنے کے لیے کسی مثلث کے تینوں درست اضلاع درج کریں۔',
    previewHint: 'کسی بھی درست مثلث پر کلک کر کے اس کا تناسب دیکھیں۔',
    errIncomplete: 'اس مثلث کا حساب لگانے کے لیے تینوں اضلاع درج کریں۔',
    errPositive: 'تینوں اضلاع کی لمبائی صفر سے زیادہ ہونی چاہیے۔',
    errInequality: 'غلط مثلث: کسی بھی دو اضلاع کا مجموعہ تیسرے ضلع سے بڑا ہونا ضروری ہے۔',
    noResultsTitle: 'پیمائش کے لیے تیار',
    noResultsBody: 'اوپر سے پیمانہ منتخب کریں، ایک یا زیادہ مثلث کے تینوں اضلاع درج کریں اور حساب لگائیں کا بٹن دبائیں۔',
    savedEmptyTitle: 'کوئی محفوظ رقبہ موجود نہیں',
    savedEmptyBody: 'رقبہ نکالنے کے بعد "رقبہ محفوظ کریں" دبائیں تاکہ یہ آپ کے موبائل میں آف لائن محفوظ رہے۔',
    loadIntoCalc: 'لوڈ کریں',
    deletePlot: 'حذف کریں',
    trianglesCount: 'مثلث',
    clientDetailsLabel: 'گاہک اور پلاٹ کی تفصیل (PDF / JPG اور محفوظ ریکارڈ کے لیے)',
    clientNameLabel: 'گاہک / مالک کا نام',
    clientNamePlaceholder: 'مثلاً حاجی طارق محمود',
    clientPhoneLabel: 'موبائل نمبر',
    clientPhonePlaceholder: 'مثلاً 0300-1234567',
    plotLocationLabel: 'پلاٹ / جگہ',
    plotLocationPlaceholder: 'مثلاً چک 42 شمالی',
    searchSavedPlaceholder: 'نام، موبائل نمبر یا جگہ سے تلاش کریں...',
    searchNoMatch: 'تلاش کے مطابق کوئی محفوظ رقبہ نہیں ملا۔',
    reportClientPrefix: 'نام',
    reportPhonePrefix: 'موبائل',
    reportPlotPrefix: 'پلاٹ',
    regTitle: 'ایپ رجسٹریشن اور لائف ٹائم ایکٹیویشن',
    regSubtitle: 'اس کیلکولیٹر کو مستقل استعمال کرنے کے لیے ایک بار رجسٹریشن اور فیس کی ادائیگی لازمی ہے۔',
    regNoticeOffline: 'پہلی بار رجسٹریشن کے لیے انٹرنیٹ ضروری ہے؛ ان لاک ہونے کے بعد آپ اسے زندگی بھر آف لائن یا آن لائن استعمال کر سکتے ہیں۔',
    regFeeLabel: 'لائف ٹائم رجسٹریشن فیس',
    regFeeValue: '550 روپے',
    regAccountLabel: 'ایزی پیسہ اکاؤنٹ (EasyPaisa)',
    regAccountName: 'Qudrat Ullah Khan',
    regCopyNumber: 'نمبر کاپی کریں',
    regCopiedNumber: 'کاپی ہو گیا!',
    regNamePlaceholder: 'اپنا پورا نام لکھیں',
    regPhonePlaceholder: 'اپنا موبائل نمبر درج کریں (مثلاً 03001234567)',
    regDeviceIdLabel: 'ڈیوائس آئی ڈی (Device ID)',
    regSubmitBtn: 'رجسٹریشن جمع کرائیں',
    regAlreadyHaveCode: 'پہلے سے کوڈ موجود ہے؟ ان لاک اسکرین کھولیں',
    regNeedInternetErr: 'پہلی بار رجسٹریشن کے لیے براہ کرم انٹرنیٹ آن کریں۔',
    regInvalidFieldsErr: 'براہ کرم اپنا صحیح نام اور کم از کم 10 ہندسوں کا موبائل نمبر درج کریں۔',
    lockTitle: 'سیکیورٹی لاک (ان لاک کوڈ)',
    lockSubtitle: 'ایزی پیسہ فیس کا اسکرین شاٹ واٹس ایپ پر بھیج کر اپنا لائف ٹائم ان لاک کوڈ حاصل کریں۔',
    lockCodePlaceholder: 'ان لاک کوڈ درج کریں',
    lockUnlockBtn: 'ایپ لائف ٹائم ان لاک کریں',
    lockWhatsAppBtn: 'واٹس ایپ سے کوڈ حاصل کریں',
    lockResetBtn: 'معلومات تبدیل کریں / دوبارہ رجسٹریشن',
    lockResetConfirm: 'کیا آپ واقعی موجودہ تفصیل صاف کر کے دوبارہ رجسٹریشن کرنا چاہتے ہیں؟',
    lockInvalidCodeErr: 'غلط کوڈ! براہ کرم اپنا درست موبائل نمبر، ڈیوائس آئی ڈی اور ان لاک کوڈ چیک کریں۔',
    lockUnlockedMember: 'لائف ٹائم ممبر',
    ownerPortalBtn: 'ایڈمن کوڈ پینل',
    guidanceHeading: 'رہنمائی، مشورہ یا اپنے کاروبار کے لیے تیز سسٹم بنوانا چاہتے ہیں؟',
    guidanceBody: 'ایپ کے استعمال میں رہنمائی یا اپنے کاروبار کے لیے ڈیجیٹل سسٹم بنوانے کے لیے رابطہ کریں۔',
    guidanceBtn: 'واٹس ایپ پر رابطہ کریں · پیغام بھیجیں',
    guidanceWhatsAppPrefill:
      'السلام علیکم قدرت اللہ بھائی! مجھے Abu-Hamad Grfx Area Calculator کے حوالے سے رہنمائی / مشورہ درکار ہے۔',
    otaUpdateReady: 'ایپ کی نئی اپڈیٹ ڈاؤن لوڈ ہو چکی ہے',
    otaApplyNow: 'ابھی لاگو کریں',
    menuOpenLabel: 'مینو کھولیں',
    menuCloseLabel: 'مینو بند کریں',
    menuHeading: 'ایپ مینو',
    menuAboutTitle: 'ایپ کا تعارف',
    menuFeaturesTitle: 'ایپ کی خصوصیات',
    menuPrivacyTitle: 'پرائیویسی پالیسی اور شرائط',
    menuShareAppTitle: 'ایپ کا لنک شیئر کریں',
    menuMoreAppsTitle: 'ہماری دیگر ایپس (More Apps)',
    menuShareCopied: 'ایپ کا ڈاؤن لوڈ لنک کاپی ہو گیا!',
    aboutModalHeading: 'ابو حماد گرافکس ایریا کیلکولیٹر کا تعارف',
    aboutModalBody: [
      'ابو حماد گرافکس ایریا کیلکولیٹر ایک تیز، مستند اور 100% آف لائن زمینی پیمائش کی ایپ ہے جو خاص طور پر محکمہ مال، پٹواری صاحبان، پراپرٹی ڈیلرز، سول انجینئرز، سروےئرز، کنٹریکٹرز اور زمیندار حضرات کے لیے تیار کی گئی ہے۔',
      'اس کی مدد سے آپ کسی بھی سیدھے، ٹیڑھے یا غیر ہموار پلاٹ اور کھیت کو مثلثوں میں تقسیم کر کے تینوں اضلاع سے سیکنڈوں میں درست رقبہ نکال سکتے ہیں۔',
      'اسے قدرت اللہ خان (Abu-Hamad Grfx) نے آسان اردو اور انگلش زبان، ایچ ڈی PDF/JPG رپورٹس اور آف لائن ریکارڈ محفوظ کرنے کی سہولت کے ساتھ تیار کیا ہے۔',
    ],
    featuresModalHeading: 'ایپ کی اہم خصوصیات',
    featuresItems: [
      '100% آف لائن سہولت: ایک بار ایکٹیویشن کے بعد زندگی بھر انٹرنیٹ کے بغیر ہر جگہ کام کرتی ہے۔',
      'ہر قسم کی زمین کی درست پیمائش: سیدھے اور ٹیڑھے پلاٹ یا کھیت کو مثلثوں میں تقسیم کر کے تینوں اضلاع سے درست رقبہ نکالیں۔',
      '7 پیمائشی پیمانے: فٹ، فٹ اور انچ، میٹر، گز (یارڈ)، انچ، سینٹی میٹر اور کرم (5.5 فٹ) کی مکمل سپورٹ۔',
      'کنال، مرلہ اور سرسائی: 272.25 اور 225 مربع فٹ دونوں معیارات کے مطابق خودکار کنورژن، نیز مربع میٹر، مربع گز اور ایکڑ کی تفصیل۔',
      'ایچ ڈی PDF اور JPG رپورٹس: گاہک کا نام، موبائل نمبر، پلاٹ کی تفصیل، مکمل ٹیبل اور نقشہ جات کے ساتھ رپورٹ محفوظ اور شیئر کریں۔',
      'آف لائن ریکارڈ اور سرچ: پلاٹوں کا ریکارڈ موبائل میں محفوظ رکھیں اور نام یا نمبر سے فوراً تلاش کریں۔',
    ],
    privacyModalHeading: 'پرائیویسی پالیسی اور ڈیٹا کی حفاظت',
    privacySections: [
      {
        title: '1. آف لائن اور مقامی ڈیٹا اسٹوریج',
        body: 'آپ کی تمام پیمائشیں، محفوظ پلاٹ اور گاہکوں کا ریکارڈ صرف آپ کے اپنے موبائل میں محفوظ رہتا ہے۔ ہم آپ کا ذاتی سروے ڈیٹا کسی سرور پر اپ لوڈ یا فروخت نہیں کرتے۔',
      },
      {
        title: '2. ڈیوائس آئی ڈی اور لائسنس کی تصدیق',
        body: 'چار ہندسوں کی ڈیوائس آئی ڈی صرف آپ کے لائف ٹائم لائسنس کی تصدیق اور حفاظت کے لیے استعمال ہوتی ہے۔',
      },
      {
        title: '3. موبائل کی اجازتیں (Permissions)',
        body: 'اسٹوریج اور شیئرنگ کی اجازت صرف اس وقت استعمال ہوتی ہے جب آپ PDF یا JPG رپورٹ محفوظ یا واٹس ایپ پر شیئر کرتے ہیں۔',
      },
      {
        title: '4. رابطہ اور رہنمائی',
        body: 'کسی بھی رہنمائی، مشورے یا اپنے کاروبار کے لیے ایپ بنوانے کے لیے مینو یا نیچے موجود واٹس ایپ رابطہ بٹن پر کلک کریں۔',
      },
    ],
    moreAppsModalHeading: 'ہماری دیگر ایپس · Abu-Hamad Grfx',
    moreAppsOpenBrowser: 'براؤزر میں کھولیں',
    guideTitle: 'زمینی پیمائش اور پیمانہ گائیڈ',
    guideFormulaTitle: 'تین اضلاع سے مثلث کا رقبہ نکالنے کا طریقہ',
    guideFormulaDesc: 'غیر ہموار زمین کو مثلثوں میں تقسیم کریں، ہر مثلث کے تینوں اضلاع (a, b, c) ناپیں اور تمام مثلثوں کا رقبہ جمع کریں۔',
    guideUnitsTitle: 'زمینی رقبے کے پیمانے',
    guideScaleTableTitle: 'لمبائی کے پیمانے',
    unitNames: {
      feet: 'فٹ (Feet)',
      feet_inches: 'فٹ اور انچ (ft, in)',
      meters: 'میٹر (Meters)',
      inches: 'انچ (Inches)',
      yards: 'گز / یارڈ (Yards)',
      centimeters: 'سینٹی میٹر (cm)',
      karam: 'کرم (5.5 فٹ)',
    },
    unitShort: {
      feet: 'فٹ',
      feet_inches: 'فٹ',
      meters: 'میٹر',
      inches: 'انچ',
      yards: 'گز',
      centimeters: 'سم',
      karam: 'کرم',
    },
    areaUnitShort: {
      feet: 'مربع فٹ',
      feet_inches: 'مربع فٹ',
      meters: 'مربع میٹر',
      inches: 'مربع انچ',
      yards: 'مربع گز',
      centimeters: 'مربع سم',
      karam: 'مربع کرم',
    },
  },
};
