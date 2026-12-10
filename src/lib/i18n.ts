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
    guidanceBtn: 'WhatsApp: 0332-9106002',
    guidanceWhatsAppPrefill:
      'Assalam-o-Alaikum Qudrat Ullah Bhai! I need guidance / consultation regarding Abu-Hamad Grfx Area Calculator or a custom business system.',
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
    guidanceBtn: 'واٹس ایپ رابطہ: 0332-9106002',
    guidanceWhatsAppPrefill:
      'السلام علیکم قدرت اللہ بھائی! مجھے Abu-Hamad Grfx Area Calculator کے حوالے سے رہنمائی / مشورہ درکار ہے۔',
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
