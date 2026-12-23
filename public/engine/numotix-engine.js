(() => {
  'use strict';

  /* ============================================================================
     1. I18N DICTIONARY (EN / AR)
  ============================================================================ */
  const I18N = {
    en: {
      badge: 'V1.0 Flagship · 100% Private — In-Browser · Free by NUMOTIX',
      aiBgRemoveTitle: 'AI Background Remover (People & Products)',
      aiBgRemoveBtn: 'Remove Background (AI · In-Browser)',
      aiBgRestoreBtn: 'Restore Original Photo',
      replaceBgTitle: 'Replace Background (1-Tap Studio)',
      openColorStudio: 'Pro Color Studio (HEX/RGB/HSL)',
      editNodesOn: 'Done Editing Nodes',
      editNodesOff: 'Edit Bezier Nodes',
      groupLayers: 'Group (Ctrl+G)',
      ungroupLayers: 'Ungroup',
      aiImgGenTitle: 'AI Image Generator (BYOK · $0 Host Cost)',
      aiImgGenBtn: 'Generate Image',
      eyedropperBtn: 'Eyedropper (I)',
      studioLayout: 'Layout',
      studioPixel: 'Pixel',
      studioVector: 'Vector',
      export: 'Export',
      tabCanvas: 'Canvas',
      tabPhoto: 'Pixel',
      tabText: 'Text',
      tabShapes: 'Vector',
      tabDraw: 'Pen',
      tabBrand: 'Brand',
      tabLayers: 'Layers',
      tabTemplates: 'Presets',
      snap: 'Snap',
      grid: 'Grid',
      bleed: 'Bleed',
      rulers: 'Rulers',
      preview: 'Preview',
      fit: 'Fit',
      holdCompare: 'Hold: Original',
      finishPen: 'Finish Path',
      ctxCenter: 'Center',
      ctxDup: 'Power Dup',
      ctxFront: 'Forward',
      ctxShadow: 'Shadow',
      ctxLock: 'Lock',
      ctxDel: 'Delete',
      dropPhoto: 'Drop image here to add as a layer',
      run: 'Run',
      done: 'Done',
      exportTitle: 'Export & Project',
      format: 'File Format',
      resolution: 'Resolution Scale',
      quality: 'Quality',
      fileName: 'File Name',
      downloadNow: 'Download High-Res File (No Watermark)',
      projectBackup: 'Project File (Editable Layers)',
      saveProject: 'Save .JSON',
      loadProject: 'Open .JSON',
      aiSettingsTitle: 'AI Engine & Shortcuts ($0)',
      aiSettingsDesc: 'Smart Local AI runs 100% offline for $0 (50+ Arabic & English commands, multi-step layouts, Brand Kit, and photo edits). Optionally paste your free Google Gemini API key (BYOK) for advanced creative direction.',
      geminiKeyLabel: 'Gemini API Key (Optional)',
      geminiModelLabel: 'Model',
      testKey: 'Test API Key Connection',
      shortcutsTitle: 'NUMOTIX Studio Shortcuts',
      clearKey: 'Use Local Only',
      save: 'Save',
      aiPlaceholder: "Press / or type AI command... e.g. 'black & gold bg and write 50% Off'",
      panelCanvas: 'Canvas & Print Layout',
      panelPhoto: 'Pixel Studio (LuminaLab + PS)',
      panelText: 'Typography Studio (RTL + LTR)',
      panelShapes: 'Vector Studio & Icons',
      panelDraw: 'Bezier Pen & Brush Studio',
      panelBrand: 'Free Brand Kit & Pro Swatches',
      panelLayers: 'Layers & Stack',
      panelTemplates: 'Pro Starter Presets',
      sizePresets: 'Magic Switch Sizes',
      customSize: 'Custom Size (px)',
      applySize: 'Apply Size',
      bgStyle: 'Background Style',
      solid: 'Solid',
      gradient: 'Gradient',
      transparent: 'Transparent',
      color: 'Color',
      color1: 'Color 1',
      color2: 'Color 2',
      angle: 'Angle',
      curatedGradients: 'Curated Palettes',
      uploadPhoto: 'Upload Photo from Device',
      noPhotoSelected: 'Upload a photo or tap an image on canvas to unlock LuminaLab tone/color grading, 10 pro filters, Spot Heal retouching, offline background remover, and shape masks.',
      photoSubFilters: 'Filters',
      photoSubLight: 'Develop',
      photoSubTools: 'Heal & Cutout',
      exposure: 'Exposure',
      brightness: 'Brightness',
      contrast: 'Contrast',
      saturation: 'Saturation',
      warmth: 'Temperature',
      hue: 'Hue Shift',
      blur: 'Blur',
      vignette: 'Vignette',
      fade: 'Matte Fade',
      opacity: 'Opacity',
      rotation: 'Rotation',
      cornerRadius: 'Corner Radius',
      photoZoom: 'Crop Zoom',
      shapeMask: 'Shape Mask',
      cropRatio: 'Crop Ratio',
      spotHealTitle: 'Spot Heal / Retouch Brush (J)',
      spotHealOn: 'Healing Active — Paint Over Spots',
      spotHealOff: 'Enable Spot Heal Brush',
      clearHeals: 'Clear Heal Spots',
      chromaCutout: 'Magic Background Remover (Offline)',
      cutoutColor: 'Color to Remove',
      cutoutTol: 'Tolerance',
      enableCutout: 'Remove Background Color',
      disableCutout: 'Restore Background',
      transform: 'Transform & Fit',
      fitCanvas: 'Fit Canvas',
      flipH: 'Flip H',
      flipV: 'Flip V',
      rot90: 'Rotate 90°',
      resetAdj: 'Reset All Photo Edits',
      addHeading: 'Add Heading (T)',
      addSubheading: 'Add Subtitle',
      addBadgeText: 'Add Pill Tag',
      textContent: 'Text Content',
      fontFamily: 'Font Family',
      fontSize: 'Size',
      fontWeight: 'Weight',
      align: 'Alignment',
      letterSpacing: 'Spacing',
      lineHeight: 'Line Height',
      strokeWidth: 'Outline Width',
      strokeColor: 'Outline Color',
      shadow: 'Drop Shadow',
      textBg: 'Pill Background',
      gradText: 'Gradient Fill',
      selectTextHint: 'Tap a button above or double-tap any text on the canvas to edit.',
      addShapeTitle: 'Vector Shapes',
      addIconTitle: 'Geometric Icons',
      rect: 'Rect',
      circle: 'Circle',
      triangle: 'Triangle',
      diamond: 'Diamond',
      hex: 'Hexagon',
      star: 'Star',
      badgeShape: 'Pill',
      glass: 'Glass Card',
      line: 'Line',
      arrow: 'Arrow',
      fillMode: 'Fill Style',
      blendMode: 'Blend Mode',
      alignLayer: 'Quick Align & Actions',
      centerH: 'Center H',
      centerV: 'Center V',
      penModeTitle: 'Bezier Vector Pen (P)',
      penModeOn: 'Pen Active — Tap Points on Canvas',
      penModeOff: 'Start Bezier Pen Path',
      penHint: 'Tap points on the canvas to build any custom vector shape, then click Finish Path.',
      drawModeTitle: 'Freehand Brush (B)',
      drawModeOn: 'Brush Active — Draw on Canvas',
      drawModeOff: 'Enable Freehand Brush',
      brushSize: 'Stroke Size',
      brushColor: 'Stroke / Fill Color',
      brandKitTitle: 'Your Free Brand Kit (Saved Locally)',
      brandName: 'Brand Name',
      applyBrandBg: 'Apply Brand to Background',
      applyBrandSel: 'Apply Accent to Selected',
      pantoneTitle: 'Pro Designer Swatches (Free Pantone-Style)',
      pantoneHint: 'Tap any swatch to color the selected layer (or background if nothing is selected).',
      noLayers: 'No layers yet. Add text, a photo, or a shape.',
      bringFront: 'Forward',
      sendBack: 'Backward',
      duplicate: 'Power Dup',
      delete: 'Delete',
      templatesHint: 'One tap loads a full multi-layer editable composition.',
      aiChips: [
        'Black and gold background and write 50% Off',
        'Apply brand colors',
        'Show print bleed',
        'Create restaurant promo poster',
        'Cinematic filter and vignette',
        'Make it A4 Print'
      ]
    },
    ar: {
      badge: 'V1.0 Flagship · خصوصية 100% داخل متصفحك · مجاناً من NUMOTIX',
      aiBgRemoveTitle: 'إزالة الخلفية بالذكاء الاصطناعي (أشخاص ومنتجات)',
      aiBgRemoveBtn: 'إزالة الخلفية بالـ AI (داخل المتصفح)',
      aiBgRestoreBtn: 'استعادة الصورة الأصلية',
      replaceBgTitle: 'تبديل الخلفية بضغطة واحدة',
      openColorStudio: 'استوديو الألوان الاحترافي (HEX/RGB/HSL)',
      editNodesOn: 'إنهاء تعديل النقاط',
      editNodesOff: 'تعديل نقاط المنحنى (Bezier)',
      groupLayers: 'تجميع (Ctrl+G)',
      ungroupLayers: 'فك التجميع',
      aiImgGenTitle: 'إنشاء صور بالـ AI (بمفتاحك مجاناً)',
      aiImgGenBtn: 'توليد صورة',
      eyedropperBtn: 'قطّارة الألوان (I)',
      studioLayout: 'تخطيط',
      studioPixel: 'صور',
      studioVector: 'فيكتور',
      export: 'تصدير',
      tabCanvas: 'المقاس',
      tabPhoto: 'الصور',
      tabText: 'النصوص',
      tabShapes: 'فيكتور',
      tabDraw: 'القلم',
      tabBrand: 'البراند',
      tabLayers: 'الطبقات',
      tabTemplates: 'قوالب',
      snap: 'محاذاة',
      grid: 'شبكة',
      bleed: 'طباعة',
      preview: 'معاينة',
      fit: 'ملاءمة',
      holdCompare: 'اضغط مطولاً: الأصل',
      finishPen: 'إنهاء المسار',
      ctxCenter: 'توسيط',
      ctxDup: 'تكرار ذكي',
      ctxFront: 'للأمام',
      ctxShadow: 'ظل',
      ctxLock: 'قفل',
      ctxDel: 'حذف',
      dropPhoto: 'اسحب الصورة هنا لإضافتها كطبقة',
      run: 'تنفيذ',
      done: 'تم',
      exportTitle: 'التصدير وحفظ المشروع',
      format: 'صيغة الملف',
      resolution: 'دقة التصدير',
      quality: 'الجودة',
      fileName: 'اسم الملف',
      downloadNow: 'تحميل الملف بجودة عالية (بدون علامة مائية)',
      projectBackup: 'ملف المشروع (طبقات قابلة للتعديل)',
      saveProject: 'حفظ JSON',
      loadProject: 'فتح JSON',
      aiSettingsTitle: 'إعدادات الذكاء الاصطناعي والاختصارات',
      aiSettingsDesc: 'الذكاء المحلي يعمل 100% بدون إنترنت ومجاناً (أكثر من 50 أمر عربي وإنجليزي وتعديل الصور وتطبيق البراند). يمكنك اختيارياً إضافة مفتاح Gemini API المجاني للأوامر المعقدة.',
      geminiKeyLabel: 'مفتاح Gemini API (اختياري)',
      geminiModelLabel: 'النموذج',
      testKey: 'اختبار الاتصال بالمفتاح',
      shortcutsTitle: 'اختصارات NUMOTIX Studio',
      clearKey: 'الوضع المحلي فقط',
      save: 'حفظ',
      aiPlaceholder: 'اضغط / أو اكتب أمر... مثال: "خلي الخلفية سوداء وذهبية واكتب خصم 50%"',
      panelCanvas: 'المقاس والطباعة',
      panelPhoto: 'استوديو الصور (LuminaLab + PS)',
      panelText: 'استوديو النصوص العربية والإنجليزية',
      panelShapes: 'أشكال فيكتور وأيقونات',
      panelDraw: 'أداة القلم (Bezier) والفرشاة',
      panelBrand: 'حقيبة البراند وألوان Pantone المجانية',
      panelLayers: 'الطبقات والترتيب',
      panelTemplates: 'قوالب احترافية جاهزة',
      sizePresets: 'تبديل المقاسات الذكي (Magic Switch)',
      customSize: 'مقاس مخصص (بكسل)',
      applySize: 'تطبيق المقاس',
      bgStyle: 'نوع الخلفية',
      solid: 'لون ثابت',
      gradient: 'تدرج لوني',
      transparent: 'شفاف',
      color: 'اللون',
      color1: 'اللون الأول',
      color2: 'اللون الثاني',
      angle: 'الزاوية',
      curatedGradients: 'تدرجات فاخرة جاهزة',
      uploadPhoto: 'رفع صورة من الجهاز',
      noPhotoSelected: 'ارفع صورة من موبايلك أو اضغط على صورة في التصميم لفتح أدوات LuminaLab وأداة إزالة الشوائب (Spot Heal) وعزل الخلفية والأقنعة.',
      photoSubFilters: 'الفلاتر',
      photoSubLight: 'التطوير',
      photoSubTools: 'الترميم والعزل',
      exposure: 'التعريض (Exposure)',
      brightness: 'السطوع',
      contrast: 'التباين',
      saturation: 'التشبع اللوني',
      warmth: 'حرارة اللون',
      hue: 'درجة اللون (Hue)',
      blur: 'الضبابية',
      vignette: 'تظليل الحواف',
      fade: 'تأثير مات',
      opacity: 'الشفافية',
      rotation: 'الدوران',
      cornerRadius: 'استدارة الحواف',
      photoZoom: 'تكبير داخل الإطار',
      shapeMask: 'قص على شكل',
      cropRatio: 'نسبة القص',
      spotHealTitle: 'فرشاة إزالة الشوائب (Spot Heal - J)',
      spotHealOn: 'الترميم مفعل — امسح فوق الشوائب',
      spotHealOff: 'تفعيل فرشاة إزالة الشوائب',
      clearHeals: 'مسح نقاط الترميم',
      chromaCutout: 'إزالة لون الخلفية (عزل أوفلاين)',
      cutoutColor: 'اللون المراد حذفه',
      cutoutTol: 'درجة الحساسية',
      enableCutout: 'تفعيل عزل الخلفية',
      disableCutout: 'إلغاء العزل',
      transform: 'تحويل وملاءمة',
      fitCanvas: 'ملء الكانفاس',
      flipH: 'قلب أفقي',
      flipV: 'قلب رأسي',
      rot90: 'تدوير 90°',
      resetAdj: 'إعادة ضبط كل التعديلات',
      addHeading: 'إضافة عنوان رئيسي (T)',
      addSubheading: 'إضافة نص فرعي',
      addBadgeText: 'إضافة شارة نصية',
      textContent: 'محتوى النص',
      fontFamily: 'نوع الخط',
      fontSize: 'الحجم',
      fontWeight: 'السمك',
      align: 'المحاذاة',
      letterSpacing: 'تباعد الحروف',
      lineHeight: 'تباعد السطور',
      strokeWidth: 'سمك الإطار الخارجي',
      strokeColor: 'لون الإطار',
      shadow: 'ظل النص',
      textBg: 'خلفية الشارة',
      gradText: 'نص متدرج اللون',
      selectTextHint: 'أضف نصاً من الأزرار بالأعلى أو اضغط مرتين على أي نص في التصميم لتعديله.',
      addShapeTitle: 'أشكال Vector',
      addIconTitle: 'أيقونات هندسية',
      rect: 'مربع',
      circle: 'دائرة',
      triangle: 'مثلث',
      diamond: 'معين',
      hex: 'سداسي',
      star: 'نجمة',
      badgeShape: 'شارة',
      glass: 'بطاقة زجاجية',
      line: 'خط',
      arrow: 'سهم',
      fillMode: 'نوع التعبئة',
      blendMode: 'وضع الدمج',
      alignLayer: 'محاذاة وإجراءات سريعة',
      centerH: 'توسيط أفقي',
      centerV: 'توسيط رأسي',
      penModeTitle: 'أداة القلم الهندسي (Bezier Pen - P)',
      penModeOn: 'القلم مفعل — اضغط نقاطاً على الكانفاس',
      penModeOff: 'بدء رسم مسار فيكتور (Pen)',
      penHint: 'اضغط عدة نقاط على الكانفاس لرسم أي شكل فيكتور مخصص ثم اضغط إنهاء المسار.',
      drawModeTitle: 'الفرشاة الحرة (Brush - B)',
      drawModeOn: 'الفرشاة مفعلة — ارسم على الكانفاس',
      drawModeOff: 'تفعيل الفرشاة الحرة',
      brushSize: 'سمك الخط',
      brushColor: 'اللون',
      brandKitTitle: 'حقيبة البراند المجانية (محفوظة على جهازك)',
      brandName: 'اسم العلامة التجارية',
      applyBrandBg: 'تطبيق ألوان البراند على الخلفية',
      applyBrandSel: 'تطبيق لون البراند على العنصر المحدد',
      pantoneTitle: 'ألوان المصممين المجانية (ستايل Pantone)',
      pantoneHint: 'اضغط أي لون لتطبيقه فوراً على العنصر المحدد (أو الخلفية لو لم تحدد عنصراً).',
      noLayers: 'لا توجد طبقات بعد. أضف نصاً أو صورة أو شكلاً.',
      bringFront: 'للأمام',
      sendBack: 'للخلف',
      duplicate: 'تكرار ذكي',
      delete: 'حذف',
      templatesHint: 'ضغطة واحدة تفتح تصميم كامل بطبقات حقيقية قابلة للتعديل.',
      aiChips: [
        'خلي الخلفية سوداء وذهبية واكتب خصم 50%',
        'طبق ألوان البراند',
        'إظهار هوامش الطباعة',
        'اعمل إعلان مطعم احترافي',
        'فلتر سينمائي وفينيت',
        'اعمل التصميم مقاس A4'
      ]
    }
  };

  /* ============================================================================
     2. PRESETS, PANTONE-STYLE SWATCHES & FILTERS
  ============================================================================ */
  const SIZE_PRESETS = [
    { id: 'ig-post', name: 'Instagram Post', ar: 'بوست إنستجرام', ratio: '1:1', w: 1080, h: 1080 },
    { id: 'ig-story', name: 'Story / Reels', ar: 'ستوري / ريلز', ratio: '9:16', w: 1080, h: 1920 },
    { id: 'yt-cover', name: 'YouTube / Cover', ar: 'يوتيوب / غلاف', ratio: '16:9', w: 1920, h: 1080 },
    { id: 'ig-portrait', name: 'Portrait Feed', ar: 'بورتريه 4:5', ratio: '4:5', w: 1080, h: 1350 },
    { id: 'a4-print', name: 'A4 Print (300dpi)', ar: 'طباعة A4', ratio: 'A4', w: 1240, h: 1754 },
    { id: 'banner', name: 'Social Banner', ar: 'بانر إعلاني', ratio: '1.9:1', w: 1200, h: 628 }
  ];

  const SOLID_SWATCHES = [
    '#0A0A0C', '#16161C', '#FFFFFF', '#F5F5F7',
    '#0A84FF', '#D4AF37', '#FF453A', '#30D158',
    '#5E5CE6', '#FF9F0A', '#0F172A', '#1B4332'
  ];

  const PANTONE_SWATCHES = [
    { code: 'P-Black 6 C', hex: '#101820' },
    { code: 'P-871 C Gold', hex: '#D4AF37' },
    { code: 'P-2728 C Cobalt', hex: '#0047BB' },
    { code: 'P-3282 C Teal', hex: '#00857C' },
    { code: 'P-1788 C Red', hex: '#EE2737' },
    { code: 'P-1375 C Amber', hex: '#FF9E1B' },
    { code: 'P-2665 C Violet', hex: '#7D55C7' },
    { code: 'P-Cool Gray 1', hex: '#D9D9D6' },
    { code: 'P-3435 C Forest', hex: '#154734' },
    { code: 'P-4685 C Sand', hex: '#D9C89E' },
    { code: 'P-1905 C Rose', hex: '#FA91A5' },
    { code: 'P-2995 C Cyan', hex: '#00A9E0' }
  ];

  const GRADIENT_PRESETS = [
    { name: 'Obsidian Gold', c1: '#0A0A0C', c2: '#3D2E10', angle: 135 },
    { name: 'Midnight Blue', c1: '#060A17', c2: '#143668', angle: 135 },
    { name: 'Titanium Slate', c1: '#1A1A1E', c2: '#484852', angle: 145 },
    { name: 'Pure Silver', c1: '#FFFFFF', c2: '#DCE0EA', angle: 160 },
    { name: 'Emerald Noir', c1: '#051510', c2: '#0F523D', angle: 135 },
    { name: 'Sunset Studio', c1: '#2A0E1C', c2: '#C8562F', angle: 135 }
  ];

  const PHOTO_FILTERS = [
    { id: 'none', name: 'Original', ar: 'أصلي', exposure: 0, brightness: 100, contrast: 100, saturation: 100, warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0 },
    { id: 'apple', name: 'Apple Clean', ar: 'Apple Clean', exposure: 6, brightness: 104, contrast: 108, saturation: 108, warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0 },
    { id: 'cinematic', name: 'Cinematic', ar: 'سينمائي', exposure: -4, brightness: 96, contrast: 126, saturation: 88, warmth: 16, hue: -6, blur: 0, vignette: 35, fade: 10 },
    { id: 'noir', name: 'B&W Noir', ar: 'أبيض وأسود', exposure: 0, brightness: 102, contrast: 136, saturation: 0, warmth: 0, hue: 0, blur: 0, vignette: 32, fade: 6 },
    { id: 'warm', name: 'Golden Warm', ar: 'ذهبي دافئ', exposure: 5, brightness: 104, contrast: 106, saturation: 114, warmth: 34, hue: 0, blur: 0, vignette: 12, fade: 0 },
    { id: 'vivid', name: 'Vivid Pop', ar: 'ألوان حيوية', exposure: 4, brightness: 106, contrast: 118, saturation: 142, warmth: 4, hue: 0, blur: 0, vignette: 0, fade: 0 },
    { id: 'matte', name: 'Matte Film', ar: 'فيلم مات', exposure: 2, brightness: 102, contrast: 92, saturation: 86, warmth: 14, hue: 0, blur: 0, vignette: 20, fade: 28 },
    { id: 'moody', name: 'Moody Dark', ar: 'داكن درامي', exposure: -14, brightness: 92, contrast: 130, saturation: 78, warmth: 6, hue: -8, blur: 0, vignette: 48, fade: 8 },
    { id: 'hdr', name: 'Studio HDR', ar: 'استوديو HDR', exposure: 8, brightness: 105, contrast: 128, saturation: 124, warmth: 0, hue: 0, blur: 0, vignette: 15, fade: 0 },
    { id: 'pastel', name: 'Soft Pastel', ar: 'باستيل ناعم', exposure: 10, brightness: 108, contrast: 90, saturation: 85, warmth: 12, hue: 8, blur: 0, vignette: 0, fade: 20 }
  ];

  const FONT_FAMILIES = [
    { label: 'Inter / SF Modern', value: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' },
    { label: 'Cairo (عربي عصري)', value: '"Cairo", "Tajawal", Tahoma, Arial, sans-serif' },
    { label: 'Tajawal (عربي نضيف)', value: '"Tajawal", "Cairo", Tahoma, Arial, sans-serif' },
    { label: 'Playfair Editorial', value: '"Playfair Display", Georgia, serif' },
    { label: 'Technical Mono', value: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' },
    { label: 'Bold Display', value: 'Impact, "Arial Black", "Cairo", sans-serif' }
  ];

  const VECTOR_ICONS = [
    { id: 'check', label: 'Check', path: 'M5 13l4 4L19 7' },
    { id: 'crown', label: 'Crown', path: 'M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z' },
    { id: 'spark', label: 'Spark', path: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z' },
    { id: 'bolt', label: 'Bolt', path: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z' },
    { id: 'heart', label: 'Heart', path: 'M12 21s-7.5-4.6-9.5-9.2C1.1 8.5 3.4 5 6.8 5c2 0 3.6 1 5.2 2.8C13.6 6 15.2 5 17.2 5c3.4 0 5.7 3.5 4.3 6.8C19.5 16.4 12 21 12 21z' },
    { id: 'pin', label: 'Pin', path: 'M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z' },
    { id: 'play', label: 'Play', path: 'M6 4l14 8-14 8V4z' },
    { id: 'shield', label: 'Shield', path: 'M12 2l8 3.5V11c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V5.5L12 2z' }
  ];

  /* ============================================================================
     3. STATE & CACHE
  ============================================================================ */
  const imageCache = new Map();
  const imageAssetStore = new Map(); // assetId -> dataURL (deduplicated out of history)
  const processedPhotoCache = new Map();
  let nextLayerUid = 1;

  function registerImageAsset(dataUrl, existingId = null) {
    if (!dataUrl) return null;
    if (existingId && imageAssetStore.get(existingId) === dataUrl) return existingId;
    for (const [k, v] of imageAssetStore.entries()) { if (v === dataUrl) return k; }
    const id = existingId || uid('asset');
    imageAssetStore.set(id, dataUrl);
    return id;
  }

  function resolveLayerSrc(layer) {
    if (!layer) return '';
    if (layer.assetId && imageAssetStore.has(layer.assetId)) return imageAssetStore.get(layer.assetId);
    if (layer.src) {
      layer.assetId = registerImageAsset(layer.src, layer.assetId);
      return layer.src;
    }
    return '';
  }

  /* IndexedDB Autosave (handles large photos safely without 5MB localStorage overflow) */
  const IDB_NAME = 'numotix_studio_v3_db';
  const IDB_STORE = 'autosave';
  function openAutosaveDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('No IDB'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function saveAutosaveToDb(snapStr) {
    const usedIds = new Set();
    state.layers.forEach(l => {
      if (l.assetId) usedIds.add(l.assetId);
      if (l.origAssetId) usedIds.add(l.origAssetId);
    });
    const assets = {};
    usedIds.forEach(id => { if (imageAssetStore.has(id)) assets[id] = imageAssetStore.get(id); });
    try {
      const db = await openAutosaveDb();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({ snap: snapStr, assets, savedAt: Date.now() }, 'latest');
    } catch {
      if (snapStr.length < 1800000 && Object.keys(assets).length === 0) safeSet('numotix_studio_autosave', snapStr);
    }
  }
  async function loadAutosaveFromDb() {
    try {
      const db = await openAutosaveDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get('latest');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch { return null; }
  }

  const supportsCanvasFilter = (() => {
    try {
      const c = document.createElement('canvas'); c.width = 2; c.height = 2;
      return typeof c.getContext('2d').filter === 'string';
    } catch { return false; }
  })();

  const state = {
    lang: 'en',
    theme: 'dark',
    studio: 'layout', // layout | pixel | vector
    activeTab: 'canvas',
    photoSubTab: 'filters',
    comparingOriginal: false,
    cleanPreview: false,
    canvas: {
      width: 1080, height: 1080,
      bgType: 'gradient', bgColor: '#0A0A0C', bgColor2: '#2B220F', bgAngle: 135
    },
    brand: {
      name: 'NUMOTIX', primary: '#0A0A0C', secondary: '#D4AF37', accent: '#0A84FF'
    },
    layers: [],
    selectedId: null,
    selectedIds: [],
    editingNodes: false,
    eyedropperCallback: null,
    lastDupDelta: { dx: 30, dy: 30, drot: 0 },
    zoom: 1,
    fitScale: 0.5,
    snapEnabled: true,
    gridEnabled: false,
    bleedEnabled: false,
    rulersEnabled: false,
    guides: [], // { axis: 'h'|'v', pos: number }
    splitCompare: false,
    splitPos: 0.5,
    motionPlaying: false,
    motionProgress: 1,
    activeHslBand: 'red',
    activeCurveChannel: 'rgb',
    pages: [],
    activePageIdx: 0,
    activeMockup: 'phone',
    toolMode: 'select', // select | brush | pen | heal
    penPoints: [],
    brushSize: 10,
    brushColor: '#0A84FF',
    history: [],
    historyIndex: -1,
    exportOpts: { format: 'png', scale: 2, quality: 92 },
    ai: { key: '', model: 'gemini-2.5-flash' },
    snapGuides: { x: null, y: null }
  };

  function safeGet(key, fallback = '') { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); } catch { /* ignore */ } }
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key; }
  function uid(prefix = 'layer') { nextLayerUid += 1; return `${prefix}_${Date.now().toString(36)}_${nextLayerUid}`; }
  function getSelectedLayer() { return state.layers.find(l => l.id === state.selectedId) || null; }

  /* ============================================================================
     4. HISTORY & AUTO-SAVE
  ============================================================================ */
  function serializeState(includeInlineAssets = false) {
    const cleanLayers = state.layers.map(l => {
      if (l.type === 'image') {
        const assetId = l.assetId || registerImageAsset(l.src);
        if (assetId) l.assetId = assetId;
        const copy = { ...l };
        delete copy.src; // never duplicate multi-MB base64 inside 45 history entries
        return copy;
      }
      return l;
    });
    const payload = { canvas: state.canvas, brand: state.brand, layers: cleanLayers, selectedId: state.selectedId };
    if (includeInlineAssets) {
      const assets = {};
      cleanLayers.forEach(l => {
        if (l.assetId && imageAssetStore.has(l.assetId)) assets[l.assetId] = imageAssetStore.get(l.assetId);
        if (l.origAssetId && imageAssetStore.has(l.origAssetId)) assets[l.origAssetId] = imageAssetStore.get(l.origAssetId);
      });
      payload.assets = assets;
    }
    return JSON.stringify(payload);
  }

  function pushHistory() {
    const snap = serializeState(false);
    if (state.historyIndex >= 0 && state.history[state.historyIndex] === snap) return;
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > 45) state.history.shift();
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
    saveAutosaveToDb(snap);
  }

  function restoreSnapshot(snapStr, extraAssets = null) {
    try {
      const parsed = typeof snapStr === 'string' ? JSON.parse(snapStr) : snapStr;
      if (extraAssets) { Object.entries(extraAssets).forEach(([k, v]) => imageAssetStore.set(k, v)); }
      if (parsed.assets) { Object.entries(parsed.assets).forEach(([k, v]) => imageAssetStore.set(k, v)); }
      if (parsed.canvas) state.canvas = parsed.canvas;
      if (parsed.brand && parsed.brand.primary) {
        state.brand = parsed.brand;
        safeSet('numotix_studio_brand', JSON.stringify(state.brand));
      }
      state.layers = (parsed.layers || []).map(l => {
        if (l.type === 'image') {
          if (l.src && !l.assetId) l.assetId = registerImageAsset(l.src);
          delete l.src;
        }
        return l;
      });
      state.selectedId = parsed.selectedId || null;
      state.selectedIds = state.selectedId ? [state.selectedId] : [];
      preloadAllImages(() => { fitCanvasToViewport(); renderAll(); });
    } catch { /* ignore */ }
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    restoreSnapshot(state.history[state.historyIndex]);
    updateHistoryButtons();
    showToast(state.lang === 'ar' ? 'تم التراجع' : 'Undone');
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    restoreSnapshot(state.history[state.historyIndex]);
    updateHistoryButtons();
    showToast(state.lang === 'ar' ? 'تمت الإعادة' : 'Redone');
  }

  function updateHistoryButtons() {
    const canUndo = state.historyIndex > 0;
    const canRedo = state.historyIndex < state.history.length - 1;
    const bU = document.getElementById('btnUndo');
    const bR = document.getElementById('btnRedo');
    if (bU) bU.disabled = !canUndo;
    if (bR) bR.disabled = !canRedo;
    const fU = document.getElementById('v45BtnUndo');
    const fR = document.getElementById('v45BtnRedo');
    const fC = document.getElementById('v45HistCount');
    if (fU) fU.disabled = !canUndo;
    if (fR) fR.disabled = !canRedo;
    if (fC) fC.textContent = `${Math.max(1, state.historyIndex + 1)}/${Math.max(1, state.history.length)}`;
  }

  function preloadAllImages(cb) {
    const imgs = state.layers.filter(l => {
      if (l.type !== 'image') return false;
      const src = resolveLayerSrc(l);
      return src && !imageCache.has(src);
    });
    if (!imgs.length) { if (cb) cb(); return; }
    let remaining = imgs.length;
    imgs.forEach(l => {
      const src = resolveLayerSrc(l);
      const img = new Image();
      img.onload = () => { imageCache.set(src, img); remaining -= 1; if (remaining === 0 && cb) cb(); };
      img.onerror = () => { remaining -= 1; if (remaining === 0 && cb) cb(); };
      img.src = src;
    });
  }

  /* ============================================================================
     5. TEMPLATES & LAYER FACTORIES
  ============================================================================ */
  function makeBaseText(overrides) {
    return Object.assign({
      id: uid('text'), type: 'text', name: 'Text',
      text: 'Headline', x: 540, y: 540, w: 800, h: 140,
      rotation: 0, opacity: 1, fontSize: 80, fontWeight: '800',
      fontFamily: FONT_FAMILIES[0].value, color: '#FFFFFF',
      gradText: false, color2: '#D4AF37',
      align: 'center', letterSpacing: 0, lineHeight: 1.2,
      strokeWidth: 0, strokeColor: '#000000',
      shadow: false, bgPill: false, bgColor: '#0A84FF',
      blendMode: 'source-over', visible: true, locked: false
    }, overrides);
  }

  function makeBaseShape(overrides) {
    return Object.assign({
      id: uid('shape'), type: 'shape', shape: 'rect', name: 'Shape',
      x: 540, y: 540, w: 300, h: 300, rotation: 0, opacity: 1,
      fillType: 'solid', fill: '#0A84FF', fill2: '#5E5CE6', fillAngle: 135,
      stroke: 'transparent', strokeWidth: 0, radius: 24,
      shadow: false, blendMode: 'source-over', visible: true, locked: false
    }, overrides);
  }

  function loadTemplate(templateId, silent = false) {
    const isAr = state.lang === 'ar';
    if (templateId === 'numotix-launch') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#0A0A0C', bgColor2: '#2B220F', bgAngle: 135 };
      state.layers = [
        makeBaseShape({ shape: 'circle', name: 'Ambient Ring', x: 540, y: 540, w: 680, h: 680, opacity: 0.16, fill: '#D4AF37', stroke: '#D4AF37', strokeWidth: 2, radius: 0 }),
        makeBaseShape({ shape: 'badge', name: 'Top Tag', x: 540, y: 305, w: 340, h: 52, fill: 'rgba(212,175,55,0.16)', stroke: '#D4AF37', strokeWidth: 2, radius: 26 }),
        makeBaseText({ name: 'Badge Label', text: 'NUMOTIX STUDIO', x: 540, y: 305, w: 320, h: 38, fontSize: 21, fontWeight: '700', color: '#E8C96D', letterSpacing: 4 }),
        makeBaseText({ name: 'Main Headline', text: 'ENGINEER\nTHE FUTURE.', x: 540, y: 530, w: 880, h: 240, fontSize: 102, fontWeight: '800', color: '#FFFFFF', letterSpacing: -2, shadow: true }),
        makeBaseText({ name: 'Subtitle', text: 'Pixel + Vector + Layout · 100% Free & Private', x: 540, y: 745, w: 820, h: 60, fontSize: 27, fontWeight: '500', color: '#D4D4D8', opacity: 0.82 })
      ];
      state.selectedId = state.layers[3].id;
    } else if (templateId === 'sale-30') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#0C0C10', bgColor2: '#1A1C2A', bgAngle: 145 };
      state.layers = [
        makeBaseShape({ shape: 'glass', name: 'Glass Card', x: 540, y: 540, w: 920, h: 920, radius: 42 }),
        makeBaseText({ name: 'Offer Tag', text: isAr ? 'عرض لفترة محدودة' : 'LIMITED TIME OFFER', x: 540, y: 265, w: 540, h: 56, fontSize: 26, fontWeight: '700', color: '#0A84FF', letterSpacing: 3 }),
        makeBaseText({ name: 'Big Discount', text: isAr ? 'خصم 30%' : '30% OFF', x: 540, y: 505, w: 860, h: 210, fontSize: 152, fontWeight: '900', color: '#FFFFFF', gradText: true, color2: '#D4AF37', letterSpacing: -3, shadow: true }),
        makeBaseShape({ shape: 'badge', name: 'CTA Button', x: 540, y: 750, w: 390, h: 86, fillType: 'gradient', fill: '#0A84FF', fill2: '#5E5CE6', fillAngle: 90, radius: 43, shadow: true }),
        makeBaseText({ name: 'CTA Text', text: isAr ? 'اطلب الآن' : 'SHOP NOW', x: 540, y: 750, w: 340, h: 48, fontSize: 32, fontWeight: '700', color: '#FFFFFF', letterSpacing: 2 })
      ];
      state.selectedId = state.layers[2].id;
    } else if (templateId === 'restaurant') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#170E0A', bgColor2: '#4A2511', bgAngle: 150 };
      state.layers = [
        makeBaseShape({ shape: 'circle', name: 'Warm Halo', x: 540, y: 540, w: 760, h: 760, opacity: 0.22, fillType: 'gradient', fill: '#FF9F0A', fill2: '#FF453A', radius: 0 }),
        makeBaseText({ name: 'Brand Top', text: isAr ? 'قائمة الشيف الخاصة' : 'CHEF SPECIAL MENU', x: 540, y: 240, w: 620, h: 50, fontSize: 24, fontWeight: '700', color: '#FF9F0A', letterSpacing: 4 }),
        makeBaseText({ name: 'Main Dish', text: isAr ? 'برجر مشوي\nعلى الفحم' : 'SIGNATURE\nFLAME GRILL', x: 540, y: 500, w: 880, h: 260, fontSize: 104, fontWeight: '900', color: '#FFFFFF', shadow: true }),
        makeBaseShape({ shape: 'badge', name: 'Price Pill', x: 540, y: 770, w: 410, h: 84, fill: '#FF9F0A', radius: 42, shadow: true }),
        makeBaseText({ name: 'Price Text', text: isAr ? 'توصيل مجاني اليوم' : 'FREE DELIVERY TODAY', x: 540, y: 770, w: 380, h: 44, fontSize: 28, fontWeight: '800', color: '#170E0A' })
      ];
      state.selectedId = state.layers[2].id;
    } else if (templateId === 'yt-thumb') {
      state.canvas = { width: 1920, height: 1080, bgType: 'gradient', bgColor: '#0A0D18', bgColor2: '#1C2E5A', bgAngle: 120 };
      state.layers = [
        makeBaseShape({ shape: 'badge', name: 'Episode Tag', x: 360, y: 260, w: 420, h: 78, fill: '#FF453A', radius: 39, shadow: true }),
        makeBaseText({ name: 'Tag Text', text: isAr ? 'دليل شامل 2026' : 'FULL GUIDE 2026', x: 360, y: 260, w: 380, h: 48, fontSize: 34, fontWeight: '800', color: '#FFFFFF' }),
        makeBaseText({ name: 'YT Headline', text: isAr ? 'صمّم مثل المحترفين\nمن موبايلك فقط' : 'DESIGN LIKE A PRO\nON YOUR PHONE', x: 960, y: 560, w: 1580, h: 320, fontSize: 132, fontWeight: '900', color: '#FFFFFF', shadow: true, strokeWidth: 4, strokeColor: '#000000' }),
        makeBaseText({ name: 'YT Sub', text: 'NUMOTIX STUDIO · 100% FREE', x: 960, y: 860, w: 1100, h: 64, fontSize: 40, fontWeight: '700', color: '#D4AF37', letterSpacing: 4 })
      ];
      state.selectedId = state.layers[2].id;
    } else if (templateId === 'apple-quote') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#FFFFFF', bgColor2: '#ECEEF3', bgAngle: 160 };
      state.layers = [
        makeBaseShape({ shape: 'line', name: 'Accent Line', x: 540, y: 300, w: 120, h: 8, fill: '#1D1D1F', radius: 4 }),
        makeBaseText({ name: 'Quote', text: isAr ? 'البساطة هي قمة\nالإتقان.' : 'Simplicity is the\nultimate sophistication.', x: 540, y: 520, w: 860, h: 250, fontSize: 72, fontWeight: '700', color: '#1D1D1F', letterSpacing: -1 }),
        makeBaseText({ name: 'Author', text: 'NUMOTIX EDITORIAL', x: 540, y: 745, w: 500, h: 44, fontSize: 22, fontWeight: '600', color: '#1D1D1F', opacity: 0.6, letterSpacing: 4 })
      ];
      state.selectedId = state.layers[1].id;
    } else if (templateId === 'story-promo') {
      state.canvas = { width: 1080, height: 1920, bgType: 'gradient', bgColor: '#070B18', bgColor2: '#143360', bgAngle: 165 };
      state.layers = [
        makeBaseShape({ shape: 'circle', name: 'Backdrop Orb', x: 540, y: 660, w: 720, h: 720, opacity: 0.2, fillType: 'gradient', fill: '#0A84FF', fill2: '#5E5CE6', blendMode: 'screen', radius: 0 }),
        makeBaseText({ name: 'Story Headline', text: isAr ? 'تصميم احترافي\nمن موبايلك' : 'PRO DESIGN\nON MOBILE', x: 540, y: 820, w: 880, h: 260, fontSize: 108, fontWeight: '800', color: '#FFFFFF', shadow: true }),
        makeBaseShape({ shape: 'badge', name: 'Swipe Pill', x: 540, y: 1520, w: 460, h: 92, fill: '#FFFFFF', radius: 46, shadow: true }),
        makeBaseText({ name: 'Swipe Label', text: isAr ? 'جرب الآن مجاناً' : 'TRY FREE NOW', x: 540, y: 1520, w: 420, h: 48, fontSize: 32, fontWeight: '800', color: '#0A0A0C', letterSpacing: 2 })
      ];
      state.selectedId = state.layers[1].id;
    } else if (templateId === 'real-estate') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#051510', bgColor2: '#133C2C', bgAngle: 145 };
      state.layers = [
        makeBaseShape({ shape: 'rect', name: 'Gold Frame', x: 540, y: 540, w: 940, h: 940, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 4, radius: 24 }),
        makeBaseText({ name: 'Top Tag', text: isAr ? 'استثمار عقاري فاخر' : 'EXCLUSIVE RESIDENCE', x: 540, y: 240, w: 680, h: 50, fontSize: 28, fontWeight: '700', color: '#D4AF37', fontFamily: FONT_FAMILIES[1].value }),
        makeBaseText({ name: 'Main Title', text: isAr ? 'فيلا بتصميم عصري\nمقدم 10% فقط' : 'MODERN VILLA\n10% DOWN PAYMENT', x: 540, y: 500, w: 860, h: 240, fontSize: 88, fontWeight: '900', color: '#FFFFFF', fontFamily: FONT_FAMILIES[1].value, shadow: true, anim: 'slide-up' }),
        makeBaseShape({ shape: 'badge', name: 'CTA Pill', x: 540, y: 780, w: 420, h: 86, fill: '#D4AF37', radius: 43 }),
        makeBaseText({ name: 'CTA', text: isAr ? 'احجز معاينة الآن' : 'BOOK PRIVATE TOUR', x: 540, y: 780, w: 380, h: 46, fontSize: 30, fontWeight: '800', color: '#051510', fontFamily: FONT_FAMILIES[1].value })
      ];
      state.selectedId = state.layers[2].id;
    } else if (templateId === 'medical-clinic') {
      state.canvas = { width: 1080, height: 1080, bgType: 'gradient', bgColor: '#F5F7FA', bgColor2: '#E4ECF7', bgAngle: 160 };
      state.layers = [
        makeBaseShape({ shape: 'badge', name: 'Clinic Badge', x: 540, y: 250, w: 380, h: 64, fill: '#0A84FF', radius: 32 }),
        makeBaseText({ name: 'Badge Text', text: isAr ? 'رعاية طبية متكاملة' : 'PREMIUM MEDICAL CARE', x: 540, y: 250, w: 340, h: 40, fontSize: 24, fontWeight: '700', color: '#FFFFFF', fontFamily: FONT_FAMILIES[1].value }),
        makeBaseText({ name: 'Headline', text: isAr ? 'احجز استشارتك\nأونلاين بسهولة' : 'BOOK YOUR VISIT\nIN SECONDS', x: 540, y: 520, w: 860, h: 230, fontSize: 92, fontWeight: '900', color: '#0F172A', fontFamily: FONT_FAMILIES[1].value, anim: 'fade' }),
        makeBaseText({ name: 'Sub', text: isAr ? 'أحدث الأجهزة · مواعيد يومية · متابعة فورية' : 'Modern Diagnostics · Daily Slots · Instant Care', x: 540, y: 740, w: 820, h: 52, fontSize: 30, fontWeight: '600', color: '#475569', fontFamily: FONT_FAMILIES[1].value })
      ];
      state.selectedId = state.layers[2].id;
    } else if (templateId === 'biz-card') {
      state.canvas = { width: 1200, height: 628, bgType: 'gradient', bgColor: '#0A0A0C', bgColor2: '#1B1C22', bgAngle: 135 };
      state.layers = [
        makeBaseShape({ shape: 'line', name: 'Gold Accent', x: 260, y: 185, w: 120, h: 6, fill: '#D4AF37' }),
        makeBaseText({ name: 'Brand', text: state.brand.name || 'NUMOTIX', x: 420, y: 270, w: 620, h: 95, fontSize: 74, fontWeight: '900', color: '#FFFFFF', align: 'left' }),
        makeBaseText({ name: 'Role', text: isAr ? 'هندسة وتطوير البرمجيات والذكاء الاصطناعي' : 'ENGINEER THE FUTURE · AI & SOFTWARE', x: 420, y: 365, w: 680, h: 48, fontSize: 24, fontWeight: '600', color: '#D4AF37', align: 'left', fontFamily: FONT_FAMILIES[1].value }),
        { id: uid('qr'), type: 'qr', name: 'QR Code', text: 'https://numotix.com', x: 980, y: 314, w: 220, h: 220, fill: '#FFFFFF', bg: '#141417', rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false }
      ];
      state.selectedId = state.layers[1].id;
    } else if (templateId === 'blank') {
      state.canvas = { width: 1080, height: 1080, bgType: 'solid', bgColor: '#0A0A0C', bgColor2: '#1C1C22', bgAngle: 135 };
      state.layers = [];
      state.selectedId = null;
    }
    fitCanvasToViewport();
    pushHistory();
    renderAll();
    if (!silent) showToast(isAr ? 'تم تحميل القالب' : 'Preset loaded');
  }

  /* ============================================================================
     6. CANVAS RENDERING ENGINE
  ============================================================================ */
  const canvasEl = document.getElementById('studioCanvas');
  const ctx = canvasEl.getContext('2d');
  const viewportEl = document.getElementById('canvasViewport');

  function fitCanvasToViewport() {
    const rect = viewportEl.getBoundingClientRect();
    const pad = window.innerWidth <= 900 ? 18 : 40;
    const availW = Math.max(160, rect.width - pad);
    const availH = Math.max(160, rect.height - pad);
    state.fitScale = Math.min(availW / state.canvas.width, availH / state.canvas.height, 1);
    state.zoom = 1;
    applyCanvasDisplaySize();
  }

  function applyCanvasDisplaySize() {
    const effScale = state.fitScale * state.zoom;
    canvasEl.width = state.canvas.width;
    canvasEl.height = state.canvas.height;
    canvasEl.style.width = `${Math.round(state.canvas.width * effScale)}px`;
    canvasEl.style.height = `${Math.round(state.canvas.height * effScale)}px`;
    document.getElementById('canvasDimLabel').textContent = `${state.canvas.width} × ${state.canvas.height}`;
    document.getElementById('zoomLabel').textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function drawRoundedRectPath(c, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    c.beginPath();
    c.moveTo(x + rad, y); c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad); c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h); c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad); c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y); c.closePath();
  }

  function makeLinearGradient(c, x, y, w, h, angleDeg, c1, c2) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const cx = x + w / 2, cy = y + h / 2;
    const len = Math.abs(w * Math.cos(rad)) + Math.abs(h * Math.sin(rad));
    const dx = (Math.cos(rad) * len) / 2, dy = (Math.sin(rad) * len) / 2;
    const grad = c.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
    grad.addColorStop(0, c1); grad.addColorStop(1, c2);
    return grad;
  }

  function hexToRgb(hex) {
    const clean = (hex || '#ffffff').replace('#', '');
    return {
      r: parseInt(clean.slice(0, 2), 16) || 255,
      g: parseInt(clean.slice(2, 4), 16) || 255,
      b: parseInt(clean.slice(4, 6), 16) || 255
    };
  }

  function getProcessedImage(layer, img) {
    const needsCutout = !!layer.cutoutEnabled;
    const hasToneAdv = (layer.highlights || 0) !== 0 || (layer.shadows || 0) !== 0 || (layer.whites || 0) !== 0 || (layer.blacks || 0) !== 0 || (layer.clarity || 0) !== 0 || (layer.grain || 0) !== 0;
    const hasCurves = layer.curves && Object.values(layer.curves).some(c => c && (c.s !== 0 || c.m !== 0 || c.h !== 0));
    const hasHsl = layer.hsl && Object.values(layer.hsl).some(b => b && (b.h !== 0 || b.s !== 0 || b.l !== 0));
    const needsPixelFallback = !supportsCanvasFilter && (
      (layer.brightness ?? 100) !== 100 || (layer.contrast ?? 100) !== 100 ||
      (layer.saturation ?? 100) !== 100 || (layer.exposure ?? 0) !== 0 || (layer.warmth ?? 0) !== 0
    );
    if (!needsCutout && !needsPixelFallback && !hasToneAdv && !hasCurves && !hasHsl) return img;

    const key = [
      layer.id, layer.assetId, layer.cutoutEnabled, layer.cutoutColor, layer.cutoutTol,
      layer.highlights || 0, layer.shadows || 0, layer.whites || 0, layer.blacks || 0, layer.clarity || 0, layer.grain || 0,
      hasCurves ? JSON.stringify(layer.curves) : '', hasHsl ? JSON.stringify(layer.hsl) : '',
      needsPixelFallback ? `${layer.brightness}_${layer.contrast}_${layer.saturation}_${layer.exposure}_${layer.warmth}` : ''
    ].join('|');
    if (processedPhotoCache.has(key)) return processedPhotoCache.get(key);

    const maxSide = 1280;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const ow = Math.max(1, Math.round(img.naturalWidth * scale));
    const oh = Math.max(1, Math.round(img.naturalHeight * scale));
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const oc = off.getContext('2d'); oc.drawImage(img, 0, 0, ow, oh);
    const imgData = oc.getImageData(0, 0, ow, oh);
    const d = imgData.data;

    const targetRgb = needsCutout ? hexToRgb(layer.cutoutColor || '#FFFFFF') : null;
    const tol = (layer.cutoutTol ?? 36) * 2.55;
    const feather = tol * 0.35;
    const br = ((layer.brightness ?? 100) / 100) * (1 + (layer.exposure ?? 0) / 100);
    const ct = (layer.contrast ?? 100) / 100;
    const sat = (layer.saturation ?? 100) / 100;
    const wm = (layer.warmth ?? 0) / 100;

    for (let i = 0; i < d.length; i += 4) {
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (needsCutout && targetRgb) {
        const dist = Math.hypot(r - targetRgb.r, g - targetRgb.g, b - targetRgb.b);
        if (dist < tol) { d[i + 3] = 0; continue; }
        else if (dist < tol + feather) d[i + 3] = Math.round(d[i + 3] * ((dist - tol) / Math.max(1, feather)));
      }
      if (needsPixelFallback) {
        r = ((r * br - 128) * ct + 128); g = ((g * br - 128) * ct + 128); b = ((b * br - 128) * ct + 128);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        r = lum + (r - lum) * sat + wm * 28;
        g = lum + (g - lum) * sat + wm * 10;
        b = lum + (b - lum) * sat - wm * 22;
      }
      if (hasToneAdv) {
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        let delta = 0;
        if (layer.shadows) delta += (layer.shadows * 0.9) * Math.pow(1 - lum, 1.8);
        if (layer.highlights) delta += (layer.highlights * 0.9) * Math.pow(lum, 1.8);
        if (layer.blacks && lum < 0.25) delta += (layer.blacks * 1.1) * (1 - lum * 4);
        if (layer.whites && lum > 0.75) delta += (layer.whites * 1.1) * ((lum - 0.75) * 4);
        if (layer.clarity) { const cFac = 1 + (layer.clarity / 140) * (1 - Math.abs(lum - 0.5) * 2); r = (r - 128) * cFac + 128; g = (g - 128) * cFac + 128; b = (b - 128) * cFac + 128; }
        r += delta; g += delta; b += delta;
        if (layer.grain) { const n = (Math.sin(i * 12.9898) * 43758.5453 % 1) * layer.grain * 0.7; r += n; g += n; b += n; }
      }
      if (hasCurves) {
        const applyCurve = (val, ch) => {
          if (!ch) return val;
          const t = Math.max(0, Math.min(1, val / 255));
          const adj = (ch.s || 0) * Math.pow(1 - t, 2) * t * 3 + (ch.m || 0) * 4 * t * (1 - t) + (ch.h || 0) * Math.pow(t, 2) * (1 - t) * 3;
          return val + adj * 1.3;
        };
        const cRgb = layer.curves.rgb;
        if (cRgb) { r = applyCurve(r, cRgb); g = applyCurve(g, cRgb); b = applyCurve(b, cRgb); }
        if (layer.curves.r) r = applyCurve(r, layer.curves.r);
        if (layer.curves.g) g = applyCurve(g, layer.curves.g);
        if (layer.curves.b) b = applyCurve(b, layer.curves.b);
      }
      if (hasHsl) {
        const cr = Math.max(0, Math.min(255, r)), cg = Math.max(0, Math.min(255, g)), cb = Math.max(0, Math.min(255, b));
        const hsl = rgbToHsl(cr, cg, cb);
        if (hsl.s > 8) {
          const band = hsl.h < 22 || hsl.h >= 335 ? 'red' : hsl.h < 48 ? 'orange' : hsl.h < 78 ? 'yellow' : hsl.h < 168 ? 'green' : hsl.h < 258 ? 'blue' : 'purple';
          const adj = layer.hsl[band];
          if (adj && (adj.h || adj.s || adj.l)) {
            const out = hslToRgb((hsl.h + (adj.h || 0) + 360) % 360, Math.max(0, Math.min(100, hsl.s + (adj.s || 0))), Math.max(0, Math.min(100, hsl.l + (adj.l || 0) * 0.5)));
            r = out.r; g = out.g; b = out.b;
          }
        }
      }
      d[i] = Math.max(0, Math.min(255, r));
      d[i + 1] = Math.max(0, Math.min(255, g));
      d[i + 2] = Math.max(0, Math.min(255, b));
    }
    oc.putImageData(imgData, 0, 0);
    if (processedPhotoCache.size > 16) processedPhotoCache.clear();
    processedPhotoCache.set(key, off);
    return off;
  }

  function drawSceneToContext(targetCtx, width, height, includeOverlays) {
    targetCtx.save();
    targetCtx.clearRect(0, 0, width, height);

    if (state.canvas.bgType === 'solid') {
      targetCtx.fillStyle = state.canvas.bgColor;
      targetCtx.fillRect(0, 0, width, height);
    } else if (state.canvas.bgType === 'gradient') {
      targetCtx.fillStyle = makeLinearGradient(targetCtx, 0, 0, width, height, state.canvas.bgAngle, state.canvas.bgColor, state.canvas.bgColor2);
      targetCtx.fillRect(0, 0, width, height);
    } else if (state.canvas.bgType === 'mesh' && typeof drawV40MeshBackground === 'function') {
      drawV40MeshBackground(targetCtx, width, height);
    }

    for (let li = 0; li < state.layers.length; li++) {
      const layer = state.layers[li];
      if (!layer.visible) continue;
      targetCtx.save();
      let animAlpha = 1, animDx = 0, animDy = 0, animScale = 1;
      if (state.motionPlaying && layer.anim && layer.anim !== 'none') {
        const delay = (layer.animDelay ?? li * 0.12);
        const p = Math.max(0, Math.min(1, (state.motionProgress - delay) / 0.45));
        const ease = 1 - Math.pow(1 - p, 3);
        if (layer.anim === 'fade') animAlpha = ease;
        else if (layer.anim === 'slide-up') { animAlpha = ease; animDy = (1 - ease) * 90; }
        else if (layer.anim === 'slide-left') { animAlpha = ease; animDx = (1 - ease) * 110; }
        else if (layer.anim === 'pop') { animAlpha = ease; animScale = 0.55 + ease * 0.45; }
        else if (layer.anim === 'pulse') { animScale = 1 + Math.sin(state.motionProgress * Math.PI * 4) * 0.05; }
      }
      if (layer.type === 'adjustment') {
        applyAdjustmentLayerToCtx(targetCtx, width, height, layer);
        targetCtx.restore();
        continue;
      }
      targetCtx.globalAlpha = (layer.opacity ?? 1) * animAlpha;
      targetCtx.globalCompositeOperation = layer.blendMode || 'source-over';
      targetCtx.translate(layer.x + animDx, layer.y + animDy);
      targetCtx.scale(animScale * (layer.flipH ? -1 : 1), animScale * (layer.flipV ? -1 : 1));
      if (layer.skewX || layer.skewY) {
        targetCtx.transform(1, Math.tan(((layer.skewY || 0) * Math.PI) / 180), Math.tan(((layer.skewX || 0) * Math.PI) / 180), 1, 0, 0);
      }
      targetCtx.rotate(((layer.rotation || 0) * Math.PI) / 180);

      // Layer Styles (fx): Drop Shadow or Outer Glow
      if (layer.fx) {
        if ((layer.fx.glowSize || 0) > 0) {
          targetCtx.shadowColor = layer.fx.glowColor || '#0A84FF';
          targetCtx.shadowBlur = layer.fx.glowSize;
          targetCtx.shadowOffsetX = 0; targetCtx.shadowOffsetY = 0;
        } else if ((layer.fx.shadowBlur || 0) > 0) {
          targetCtx.shadowColor = layer.fx.shadowColor || 'rgba(0,0,0,0.65)';
          targetCtx.shadowBlur = layer.fx.shadowBlur;
          targetCtx.shadowOffsetX = 0; targetCtx.shadowOffsetY = Math.round(layer.fx.shadowBlur * 0.35);
        }
      }
      // Non-Destructive Layer Mask Clip
      if (layer.layerMask && layer.layerMask !== 'none') applyLayerMaskClip(targetCtx, layer);

      if (layer.type === 'image') drawImageLayer(targetCtx, layer);
      else if (layer.type === 'shape') drawShapeLayer(targetCtx, layer);
      else if (layer.type === 'icon') drawIconLayer(targetCtx, layer);
      else if (layer.type === 'text') drawTextLayer(targetCtx, layer);
      else if (layer.type === 'path' || layer.type === 'polygon') drawPathLayer(targetCtx, layer);
      else if (layer.type === 'boolean') drawBooleanLayer(targetCtx, layer);
      else if (layer.type === 'qr') drawQrLayer(targetCtx, layer);

      if (layer.fx && (layer.fx.strokeW || 0) > 0) {
        targetCtx.shadowBlur = 0;
        targetCtx.strokeStyle = layer.fx.strokeColor || '#FFFFFF';
        targetCtx.lineWidth = layer.fx.strokeW;
        targetCtx.strokeRect(-layer.w / 2, -layer.h / 2, layer.w, layer.h);
      }
      targetCtx.restore();
    }
    if (state.canvas.colorMode === 'cmyk') {
      try {
        const id = targetCtx.getImageData(0, 0, width, height), d = id.data;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] === 0) continue;
          const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
          const k = 1 - Math.max(r, g, b);
          const denom = 1 - k || 1;
          // Realistic coated CMYK ink gamut compression (slightly muted neons + warm paper black)
          const c = Math.min(1, ((1 - r - k) / denom) * 0.96);
          const m = Math.min(1, ((1 - g - k) / denom) * 0.96);
          const y = Math.min(1, ((1 - b - k) / denom) * 0.97);
          const kP = Math.min(0.95, k * 0.94 + 0.02);
          d[i] = Math.round(255 * (1 - c) * (1 - kP));
          d[i + 1] = Math.round(255 * (1 - m) * (1 - kP));
          d[i + 2] = Math.round(255 * (1 - y) * (1 - kP));
        }
        targetCtx.putImageData(id, 0, 0);
      } catch { /* ignore tainted */ }
    }
    if (includeOverlays && state.rulersEnabled) drawRulersAndGuides(targetCtx, width, height);

    if (includeOverlays && !state.cleanPreview) {
      if (state.gridEnabled) drawGridOverlay(targetCtx, width, height);
      if (state.bleedEnabled) drawBleedOverlay(targetCtx, width, height);
      if (typeof drawV40GuidesOverlay === 'function') drawV40GuidesOverlay(targetCtx, width, height);
      drawPsToolOverlays(targetCtx, width, height);

      // Live Bezier Pen preview
      if (state.toolMode === 'pen' && state.penPoints.length) {
        targetCtx.save();
        targetCtx.strokeStyle = '#0A84FF';
        targetCtx.lineWidth = Math.max(2, 2.5 / (state.fitScale * state.zoom));
        targetCtx.beginPath();
        const inv = 1 / Math.max(0.2, state.fitScale * state.zoom);
        state.penPoints.forEach((p, idx) => {
          if (idx === 0) targetCtx.moveTo(p.x, p.y);
          else {
            const prev = state.penPoints[idx - 1];
            if (prev.outX !== undefined || p.inX !== undefined) {
              targetCtx.bezierCurveTo(prev.outX ?? prev.x, prev.outY ?? prev.y, p.inX ?? p.x, p.inY ?? p.y, p.x, p.y);
            } else targetCtx.lineTo(p.x, p.y);
          }
        });
        targetCtx.stroke();
        state.penPoints.forEach(p => {
          if (p.outX !== undefined) {
            targetCtx.strokeStyle = '#D4AF37'; targetCtx.beginPath(); targetCtx.moveTo(p.inX ?? p.x, p.inY ?? p.y); targetCtx.lineTo(p.outX, p.outY); targetCtx.stroke();
            targetCtx.fillStyle = '#D4AF37'; targetCtx.beginPath(); targetCtx.arc(p.outX, p.outY, 4 * inv, 0, Math.PI * 2); targetCtx.fill();
            if (p.inX !== undefined) { targetCtx.beginPath(); targetCtx.arc(p.inX, p.inY, 4 * inv, 0, Math.PI * 2); targetCtx.fill(); }
            targetCtx.strokeStyle = '#0A84FF';
          }
        });
        state.penPoints.forEach(p => {
          targetCtx.fillStyle = '#FFFFFF';
          targetCtx.beginPath(); targetCtx.arc(p.x, p.y, Math.max(6, 7 / (state.fitScale * state.zoom)), 0, Math.PI * 2); targetCtx.fill(); targetCtx.stroke();
        });
        targetCtx.restore();
      }

      const guideW = Math.max(1.5, 1.5 / (state.fitScale * state.zoom));
      if (state.snapGuides.x !== null) {
        targetCtx.save(); targetCtx.strokeStyle = '#0A84FF'; targetCtx.lineWidth = guideW; targetCtx.setLineDash([8, 6]);
        targetCtx.beginPath(); targetCtx.moveTo(state.snapGuides.x, 0); targetCtx.lineTo(state.snapGuides.x, height); targetCtx.stroke(); targetCtx.restore();
      }
      if (state.snapGuides.y !== null) {
        targetCtx.save(); targetCtx.strokeStyle = '#0A84FF'; targetCtx.lineWidth = guideW; targetCtx.setLineDash([8, 6]);
        targetCtx.beginPath(); targetCtx.moveTo(0, state.snapGuides.y); targetCtx.lineTo(width, state.snapGuides.y); targetCtx.stroke(); targetCtx.restore();
      }
      const sel = getSelectedLayer();
      if (sel && sel.visible && state.toolMode === 'select') {
        drawSelectionBox(targetCtx, sel);
      }
    }

    targetCtx.restore();
  }

  function drawImageLayer(c, layer) {
    const imgSrc = resolveLayerSrc(layer);
    const rawImg = imageCache.get(imgSrc);
    if (!rawImg) return;
    const isOrig = state.comparingOriginal && layer.id === state.selectedId;
    const srcImg = isOrig ? rawImg : getProcessedImage(layer, rawImg);

    c.save();
    const hw = layer.w / 2, hh = layer.h / 2;

    const mask = layer.mask || 'rect';
    if (mask === 'circle') { c.beginPath(); c.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); c.clip(); }
    else if (mask === 'arch') {
      const r = Math.min(hw, hh);
      c.beginPath(); c.moveTo(-hw, hh); c.lineTo(-hw, -hh + r); c.arc(0, -hh + r, r, Math.PI, 0, false); c.lineTo(hw, hh); c.closePath(); c.clip();
    } else if (mask === 'hex') {
      const r = Math.min(hw, hh); c.beginPath();
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 - Math.PI / 6; if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r); else c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      c.closePath(); c.clip();
    } else if (mask === 'star') {
      const oR = Math.min(hw, hh), iR = oR * 0.46; c.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 === 0 ? oR : iR, a = (i * Math.PI) / 5 - Math.PI / 2; if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r); else c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      c.closePath(); c.clip();
    } else if (mask === 'heart') {
      const s = Math.min(hw, hh); c.beginPath(); c.moveTo(0, s * 0.82);
      c.bezierCurveTo(-s * 1.15, s * 0.15, -s * 0.95, -s * 0.92, 0, -s * 0.35);
      c.bezierCurveTo(s * 0.95, -s * 0.92, s * 1.15, s * 0.15, 0, s * 0.82); c.closePath(); c.clip();
    } else if ((layer.radius || 0) > 0) { drawRoundedRectPath(c, -hw, -hh, layer.w, layer.h, layer.radius); c.clip(); }
    else { c.beginPath(); c.rect(-hw, -hh, layer.w, layer.h); c.clip(); }

    if (!isOrig && supportsCanvasFilter) {
      const expFactor = 1 + (layer.exposure ?? 0) / 100;
      const br = Math.max(10, Math.round((layer.brightness ?? 100) * expFactor));
      const parts = [`brightness(${br}%)`, `contrast(${layer.contrast ?? 100}%)`, `saturate(${layer.saturation ?? 100}%)`];
      if ((layer.warmth ?? 0) > 0) parts.push(`sepia(${layer.warmth}%)`);
      if ((layer.hue ?? 0) !== 0) parts.push(`hue-rotate(${layer.hue}deg)`);
      if ((layer.blur ?? 0) > 0) parts.push(`blur(${layer.blur}px)`);
      c.filter = parts.join(' ');
    }

    const iw = srcImg.naturalWidth || srcImg.width;
    const ih = srcImg.naturalHeight || srcImg.height;
    const cp = layer.crop || { t: 0, b: 0, l: 0, r: 0 };
    const zoom = Math.max(1, (layer.photoZoom ?? 100) / 100);
    let sx = iw * (cp.l || 0);
    let sy = ih * (cp.t || 0);
    let sw = Math.max(4, iw * Math.max(0.02, 1 - (cp.l || 0) - (cp.r || 0)));
    let sh = Math.max(4, ih * Math.max(0.02, 1 - (cp.t || 0) - (cp.b || 0)));
    const zsw = sw / zoom, zsh = sh / zoom;
    sx += (sw - zsw) / 2; sy += (sh - zsh) / 2;

    c.drawImage(srcImg, sx, sy, zsw, zsh, -hw, -hh, layer.w, layer.h);
    c.filter = 'none';

    // Upgraded Texture-Sampling Spot Heal (copies crisp neighbor texture with feathered radial alpha mask)
    if (!isOrig && Array.isArray(layer.healSpots) && layer.healSpots.length) {
      layer.healSpots.forEach(spot => {
        const px = spot.x * layer.w, py = spot.y * layer.h, r = Math.max(8, spot.r);
        const sz = Math.ceil(r * 2);
        const patch = document.createElement('canvas'); patch.width = sz; patch.height = sz;
        const pctx = patch.getContext('2d');
        const ox = (spot.srcDx ?? 1.15) * r, oy = (spot.srcDy ?? -0.85) * r;
        pctx.drawImage(srcImg, sx, sy, zsw, zsh, -hw - (px - r) + ox, -hh - (py - r) + oy, layer.w, layer.h);
        pctx.globalCompositeOperation = 'destination-in';
        const rg = pctx.createRadialGradient(r, r, r * 0.22, r, r, r);
        rg.addColorStop(0, 'rgba(0,0,0,1)');
        rg.addColorStop(0.72, 'rgba(0,0,0,0.75)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        pctx.fillStyle = rg; pctx.fillRect(0, 0, sz, sz);
        c.drawImage(patch, px - r, py - r);
      });
    }

    if (!isOrig && (layer.fade || 0) > 0) {
      c.fillStyle = `rgba(28, 28, 34, ${(layer.fade / 100) * 0.45})`;
      c.fillRect(-hw, -hh, layer.w, layer.h);
    }
    if (!isOrig && (layer.vignette || 0) > 0) {
      const vGrad = c.createRadialGradient(0, 0, Math.min(hw, hh) * 0.35, 0, 0, Math.hypot(hw, hh));
      vGrad.addColorStop(0, 'rgba(0,0,0,0)');
      vGrad.addColorStop(1, `rgba(0,0,0,${(layer.vignette / 100) * 0.85})`);
      c.fillStyle = vGrad;
      c.fillRect(-hw, -hh, layer.w, layer.h);
    }
    // Pixel-level eraser is baked directly into the photo offscreen bitmap
    // Split-Screen Before/After divider on selected photo
    if (!isOrig && state.splitCompare && layer.id === state.selectedId) {
      const splitX = -hw + layer.w * state.splitPos;
      c.save();
      c.beginPath(); c.rect(-hw, -hh, splitX + hw, layer.h); c.clip();
      c.filter = 'none';
      c.drawImage(rawImg, sx, sy, zsw, zsh, -hw, -hh, layer.w, layer.h);
      c.restore();
    }
    c.restore();
  }

  function drawShapeLayer(c, layer) {
    const hw = layer.w / 2, hh = layer.h / 2;
    if (layer.shadow) { c.shadowColor = 'rgba(0,0,0,0.44)'; c.shadowBlur = 28; c.shadowOffsetY = 12; }

    if (layer.shape === 'glass') {
      drawRoundedRectPath(c, -hw, -hh, layer.w, layer.h, layer.radius || 32);
      const g = c.createLinearGradient(-hw, -hh, hw, hh);
      g.addColorStop(0, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0.04)');
      c.fillStyle = g; c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.24)'; c.lineWidth = Math.max(2, layer.strokeWidth || 2); c.stroke();
      return;
    }

    c.fillStyle = layer.fillType === 'gradient'
      ? makeLinearGradient(c, -hw, -hh, layer.w, layer.h, layer.fillAngle || 135, layer.fill, layer.fill2 || '#5E5CE6')
      : layer.fill;
    c.strokeStyle = layer.stroke || 'transparent';
    c.lineWidth = layer.strokeWidth || 0;

    if (layer.shape === 'rect' || layer.shape === 'badge') {
      const r = layer.shape === 'badge' ? Math.min(layer.w, layer.h) / 2 : (layer.radius || 0);
      drawRoundedRectPath(c, -hw, -hh, layer.w, layer.h, r); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'circle') {
      c.beginPath(); c.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'triangle') {
      c.beginPath(); c.moveTo(0, -hh); c.lineTo(hw, hh); c.lineTo(-hw, hh); c.closePath(); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'diamond') {
      c.beginPath(); c.moveTo(0, -hh); c.lineTo(hw, 0); c.lineTo(0, hh); c.lineTo(-hw, 0); c.closePath(); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'hex') {
      const r = Math.min(hw, hh); c.beginPath();
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 - Math.PI / 6; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.closePath(); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'line') {
      c.strokeStyle = layer.fill || '#FFFFFF'; c.lineWidth = Math.max(4, layer.h); c.lineCap = 'round';
      c.beginPath(); c.moveTo(-hw, 0); c.lineTo(hw, 0); c.stroke();
    } else if (layer.shape === 'star') {
      const spikes = 5, outerR = Math.min(hw, hh), innerR = outerR * 0.45; c.beginPath();
      for (let i = 0; i < spikes * 2; i++) { const r = i % 2 === 0 ? outerR : innerR; const a = (i * Math.PI) / spikes - Math.PI / 2; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); }
      c.closePath(); c.fill(); if (layer.strokeWidth > 0) c.stroke();
    } else if (layer.shape === 'arrow') {
      const headW = Math.min(layer.w * 0.42, layer.h), shaftH = layer.h * 0.36;
      c.beginPath(); c.moveTo(-hw, -shaftH / 2); c.lineTo(hw - headW, -shaftH / 2); c.lineTo(hw - headW, -hh); c.lineTo(hw, 0); c.lineTo(hw - headW, hh); c.lineTo(hw - headW, shaftH / 2); c.lineTo(-hw, shaftH / 2); c.closePath();
      c.fill(); if (layer.strokeWidth > 0) c.stroke();
    }
  }

  function drawIconLayer(c, layer) {
    const ic = VECTOR_ICONS.find(x => x.id === layer.iconId) || VECTOR_ICONS[0];
    c.save();
    if (layer.shadow) { c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 18; c.shadowOffsetY = 6; }
    const sx = layer.w / 24, sy = layer.h / 24;
    c.scale(sx, sy); c.translate(-12, -12);
    const p = new Path2D(ic.path);
    if (ic.id === 'check') { c.strokeStyle = layer.fill || '#D4AF37'; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(p); }
    else { c.fillStyle = layer.fill || '#D4AF37'; c.fill(p); }
    c.restore();
  }

  function wrapTextLines(c, rawText, maxW) {
    const paragraphs = String(rawText || '').split('\n');
    const out = [];
    paragraphs.forEach(para => {
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(''); return; }
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = `${line} ${words[i]}`;
        if (c.measureText(test).width <= maxW) line = test;
        else { out.push(line); line = words[i]; }
      }
      out.push(line);
    });
    return out;
  }

  function syncTextLayerBounds(c, layer) {
    const fs = layer.fontSize || 48, lh = fs * (layer.lineHeight || 1.22);
    c.save();
    c.font = `${layer.italic ? 'italic ' : ''}${layer.fontWeight || '700'} ${fs}px ${layer.fontFamily || FONT_FAMILIES[0].value}`;
    const lines = layer.vertical ? Array.from(String(layer.text || '').replace(/\n/g, '')) : wrapTextLines(c, layer.text, Math.max(40, layer.w - 24));
    c.restore();
    const neededH = Math.max(Math.round(fs * 1.35), Math.round(lines.length * lh + (layer.bgPill ? 36 : 22)));
    if (Math.abs((layer.h || 0) - neededH) > 2) layer.h = neededH;
    return { lines, totalH: lines.length * lh, fs, lh };
  }

  function drawTextLayer(c, layer) {
    const { lines, totalH, fs, lh } = syncTextLayerBounds(c, layer);
    c.font = `${layer.italic ? 'italic ' : ''}${layer.fontWeight || '700'} ${fs}px ${layer.fontFamily || FONT_FAMILIES[0].value}`;

    if (layer.bgPill) {
      c.save(); c.fillStyle = layer.bgColor || '#0A84FF';
      const pillH = Math.max(layer.h, totalH + 28);
      drawRoundedRectPath(c, -layer.w / 2, -pillH / 2, layer.w, pillH, Math.min(layer.w, pillH) / 2);
      c.fill(); c.restore();
    }

    c.fillStyle = layer.gradText
      ? makeLinearGradient(c, -layer.w / 2, -totalH / 2, layer.w, totalH, 120, layer.color || '#FFFFFF', layer.color2 || '#D4AF37')
      : (layer.color || '#FFFFFF');
    c.textBaseline = 'middle';
    c.textAlign = layer.align || 'center';

    if (layer.shadow) { c.shadowColor = layer.shadowColor || 'rgba(0,0,0,0.55)'; c.shadowBlur = layer.shadowBlur ?? 20; c.shadowOffsetY = Math.round((layer.shadowBlur ?? 20) * 0.35); }
    const startY = -totalH / 2 + lh / 2;
    const anchorX = layer.align === 'left' ? -layer.w / 2 + 12 : (layer.align === 'right' ? layer.w / 2 - 12 : 0);

    // Curved / Circular Text mode
    if (layer.curve && Math.abs(layer.curve) > 3) {
      const flatStr = String(layer.text || '').replace(/\n/g, ' ');
      const chars = Array.from(flatStr);
      const radius = Math.max(80, 900 - Math.abs(layer.curve) * 7.2);
      const dir = layer.curve > 0 ? 1 : -1;
      const totalAngle = Math.min(Math.PI * 1.85, (chars.length * fs * 0.62) / radius);
      const step = chars.length > 1 ? totalAngle / (chars.length - 1) : 0;
      c.save();
      c.translate(0, dir * radius * 0.55);
      chars.forEach((ch, idx) => {
        const ang = (-totalAngle / 2 + idx * step) * dir;
        c.save(); c.rotate(ang); c.translate(0, -dir * radius);
        if (dir < 0) c.rotate(Math.PI);
        if (layer.textFx === 'neon') { c.shadowColor = layer.color || '#0A84FF'; c.shadowBlur = 26; }
        c.fillText(ch, 0, 0);
        c.restore();
      });
      c.restore();
      return;
    }

    // Photo Inside Text (Text Clipping Mask)
    if (layer.clipImageAssetId && imageAssetStore.has(layer.clipImageAssetId)) {
      const cImg = imageCache.get(imageAssetStore.get(layer.clipImageAssetId));
      if (cImg) {
        const pat = c.createPattern(cImg, 'no-repeat');
        if (pat) {
          const mat = new DOMMatrix().scale(layer.w / Math.max(1, cImg.naturalWidth), Math.max(layer.h, totalH) / Math.max(1, cImg.naturalHeight)).translate(-cImg.naturalWidth / 2, -cImg.naturalHeight / 2);
          if (pat.setTransform) pat.setTransform(mat);
          c.fillStyle = pat;
        }
      }
    }

    lines.forEach((rawLine, idx) => {
      const line = layer.uppercase ? rawLine.toUpperCase() : rawLine;
      const ly = startY + idx * lh;
      const hasArabic = /[\u0600-\u06FF]/.test(line);
      if (layer.textFx === '3d') {
        c.save(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(0,0,0,0.55)';
        for (let d = 8; d >= 1; d--) c.fillText(line, anchorX + d * 1.4, ly + d * 1.6);
        c.restore();
      }
      if (layer.textFx === 'neon') {
        c.save(); c.shadowColor = layer.color || '#0A84FF'; c.shadowBlur = 28; c.fillText(line, anchorX, ly); c.restore();
      }
      if ((layer.strokeWidth || 0) > 0 || layer.textFx === 'hollow') {
        c.save(); c.shadowColor = 'transparent'; c.strokeStyle = layer.textFx === 'hollow' ? (layer.color || '#FFFFFF') : (layer.strokeColor || '#000000');
        c.lineWidth = Math.max(2, (layer.strokeWidth || 2) * 2); c.lineJoin = 'round'; c.strokeText(line, anchorX, ly); c.restore();
      }
      if (layer.textFx !== 'hollow') {
        if (layer.letterSpacing && layer.letterSpacing !== 0 && !hasArabic) drawSpacedText(c, line, anchorX, ly, layer.letterSpacing, layer.align || 'center');
        else c.fillText(line, anchorX, ly);
      }
      if (layer.underline) {
        const lw = c.measureText(line).width + Math.max(0, line.length - 1) * (hasArabic ? 0 : (layer.letterSpacing || 0));
        const ux = layer.align === 'left' ? anchorX : (layer.align === 'right' ? anchorX - lw : anchorX - lw / 2);
        c.save(); c.strokeStyle = layer.color || '#FFFFFF'; c.lineWidth = Math.max(2, fs * 0.06);
        c.beginPath(); c.moveTo(ux, ly + fs * 0.48); c.lineTo(ux + lw, ly + fs * 0.48); c.stroke(); c.restore();
      }
    });
  }

  function drawSpacedText(c, str, x, y, spacing, align) {
    const chars = Array.from(str);
    const widths = chars.map(ch => c.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
    let curX = align === 'center' ? x - totalW / 2 : (align === 'right' ? x - totalW : x);
    c.save(); c.textAlign = 'left';
    chars.forEach((ch, i) => { c.fillText(ch, curX, y); curX += widths[i] + spacing; });
    c.restore();
  }

  function drawPathLayer(c, layer) {
    if (!layer.points || layer.points.length < 2) return;
    if (layer.shadow) { c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 18; c.shadowOffsetY = 8; }
    const sx = layer.w / Math.max(1, layer.origW), sy = layer.h / Math.max(1, layer.origH);
    const pts = layer.points;
    c.beginPath();
    c.moveTo(pts[0].x * sx, pts[0].y * sy);
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1], cur = pts[i];
      if (prev.outX !== undefined || cur.inX !== undefined) {
        const c1x = (prev.outX ?? prev.x) * sx, c1y = (prev.outY ?? prev.y) * sy;
        const c2x = (cur.inX ?? cur.x) * sx, c2y = (cur.inY ?? cur.y) * sy;
        c.bezierCurveTo(c1x, c1y, c2x, c2y, cur.x * sx, cur.y * sy);
      } else {
        c.lineTo(cur.x * sx, cur.y * sy);
      }
    }
    if (layer.type === 'polygon') {
      const last = pts[pts.length - 1], first = pts[0];
      if (last.outX !== undefined || first.inX !== undefined) {
        c.bezierCurveTo((last.outX ?? last.x) * sx, (last.outY ?? last.y) * sy, (first.inX ?? first.x) * sx, (first.inY ?? first.y) * sy, first.x * sx, first.y * sy);
      }
      c.closePath();
      c.fillStyle = layer.fillType === 'gradient'
        ? makeLinearGradient(c, -layer.w / 2, -layer.h / 2, layer.w, layer.h, layer.fillAngle || 135, layer.fill || '#0A84FF', layer.fill2 || '#5E5CE6')
        : (layer.fill || layer.color || '#0A84FF');
      c.fill();
      if ((layer.strokeWidth || 0) > 0) { c.strokeStyle = layer.stroke || '#FFFFFF'; c.lineWidth = layer.strokeWidth; c.stroke(); }
    } else {
      c.strokeStyle = layer.color || '#0A84FF'; c.lineWidth = layer.strokeWidth || 8;
      c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
    }
    if (state.editingNodes && layer.id === state.selectedId && layer.type === 'polygon') {
      c.save(); c.shadowColor = 'transparent';
      const inv = 1 / Math.max(0.2, state.fitScale * state.zoom);
      pts.forEach(p => {
        const ax = p.x * sx, ay = p.y * sy;
        if (p.inX !== undefined) {
          c.strokeStyle = '#D4AF37'; c.lineWidth = 1.5 * inv;
          c.beginPath(); c.moveTo(ax, ay); c.lineTo(p.inX * sx, p.inY * sy); c.stroke();
          c.fillStyle = '#D4AF37'; c.beginPath(); c.arc(p.inX * sx, p.inY * sy, 4.5 * inv, 0, Math.PI * 2); c.fill();
        }
        if (p.outX !== undefined) {
          c.strokeStyle = '#D4AF37'; c.lineWidth = 1.5 * inv;
          c.beginPath(); c.moveTo(ax, ay); c.lineTo(p.outX * sx, p.outY * sy); c.stroke();
          c.fillStyle = '#D4AF37'; c.beginPath(); c.arc(p.outX * sx, p.outY * sy, 4.5 * inv, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#FFFFFF'; c.strokeStyle = '#0A84FF'; c.lineWidth = 2 * inv;
        c.beginPath(); c.arc(ax, ay, 6 * inv, 0, Math.PI * 2); c.fill(); c.stroke();
      });
      c.restore();
    }
  }

  function drawGridOverlay(c, w, h) {
    c.save(); c.strokeStyle = 'rgba(128,128,128,0.24)'; c.lineWidth = Math.max(1, 1 / (state.fitScale * state.zoom));
    for (let i = 1; i < 3; i++) {
      const x = (w / 3) * i; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      const y = (h / 3) * i; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
    c.restore();
  }

  function drawBleedOverlay(c, w, h) {
    c.save();
    const inv = 1 / (state.fitScale * state.zoom);
    const bleed = Math.round(Math.min(w, h) * 0.03);
    const safe = Math.round(Math.min(w, h) * 0.065);
    c.lineWidth = Math.max(1.2, 1.5 * inv);
    c.setLineDash([8, 6]);
    c.strokeStyle = 'rgba(255, 69, 58, 0.72)';
    c.strokeRect(bleed, bleed, w - bleed * 2, h - bleed * 2);
    c.strokeStyle = 'rgba(48, 209, 88, 0.65)';
    c.strokeRect(safe, safe, w - safe * 2, h - safe * 2);
    c.restore();
  }

  function drawSelectionBox(c, layer) {
    const inv = 1 / (state.fitScale * state.zoom);
    const hw = layer.w / 2, hh = layer.h / 2;
    const hr = Math.max(8, 9.5 * inv), rotOffset = Math.max(30, 36 * inv);
    const isCrop = (state.cropEditLayerId === layer.id && layer.type === 'image');

    c.save(); c.translate(layer.x, layer.y); c.rotate(((layer.rotation || 0) * Math.PI) / 180);

    if (isCrop) {
      // Draw ghosted full uncropped photo so user sees hidden pixels outside crop frame!
      const rawImg = imageCache.get(resolveLayerSrc(layer));
      const cp = layer.crop || { t: 0, b: 0, l: 0, r: 0 };
      const visW = Math.max(0.05, 1 - (cp.l || 0) - (cp.r || 0));
      const visH = Math.max(0.05, 1 - (cp.t || 0) - (cp.b || 0));
      const fullW = layer.w / visW, fullH = layer.h / visH;
      const fx = -hw - (cp.l || 0) * fullW;
      const fy = -hh - (cp.t || 0) * fullH;
      if (rawImg) {
        c.save();
        c.globalAlpha = 0.28;
        if (layer.flipH || layer.flipV) c.scale(layer.flipH ? -1 : 1, layer.flipV ? -1 : 1);
        c.drawImage(rawImg, fx, fy, fullW, fullH);
        c.strokeStyle = 'rgba(255,255,255,0.4)'; c.setLineDash([6 * inv, 6 * inv]); c.lineWidth = Math.max(1.2, 1.5 * inv);
        c.strokeRect(fx, fy, fullW, fullH);
        c.restore();
      }
      // Rule of Thirds Grid inside crop frame
      c.strokeStyle = 'rgba(255,255,255,0.38)'; c.lineWidth = Math.max(1, 1.1 * inv);
      c.beginPath();
      c.moveTo(-hw + layer.w / 3, -hh); c.lineTo(-hw + layer.w / 3, hh);
      c.moveTo(-hw + (2 * layer.w) / 3, -hh); c.lineTo(-hw + (2 * layer.w) / 3, hh);
      c.moveTo(-hw, -hh + layer.h / 3); c.lineTo(hw, -hh + layer.h / 3);
      c.moveTo(-hw, -hh + (2 * layer.h) / 3); c.lineTo(hw, -hh + (2 * layer.h) / 3);
      c.stroke();

      // Bright Cyan Crop Frame
      c.strokeStyle = '#00D4FF'; c.lineWidth = Math.max(2.2, 2.5 * inv);
      c.strokeRect(-hw, -hh, layer.w, layer.h);

      // Thick Edge Crop Bars (Top, Bottom, Left, Right)
      const barL = Math.max(22, Math.min(layer.w * 0.28, 36 * inv));
      const barH = Math.max(5.5, 6.5 * inv);
      c.fillStyle = '#00D4FF'; c.strokeStyle = '#0A0A0C'; c.lineWidth = Math.max(1.2, 1.4 * inv);
      [[0, -hh, barL, barH], [0, hh, barL, barH], [-hw, 0, barH, barL], [hw, 0, barH, barL]].forEach(([bx, by, bw, bh]) => {
        c.beginPath(); c.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 4 * inv); c.fill(); c.stroke();
      });
      // Bold White Corner L-Brackets
      const bl = Math.max(14, 18 * inv);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = Math.max(3.5, 4.2 * inv); c.lineCap = 'round';
      [[-hw, -hh, 1, 1], [hw, -hh, -1, 1], [hw, hh, -1, -1], [-hw, hh, 1, -1]].forEach(([cx, cy, sx, sy]) => {
        c.beginPath(); c.moveTo(cx, cy + sy * bl); c.lineTo(cx, cy); c.lineTo(cx + sx * bl, cy); c.stroke();
      });
    } else {
      c.strokeStyle = layer.locked ? '#FF9F0A' : '#0A84FF';
      c.lineWidth = Math.max(1.6, 2 * inv);
      c.strokeRect(-hw, -hh, layer.w, layer.h);

      if (!layer.locked) {
        c.beginPath(); c.moveTo(0, -hh); c.lineTo(0, -hh - rotOffset); c.stroke();
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(0, -hh - rotOffset, hr * 0.92, 0, Math.PI * 2); c.fill(); c.stroke();
        // 4 Corner Circles (Proportional Scale)
        [[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].forEach(([px, py]) => {
          c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(px, py, hr * 0.85, 0, Math.PI * 2); c.fill(); c.stroke();
        });
        // 4 Sleek Edge Pill-Bars (Anchored Stretch / Extend — Opposite Edge Locked!)
        const pw = Math.max(18, 22 * inv), ph = Math.max(5.5, 6.5 * inv);
        [[0, -hh, pw, ph], [0, hh, pw, ph], [-hw, 0, ph, pw], [hw, 0, ph, pw]].forEach(([bx, by, bw, bh]) => {
          c.fillStyle = '#FFFFFF';
          c.beginPath(); c.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 4 * inv); c.fill(); c.stroke();
        });
      }
    }

    // Live Dimensions / Angle Pill while resizing, cropping, or rotating
    if (pointerState.mode === 'resize' || pointerState.mode === 'rotate' || isCrop) {
      const label = pointerState.mode === 'rotate'
        ? `${Math.round(layer.rotation || 0)}°`
        : `${Math.round(layer.w)} × ${Math.round(layer.h)} px`;
      const fs = Math.max(11, 12.5 * inv);
      c.font = `700 ${fs}px Inter, sans-serif`;
      const tw = c.measureText(label).width + 18 * inv;
      const th = 24 * inv;
      const py = hh + 14 * inv;
      c.fillStyle = isCrop ? '#00D4FF' : 'rgba(10,12,18,0.88)';
      c.beginPath(); c.roundRect(-tw / 2, py, tw, th, 99 * inv); c.fill();
      c.fillStyle = isCrop ? '#061018' : '#FFFFFF';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(label, 0, py + th / 2);
    }
    c.restore();
  }

  function renderCanvas() {
    drawSceneToContext(ctx, state.canvas.width, state.canvas.height, true);
    const sel = getSelectedLayer();
    document.getElementById('btnCompareOriginal').style.display = (sel && sel.type === 'image') ? 'inline-flex' : 'none';
    document.getElementById('btnFinishPen').style.display = (state.toolMode === 'pen' && state.penPoints.length >= 3) ? 'inline-flex' : 'none';
    const ctxBar = document.getElementById('contextTaskbar');
    ctxBar.classList.toggle('visible', !!(sel && !state.cleanPreview && state.toolMode === 'select' && !state.cropEditLayerId));
  }

  function renderAll() {
    renderCanvas();
    renderInspectorPanel();
    updateHistoryButtons();
    if (typeof updateSplitUI === 'function') updateSplitUI();
    if (typeof renderPagesStrip === 'function') renderPagesStrip();
  }

  /* ============================================================================
     7. POINTER INTERACTION (SELECT, PINCH, BRUSH, BEZIER PEN, SPOT HEAL)
  ============================================================================ */
  const activePointers = new Map();
  let pinchStartDist = 0, pinchOrigLayer = null;
  const pointerState = { mode: null, handle: null, startCanvasPt: null, origLayer: null, activePath: null, lastTapTime: 0, lastTapId: null };

  function clientToCanvas(clientX, clientY) {
    const rect = canvasEl.getBoundingClientRect();
    return { x: ((clientX - rect.left) / rect.width) * state.canvas.width, y: ((clientY - rect.top) / rect.height) * state.canvas.height };
  }

  function toLocalCoords(pt, layer) {
    const dx = pt.x - layer.x, dy = pt.y - layer.y;
    const rad = -((layer.rotation || 0) * Math.PI) / 180;
    return { x: dx * Math.cos(rad) - dy * Math.sin(rad), y: dx * Math.sin(rad) + dy * Math.cos(rad) };
  }

  function hitTestHandles(pt, layer) {
    if (!layer || layer.locked) return null;
    const local = toLocalCoords(pt, layer);
    const hw = layer.w / 2, hh = layer.h / 2;
    const inv = 1 / Math.max(0.15, (state.fitScale || 1) * (state.zoom || 1));
    const cornerR = Math.max(18, 22 * inv);
    const rotOffset = Math.max(30, 36 * inv);
    if (Math.hypot(local.x, local.y - (-hh - rotOffset)) <= cornerR) return 'rotate';
    // Check corners FIRST so they are never swallowed by edge bars on small layers
    const corners = [
      { id: 'nw', x: -hw, y: -hh }, { id: 'ne', x: hw, y: -hh },
      { id: 'se', x: hw, y: hh }, { id: 'sw', x: -hw, y: hh }
    ];
    for (const h of corners) {
      if (Math.hypot(local.x - h.x, local.y - h.y) <= cornerR) return h.id;
    }
    // Check elongated pill-bar edge handles (matches visual bar width)
    const barAlongX = Math.min(Math.max(24, 32 * inv), Math.max(12, hw - cornerR * 0.5));
    const barAlongY = Math.min(Math.max(24, 32 * inv), Math.max(12, hh - cornerR * 0.5));
    const barThick = Math.max(16, 20 * inv);
    if (Math.abs(local.x) <= barAlongX && Math.abs(local.y - (-hh)) <= barThick) return 'n';
    if (Math.abs(local.x) <= barAlongX && Math.abs(local.y - hh) <= barThick) return 's';
    if (Math.abs(local.y) <= barAlongY && Math.abs(local.x - (-hw)) <= barThick) return 'w';
    if (Math.abs(local.y) <= barAlongY && Math.abs(local.x - hw) <= barThick) return 'e';
    return null;
  }

  function hitTestLayers(pt) {
    for (let i = state.layers.length - 1; i >= 0; i--) {
      const l = state.layers[i];
      if (!l.visible) continue;
      const local = toLocalCoords(pt, l);
      if (Math.abs(local.x) <= l.w / 2 + 16 && Math.abs(local.y) <= l.h / 2 + 16) return l;
    }
    return null;
  }

  function finishPenPath() {
    if (state.penPoints.length < 3) { state.penPoints = []; state.toolMode = 'select'; renderAll(); return; }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    state.penPoints.forEach(p => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
    const w = Math.max(24, maxX - minX), h = Math.max(24, maxY - minY);
    const cx = minX + w / 2, cy = minY + h / 2;
    const relPts = state.penPoints.map(p => {
      const o = { x: p.x - cx, y: p.y - cy };
      if (p.inX !== undefined) { o.inX = p.inX - cx; o.inY = p.inY - cy; }
      if (p.outX !== undefined) { o.outX = p.outX - cx; o.outY = p.outY - cy; }
      return o;
    });
    const layer = {
      id: uid('poly'), type: 'polygon', name: state.lang === 'ar' ? 'مسار فيكتور' : 'Vector Path',
      x: Math.round(cx), y: Math.round(cy), w: Math.round(w), h: Math.round(h),
      origW: w, origH: h, points: relPts,
      fill: state.brushColor, stroke: '#FFFFFF', strokeWidth: 0,
      rotation: 0, opacity: 1, shadow: false, blendMode: 'source-over', visible: true, locked: false
    };
    state.layers.push(layer);
    state.selectedId = layer.id;
    state.penPoints = [];
    state.toolMode = 'select';
    canvasEl.style.cursor = 'default';
    pushHistory();
    renderAll();
    showToast(state.lang === 'ar' ? 'تم إنشاء شكل فيكتور مخصص' : 'Custom vector path created');
  }

  canvasEl.addEventListener('pointerdown', (e) => {
    if (e.button === 1 || e.button === 2) return;
    closeInlineTextEditor();
    try { canvasEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    if (e.pointerType === 'mouse') activePointers.clear();
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const sel = getSelectedLayer();
      if (sel && !sel.locked) { pinchOrigLayer = { ...sel }; pointerState.mode = 'pinch'; }
      return;
    }

    const pt = clientToCanvas(e.clientX, e.clientY);

    if (state.toolMode === 'eyedropper') {
      const hex = sampleCanvasColorAt(pt.x, pt.y);
      document.getElementById('eyedropperLoupe').classList.remove('show');
      if (state.eyedropperCallback) {
        state.eyedropperCallback(hex);
        state.eyedropperCallback = null;
      } else {
        const s = getSelectedLayer();
        if (s && s.type === 'text') s.color = hex;
        else if (s && (s.type === 'shape' || s.type === 'icon' || s.type === 'polygon')) s.fill = hex;
        else { state.canvas.bgType = 'solid'; state.canvas.bgColor = hex; }
        pushHistory();
      }
      setToolMode('select');
      renderAll();
      showToast((state.lang === 'ar' ? 'تم التقاط اللون: ' : 'Picked color: ') + hex);
      return;
    }

    if (state.toolMode === 'pen') {
      state.penPoints.push({ x: pt.x, y: pt.y });
      pointerState.mode = 'pen-drag';
      pointerState.penIdx = state.penPoints.length - 1;
      renderCanvas();
      return;
    }

    if (state.editingNodes) {
      const selNodeLayer = getSelectedLayer();
      if (selNodeLayer && selNodeLayer.type === 'polygon' && selNodeLayer.points) {
        const local = toLocalCoords(pt, selNodeLayer);
        const sx = selNodeLayer.w / Math.max(1, selNodeLayer.origW), sy = selNodeLayer.h / Math.max(1, selNodeLayer.origH);
        const tol = 14 / Math.max(0.25, state.fitScale * state.zoom);
        for (let i = 0; i < selNodeLayer.points.length; i++) {
          const p = selNodeLayer.points[i];
          if (p.inX !== undefined && Math.hypot(local.x - p.inX * sx, local.y - p.inY * sy) <= tol) {
            pointerState.mode = 'node-drag'; pointerState.nodeIdx = i; pointerState.nodePart = 'in'; return;
          }
          if (p.outX !== undefined && Math.hypot(local.x - p.outX * sx, local.y - p.outY * sy) <= tol) {
            pointerState.mode = 'node-drag'; pointerState.nodeIdx = i; pointerState.nodePart = 'out'; return;
          }
          if (Math.hypot(local.x - p.x * sx, local.y - p.y * sy) <= tol) {
            pointerState.mode = 'node-drag'; pointerState.nodeIdx = i; pointerState.nodePart = 'anchor'; return;
          }
        }
      }
    }

    if (state.toolMode === 'brush') {
      pointerState.mode = 'draw';
      pointerState.activePath = { rawPoints: [{ x: pt.x, y: pt.y }] };
      return;
    }

    if (handlePsPointerDown(e, pt)) return;
    if (state.toolMode === 'wand') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image') applyMagicWandCutout(sel, pt);
      return;
    }
    if (state.toolMode === 'liquify') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image') { pointerState.mode = 'liquify'; pointerState.lastLiqPt = pt; }
      return;
    }
    if (state.toolMode === 'eraser') {
      let sel = getSelectedLayer();
      if (!sel || sel.type !== 'image') {
        const hitImg = [...state.layers].reverse().find(l => l.visible && l.type === 'image' && Math.abs(toLocalCoords(pt, l).x) <= l.w / 2 && Math.abs(toLocalCoords(pt, l).y) <= l.h / 2);
        if (hitImg) { state.selectedId = hitImg.id; sel = hitImg; }
      }
      if (sel && sel.type === 'image') {
        startRealBitmapErase(sel, pt);
      } else {
        const hitAny = hitTestLayers(pt);
        if (hitAny && hitAny.type === 'path') {
          deleteLayer(hitAny.id);
          showToast(state.lang === 'ar' ? 'تم مسح خط الفرشاة' : 'Brush stroke erased');
        } else {
          showToast(state.lang === 'ar' ? 'اختر طبقة صورة أو ارسم عليها للمسح' : 'Select a photo layer to erase pixels');
        }
      }
      return;
    }

    if (state.toolMode === 'heal') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image') {
        const local = toLocalCoords(pt, sel);
        if (Math.abs(local.x) <= sel.w / 2 && Math.abs(local.y) <= sel.h / 2) {
          if (!Array.isArray(sel.healSpots)) sel.healSpots = [];
          sel.healSpots.push({ x: local.x / sel.w, y: local.y / sel.h, r: Math.max(16, state.brushSize * 2) });
          pushHistory();
          renderCanvas();
        }
      }
      return;
    }

    const sel = getSelectedLayer();
    if (sel && sel.visible) {
      const h = hitTestHandles(pt, sel);
      if (h === 'rotate') { pointerState.mode = 'rotate'; pointerState.origLayer = { ...sel, crop: sel.crop ? { ...sel.crop } : { t: 0, b: 0, l: 0, r: 0 } }; return; }
      if (h) { pointerState.mode = 'resize'; pointerState.handle = h; pointerState.startCanvasPt = pt; pointerState.origLayer = { ...sel, crop: sel.crop ? { ...sel.crop } : { t: 0, b: 0, l: 0, r: 0 } }; return; }
    }

    const hit = hitTestLayers(pt);
    if (hit) {
      const now = Date.now();
      const isDoubleTap = (now - pointerState.lastTapTime < 350 && pointerState.lastTapId === hit.id);
      pointerState.lastTapTime = now; pointerState.lastTapId = hit.id;
      state.selectedId = hit.id;
      if (isDoubleTap && hit.type === 'text' && !hit.locked) { openInlineTextEditor(hit, e.clientX, e.clientY); renderAll(); return; }
      if (e.shiftKey) { if (state.selectedIds.includes(hit.id)) state.selectedIds = state.selectedIds.filter(x => x !== hit.id); else state.selectedIds.push(hit.id); } else { state.selectedIds = [hit.id]; }
      if (!hit.locked) { pointerState.mode = 'drag'; pointerState.startCanvasPt = pt; pointerState.origLayer = { ...hit }; pointerState.groupPeers = hit.groupId ? state.layers.filter(x => x.groupId === hit.groupId && x.id !== hit.id && !x.locked).map(x => ({ ref: x, x: x.x, y: x.y })) : []; }
      const panelVisible = !document.getElementById('appShell')?.classList.contains('v20-hide-panel');
      if (window.innerWidth > 900 && panelVisible) {
        const targetTab = hit.type === 'text' ? 'text' : (hit.type === 'image' ? 'photo' : ((hit.type === 'shape' || hit.type === 'icon' || hit.type === 'polygon') ? 'shapes' : null));
        if (targetTab && state.activeTab !== targetTab) setActiveTab(targetTab, false);
        else renderInspectorPanel();
      }
      renderCanvas();
    } else {
      state.selectedId = null;
      renderAll();
    }
  });

  canvasEl.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointerState.mode === 'pinch' && activePointers.size === 2 && pinchOrigLayer) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const factor = Math.max(0.25, Math.min(3.5, dist / Math.max(10, pinchStartDist)));
      const sel = getSelectedLayer();
      if (sel) {
        sel.w = Math.max(30, Math.round(pinchOrigLayer.w * factor));
        sel.h = Math.max(24, Math.round(pinchOrigLayer.h * factor));
        if (sel.type === 'text') sel.fontSize = Math.max(14, Math.min(340, Math.round(pinchOrigLayer.fontSize * factor)));
        renderCanvas();
      }
      return;
    }

    const pt = clientToCanvas(e.clientX, e.clientY);
    if (pointerState.mode === 'pen-drag' && state.penPoints[pointerState.penIdx]) {
      const p = state.penPoints[pointerState.penIdx];
      const dx = pt.x - p.x, dy = pt.y - p.y;
      if (Math.hypot(dx, dy) > 4) { p.outX = pt.x; p.outY = pt.y; p.inX = p.x - dx; p.inY = p.y - dy; }
      renderCanvas(); return;
    }
    if (pointerState.mode === 'node-drag') {
      const selN = getSelectedLayer();
      if (selN && selN.type === 'polygon' && selN.points[pointerState.nodeIdx]) {
        const local = toLocalCoords(pt, selN);
        const sx = selN.w / Math.max(1, selN.origW), sy = selN.h / Math.max(1, selN.origH);
        const lx = local.x / Math.max(0.01, sx), ly = local.y / Math.max(0.01, sy);
        const p = selN.points[pointerState.nodeIdx];
        if (pointerState.nodePart === 'anchor') {
          const ddx = lx - p.x, ddy = ly - p.y;
          p.x = lx; p.y = ly;
          if (p.inX !== undefined) { p.inX += ddx; p.inY += ddy; }
          if (p.outX !== undefined) { p.outX += ddx; p.outY += ddy; }
        } else if (pointerState.nodePart === 'in') { p.inX = lx; p.inY = ly; }
        else if (pointerState.nodePart === 'out') { p.outX = lx; p.outY = ly; }
        renderCanvas();
      }
      return;
    }
    if (handlePsPointerMove(e, pt)) return;
    if (pointerState.mode === 'liquify') {
      const selL = getSelectedLayer();
      if (selL && selL.type === 'image' && pointerState.lastLiqPt) {
        const dx = pt.x - pointerState.lastLiqPt.x, dy = pt.y - pointerState.lastLiqPt.y;
        if (Math.hypot(dx, dy) > 8) { applyLiquifyPush(selL, pointerState.lastLiqPt, pt); pointerState.lastLiqPt = pt; }
      }
      return;
    }
    if (pointerState.mode === 'erase') {
      continueRealBitmapErase(pt);
      return;
    }
    if (pointerState.mode === 'draw' && pointerState.activePath) {
      pointerState.activePath.rawPoints.push({ x: pt.x, y: pt.y });
      renderCanvas();
      ctx.save(); ctx.strokeStyle = state.brushColor; ctx.lineWidth = state.brushSize; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); pointerState.activePath.rawPoints.forEach((p, idx) => { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke(); ctx.restore();
      return;
    }

    const sel = getSelectedLayer();
    if (!pointerState.mode) {
      // Dynamic desktop hover cursor feedback for handles & layers
      if (state.toolMode === 'select' && sel && !sel.locked) {
        const hh = hitTestHandles(pt, sel);
        if (hh === 'rotate') canvasEl.style.cursor = 'grab';
        else if (hh) {
          const baseAng = { e: 0, se: 45, s: 90, sw: 135, w: 180, nw: 225, n: 270, ne: 315 }[hh] || 0;
          const a = ((baseAng + (sel.rotation || 0)) % 180 + 180) % 180;
          if (a < 22.5 || a >= 157.5) canvasEl.style.cursor = 'ew-resize';
          else if (a < 67.5) canvasEl.style.cursor = 'nwse-resize';
          else if (a < 112.5) canvasEl.style.cursor = 'ns-resize';
          else canvasEl.style.cursor = 'nesw-resize';
        } else {
          const hitL = hitTestLayers(pt);
          canvasEl.style.cursor = hitL ? (state.cropEditLayerId === hitL.id ? 'grab' : 'move') : 'default';
        }
      }
      return;
    }
    if (!sel) return;

    if (pointerState.mode === 'drag') {
      // In Crop Mode on an already-cropped photo, dragging inside pans the photo inside the crop frame!
      if (sel.type === 'image' && state.cropEditLayerId === sel.id && pointerState.origLayer) {
        const oc = pointerState.origLayer.crop || { t: 0, b: 0, l: 0, r: 0 };
        const hasCrop = (oc.t || 0) > 0.001 || (oc.b || 0) > 0.001 || (oc.l || 0) > 0.001 || (oc.r || 0) > 0.001;
        if (hasCrop) {
          const dlx = toLocalCoords(pt, pointerState.origLayer).x - toLocalCoords(pointerState.startCanvasPt, pointerState.origLayer).x;
          const dly = toLocalCoords(pt, pointerState.origLayer).y - toLocalCoords(pointerState.startCanvasPt, pointerState.origLayer).y;
          const visW = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
          const visH = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
          const fullW = pointerState.origLayer.w / visW;
          const fullH = pointerState.origLayer.h / visH;
          const signX = sel.flipH ? 1 : -1;
          const signY = sel.flipV ? 1 : -1;
          const panX = Math.max(-(oc.l || 0), Math.min(oc.r || 0, (dlx * signX) / Math.max(1, fullW)));
          const panY = Math.max(-(oc.t || 0), Math.min(oc.b || 0, (dly * signY) / Math.max(1, fullH)));
          sel.crop = {
            t: Math.max(0, (oc.t || 0) + panY),
            b: Math.max(0, (oc.b || 0) - panY),
            l: Math.max(0, (oc.l || 0) + panX),
            r: Math.max(0, (oc.r || 0) - panX)
          };
          renderCanvas();
          return;
        }
      }
      const dx = pt.x - pointerState.startCanvasPt.x, dy = pt.y - pointerState.startCanvasPt.y;
      let nx = pointerState.origLayer.x + dx, ny = pointerState.origLayer.y + dy;
      state.snapGuides = { x: null, y: null };
      if (state.snapEnabled) {
        const cx = state.canvas.width / 2, cy = state.canvas.height / 2;
        if (Math.abs(nx - cx) < 14) { nx = cx; state.snapGuides.x = cx; }
        if (Math.abs(ny - cy) < 14) { ny = cy; state.snapGuides.y = cy; }
      }
      const moveDx = Math.round(nx) - pointerState.origLayer.x, moveDy = Math.round(ny) - pointerState.origLayer.y;
      sel.x = Math.round(nx); sel.y = Math.round(ny);
      if (pointerState.groupPeers?.length) { pointerState.groupPeers.forEach(gp => { gp.ref.x = gp.x + moveDx; gp.ref.y = gp.y + moveDy; }); }
      state.lastDupDelta = { dx: sel.x - pointerState.origLayer.x || 30, dy: sel.y - pointerState.origLayer.y || 30, drot: 0 };
      renderCanvas();
    } else if (pointerState.mode === 'rotate') {
      let deg = Math.round(Math.atan2(pt.y - sel.y, pt.x - sel.x) * (180 / Math.PI) + 90);
      if (state.snapEnabled) { for (const s of [0, 45, 90, 135, 180, -45, -90, -135, -180]) { if (Math.abs(deg - s) <= 4) { deg = s; break; } } }
      sel.rotation = deg; renderCanvas();
    } else if (pointerState.mode === 'resize') {
      const orig = pointerState.origLayer;
      const dlx = toLocalCoords(pt, orig).x - toLocalCoords(pointerState.startCanvasPt, orig).x;
      const dly = toLocalCoords(pt, orig).y - toLocalCoords(pointerState.startCanvasPt, orig).y;
      const h = pointerState.handle;
      const rad = ((orig.rotation || 0) * Math.PI) / 180;
      const cosR = Math.cos(rad), sinR = Math.sin(rad);
      const isSingleEdge = (h.length === 1);

      // TRUE VISUAL CROP MODE (supports all 4 edges + 4 corners, flipH/flipV safe, optional aspect ratio lock!)
      if (sel.type === 'image' && state.cropEditLayerId === sel.id) {
        const oc = orig.crop ? { ...orig.crop } : { t: 0, b: 0, l: 0, r: 0 };
        const visWFrac = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
        const visHFrac = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
        const fullW = orig.w / visWFrac;
        const fullH = orig.h / visHFrac;
        let nt = oc.t || 0, nb = oc.b || 0, nl = oc.l || 0, nr = oc.r || 0;
        let newW = orig.w, newH = orig.h;
        let shiftLocalX = 0, shiftLocalY = 0;

        // Visual edge -> image edge mapping (handles flipped photos accurately!)
        const minWFrac = Math.max(0.05, 30 / Math.max(1, fullW));
        const minHFrac = Math.max(0.05, 24 / Math.max(1, fullH));

        // Optional locked aspect ratio on corner drag
        let effDlx = dlx, effDly = dly;
        if (state.cropAspectRatio && h.length === 2) {
          const ar = state.cropAspectRatio;
          const candW = h.includes('e') ? orig.w + dlx : orig.w - dlx;
          const candH = h.includes('s') ? orig.h + dly : orig.h - dly;
          if (Math.abs(dlx) >= Math.abs(dly)) {
            const targetH = candW / ar;
            effDly = h.includes('s') ? (targetH - orig.h) : (orig.h - targetH);
          } else {
            const targetW = candH * ar;
            effDlx = h.includes('e') ? (targetW - orig.w) : (orig.w - targetW);
          }
        }

        if (h.includes('n')) {
          if (!sel.flipV) {
            const maxT = 1 - nb - minHFrac;
            nt = Math.max(0, Math.min(maxT, (oc.t || 0) + effDly / Math.max(1, fullH)));
            const trimmedPx = (nt - (oc.t || 0)) * fullH;
            newH = Math.max(24, orig.h - trimmedPx);
            shiftLocalY = (orig.h - newH) / 2;
          } else {
            const maxB = 1 - nt - minHFrac;
            nb = Math.max(0, Math.min(maxB, (oc.b || 0) + effDly / Math.max(1, fullH)));
            const trimmedPx = (nb - (oc.b || 0)) * fullH;
            newH = Math.max(24, orig.h - trimmedPx);
            shiftLocalY = (orig.h - newH) / 2;
          }
        }
        if (h.includes('s')) {
          if (!sel.flipV) {
            const maxB = 1 - nt - minHFrac;
            nb = Math.max(0, Math.min(maxB, (oc.b || 0) - effDly / Math.max(1, fullH)));
            const trimmedPx = (nb - (oc.b || 0)) * fullH;
            newH = Math.max(24, orig.h - trimmedPx);
            shiftLocalY = -(orig.h - newH) / 2;
          } else {
            const maxT = 1 - nb - minHFrac;
            nt = Math.max(0, Math.min(maxT, (oc.t || 0) - effDly / Math.max(1, fullH)));
            const trimmedPx = (nt - (oc.t || 0)) * fullH;
            newH = Math.max(24, orig.h - trimmedPx);
            shiftLocalY = -(orig.h - newH) / 2;
          }
        }
        if (h.includes('w')) {
          if (!sel.flipH) {
            const maxL = 1 - nr - minWFrac;
            nl = Math.max(0, Math.min(maxL, (oc.l || 0) + effDlx / Math.max(1, fullW)));
            const trimmedPx = (nl - (oc.l || 0)) * fullW;
            newW = Math.max(30, orig.w - trimmedPx);
            shiftLocalX = (orig.w - newW) / 2;
          } else {
            const maxR = 1 - nl - minWFrac;
            nr = Math.max(0, Math.min(maxR, (oc.r || 0) + effDlx / Math.max(1, fullW)));
            const trimmedPx = (nr - (oc.r || 0)) * fullW;
            newW = Math.max(30, orig.w - trimmedPx);
            shiftLocalX = (orig.w - newW) / 2;
          }
        }
        if (h.includes('e')) {
          if (!sel.flipH) {
            const maxR = 1 - nl - minWFrac;
            nr = Math.max(0, Math.min(maxR, (oc.r || 0) - effDlx / Math.max(1, fullW)));
            const trimmedPx = (nr - (oc.r || 0)) * fullW;
            newW = Math.max(30, orig.w - trimmedPx);
            shiftLocalX = -(orig.w - newW) / 2;
          } else {
            const maxL = 1 - nr - minWFrac;
            nl = Math.max(0, Math.min(maxL, (oc.l || 0) - effDlx / Math.max(1, fullW)));
            const trimmedPx = (nl - (oc.l || 0)) * fullW;
            newW = Math.max(30, orig.w - trimmedPx);
            shiftLocalX = -(orig.w - newW) / 2;
          }
        }
        sel.crop = { t: nt, b: nb, l: nl, r: nr };
        sel.w = Math.round(newW);
        sel.h = Math.round(newH);
        sel.x = Math.round(orig.x + shiftLocalX * cosR - shiftLocalY * sinR);
        sel.y = Math.round(orig.y + shiftLocalX * sinR + shiftLocalY * cosR);
        renderCanvas();
      } else {
        // ANCHORED RESIZE & FREE EDGE STRETCH/EXTEND (Opposite edge stays 100% locked!)
        let nw = orig.w, nh = orig.h;
        if (h.includes('e')) nw = Math.max(30, orig.w + dlx);
        if (h.includes('w')) nw = Math.max(30, orig.w - dlx);
        if (h.includes('s')) nh = Math.max(24, orig.h + dly);
        if (h.includes('n')) nh = Math.max(24, orig.h - dly);

        // Dual-axis proportional corner scaling (Hold Shift to invert lock!)
        if (h.length === 2) {
          const isProportional = (sel.type === 'image' || sel.type === 'icon') ? !e.shiftKey : e.shiftKey;
          if (isProportional) {
            const aspect = orig.w / Math.max(1, orig.h);
            if (Math.abs((nw - orig.w) / Math.max(1, orig.w)) >= Math.abs((nh - orig.h) / Math.max(1, orig.h))) {
              nh = Math.max(24, nw / aspect);
              nw = nh * aspect;
            } else {
              nw = Math.max(30, nh * aspect);
              nh = nw / aspect;
            }
          }
        }
        const dw = nw - orig.w, dh = nh - orig.h;
        let shiftLocalX = 0, shiftLocalY = 0;
        if (h.includes('e')) shiftLocalX = dw / 2;
        else if (h.includes('w')) shiftLocalX = -dw / 2;
        if (h.includes('s')) shiftLocalY = dh / 2;
        else if (h.includes('n')) shiftLocalY = -dh / 2;
        sel.w = Math.round(nw); sel.h = Math.round(nh);
        sel.x = Math.round(orig.x + shiftLocalX * cosR - shiftLocalY * sinR);
        sel.y = Math.round(orig.y + shiftLocalX * sinR + shiftLocalY * cosR);
        if (sel.type === 'text' && h.length === 2) sel.fontSize = Math.max(14, Math.min(340, Math.round(orig.fontSize * (nw / Math.max(1, orig.w)))));
        renderCanvas();
      }
    }
  });

  function finishPointer(e) {
    activePointers.delete(e.pointerId);
    if (pointerState.mode === 'pinch') {
      if (activePointers.size < 2) { pointerState.mode = null; pinchOrigLayer = null; pushHistory(); renderAll(); }
      return;
    }
    if (pointerState.mode === 'draw' && pointerState.activePath) {
      const pts = pointerState.activePath.rawPoints;
      if (pts.length >= 2) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        pts.forEach(p => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
        const w = Math.max(16, maxX - minX), h = Math.max(16, maxY - minY);
        const cx = minX + w / 2, cy = minY + h / 2;
        const layer = {
          id: uid('path'), type: 'path', name: state.lang === 'ar' ? 'رسم حر' : 'Brush Stroke',
          x: Math.round(cx), y: Math.round(cy), w: Math.round(w), h: Math.round(h),
          origW: w, origH: h, points: pts.map(p => ({ x: p.x - cx, y: p.y - cy })),
          color: state.brushColor, strokeWidth: state.brushSize,
          rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false
        };
        state.layers.push(layer); state.selectedId = layer.id; pushHistory();
      }
      pointerState.activePath = null; pointerState.mode = null; renderAll(); return;
    }
    if (pointerState.mode === 'erase') { finishRealBitmapErase(); return; }
    if (handlePsPointerUp(e)) return;
    if (pointerState.mode === 'pen-drag') { pointerState.mode = null; renderCanvas(); return; }
    if (pointerState.mode) { state.snapGuides = { x: null, y: null }; pointerState.mode = null; pointerState.groupPeers = []; pushHistory(); renderAll(); }
  }

  canvasEl.addEventListener('pointerup', finishPointer);
  canvasEl.addEventListener('pointercancel', finishPointer);
  window.addEventListener('pointerup', (e) => {
    activePointers.delete(e.pointerId);
    if (pointerState.mode) finishPointer(e);
  });

  /* Inline Text Editor */
  const inlineEditor = document.getElementById('inlineTextEditor');
  const inlineArea = document.getElementById('inlineTextArea');
  let editingTextLayerId = null;

  function openInlineTextEditor(layer, clientX, clientY) {
    editingTextLayerId = layer.id;
    inlineArea.value = layer.text;
    inlineEditor.style.left = `${Math.max(10, Math.min(window.innerWidth - 310, clientX - 150))}px`;
    inlineEditor.style.top = `${Math.max(64, Math.min(window.innerHeight - 170, clientY - 40))}px`;
    inlineEditor.classList.add('open'); inlineArea.focus();
  }
  function closeInlineTextEditor() {
    if (!inlineEditor.classList.contains('open')) return;
    inlineEditor.classList.remove('open'); editingTextLayerId = null; pushHistory(); renderInspectorPanel();
  }
  inlineArea.addEventListener('input', () => {
    const l = state.layers.find(item => item.id === editingTextLayerId);
    if (l) { l.text = inlineArea.value; l.name = inlineArea.value.slice(0, 22) || 'Text'; renderCanvas(); }
  });
  document.getElementById('btnInlineTextDone').addEventListener('click', closeInlineTextEditor);

  const dropOverlay = document.getElementById('dropOverlay');
  viewportEl.addEventListener('dragover', (e) => { e.preventDefault(); dropOverlay.classList.add('visible'); });
  viewportEl.addEventListener('dragleave', () => dropOverlay.classList.remove('visible'));
  viewportEl.addEventListener('drop', (e) => {
    e.preventDefault(); dropOverlay.classList.remove('visible');
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleImageFile(file);
  });

  /* ============================================================================
     8. LAYER HELPERS
  ============================================================================ */
  function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = ev.target.result;
      const img = new Image();
      img.onload = () => {
        const assetId = registerImageAsset(src);
        imageCache.set(src, img);
        const maxDim = Math.min(state.canvas.width, state.canvas.height) * 0.82;
        const ratio = img.naturalWidth / img.naturalHeight;
        let w = maxDim, h = maxDim;
        if (ratio >= 1) h = maxDim / ratio; else w = maxDim * ratio;
        const layer = {
          id: uid('img'), type: 'image', name: file.name.replace(/\.[^.]+$/, '') || 'Photo',
          assetId, origAssetId: assetId, x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
          w: Math.round(w), h: Math.round(h), rotation: 0, opacity: 1,
          exposure: 0, brightness: 100, contrast: 100, saturation: 100,
          warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0,
          radius: 0, mask: 'rect', photoZoom: 100, healSpots: [],
          cutoutEnabled: false, cutoutColor: '#FFFFFF', cutoutTol: 36,
          flipH: false, flipV: false, filterId: 'none',
          blendMode: 'source-over', visible: true, locked: false
        };
        state.layers.push(layer); state.selectedId = layer.id; pushHistory();
        switchStudio('pixel', window.innerWidth <= 900);
        renderAll();
        showToast(state.lang === 'ar' ? 'تمت إضافة الصورة لاستوديو الصور' : 'Photo added to Pixel Studio');
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  }

  function addTextLayer(preset = 'heading', customText = null) {
    const isAr = state.lang === 'ar';
    const cfg = preset === 'heading'
      ? { text: customText || (isAr ? 'عنوان رئيسي جديد' : 'New Headline'), size: 84, weight: '800', w: 800, h: 130, bgPill: false }
      : preset === 'sub'
      ? { text: customText || (isAr ? 'نص فرعي أنيق ومختصر' : 'Clean editorial subtitle'), size: 36, weight: '500', w: 700, h: 76, bgPill: false }
      : { text: customText || (isAr ? 'عرض خاص' : 'NEW RELEASE'), size: 30, weight: '700', w: 340, h: 74, bgPill: true };
    const isLightBg = state.canvas.bgType === 'solid' && isColorLight(state.canvas.bgColor);
    const layer = makeBaseText({
      name: cfg.text.slice(0, 22), text: cfg.text,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: cfg.w, h: cfg.h, fontSize: cfg.size, fontWeight: cfg.weight,
      fontFamily: isAr ? FONT_FAMILIES[1].value : FONT_FAMILIES[0].value,
      color: cfg.bgPill ? '#FFFFFF' : (isLightBg ? '#1D1D1F' : '#FFFFFF'), bgPill: cfg.bgPill
    });
    state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
    return layer;
  }

  function addShapeLayer(shapeType, customColor = '#0A84FF') {
    const dims = shapeType === 'line' ? { w: 460, h: 10, r: 5 }
      : shapeType === 'badge' ? { w: 360, h: 90, r: 45 }
      : shapeType === 'glass' ? { w: 560, h: 360, r: 32 }
      : shapeType === 'arrow' ? { w: 300, h: 140, r: 0 }
      : { w: 280, h: 280, r: shapeType === 'rect' ? 28 : 0 };
    const layer = makeBaseShape({
      shape: shapeType, name: shapeType.charAt(0).toUpperCase() + shapeType.slice(1),
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: dims.w, h: dims.h, fill: customColor, radius: dims.r
    });
    state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
    return layer;
  }

  function addIconLayer(iconId, color = '#D4AF37') {
    const ic = VECTOR_ICONS.find(x => x.id === iconId) || VECTOR_ICONS[0];
    const layer = {
      id: uid('icon'), type: 'icon', iconId: ic.id, name: `Icon: ${ic.label}`,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: 160, h: 160, rotation: 0, opacity: 1, fill: color, stroke: '#FFFFFF', strokeWidth: 0, shadow: false,
      blendMode: 'source-over', visible: true, locked: false
    };
    state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
    return layer;
  }

  function isColorLight(hex) {
    if (!hex || !hex.startsWith('#') || hex.length < 7) return false;
    return (parseInt(hex.slice(1,3),16)*299 + parseInt(hex.slice(3,5),16)*587 + parseInt(hex.slice(5,7),16)*114)/1000 > 165;
  }

  function duplicateLayer(id) {
    const idx = state.layers.findIndex(l => l.id === id);
    if (idx < 0) return;
    const copy = JSON.parse(JSON.stringify(state.layers[idx]));
    copy.id = uid(copy.type);
    copy.x += state.lastDupDelta.dx || 30;
    copy.y += state.lastDupDelta.dy || 30;
    copy.name = `${copy.name} Copy`;
    state.layers.splice(idx + 1, 0, copy);
    state.selectedId = copy.id;
    pushHistory(); renderAll();
  }

  function deleteLayer(id) {
    const idx = state.layers.findIndex(l => l.id === id);
    if (idx < 0) return;
    state.layers.splice(idx, 1);
    if (state.selectedId === id) state.selectedId = state.layers.length ? state.layers[state.layers.length - 1].id : null;
    pushHistory(); renderAll();
  }

  function moveLayerOrder(id, dir) {
    const idx = state.layers.findIndex(l => l.id === id);
    if (idx < 0) return;
    const target = idx + dir;
    if (target < 0 || target >= state.layers.length) return;
    const [item] = state.layers.splice(idx, 1);
    state.layers.splice(target, 0, item);
    pushHistory(); renderAll();
  }

  function resizeCanvasPreservingCenter(newW, newH) {
    const sx = newW / state.canvas.width, sy = newH / state.canvas.height;
    state.canvas.width = Math.max(200, Math.min(4096, Math.round(newW)));
    state.canvas.height = Math.max(200, Math.min(4096, Math.round(newH)));
    state.layers.forEach(l => { l.x = Math.round(l.x * sx); l.y = Math.round(l.y * sy); });
    fitCanvasToViewport(); pushHistory(); renderAll();
  }

  /* ============================================================================
     9. STUDIO SWITCHER & INSPECTOR PANELS
  ============================================================================ */
  const panelBody = document.getElementById('panelBody');
  const panelTitle = document.getElementById('panelTitle');
  const inspectorPanel = document.getElementById('inspectorPanel');

  function switchStudio(studio, openPanel = true) {
    state.studio = studio;
    // Cleanly reset any active transient pointer/tool state before switching modes
    pointerState.mode = null;
    pointerState.activePath = null;
    state.editingNodes = false;
    state.gradDrag = null;
    document.getElementById('eyedropperLoupe')?.classList.remove('show');
    if (typeof closeInlineTextEditor === 'function') closeInlineTextEditor();

    document.querySelectorAll('.studio-pill').forEach(b => b.classList.toggle('active', b.dataset.studio === studio));
    if (studio === 'pixel') {
      state.photoSubTab = 'tools';
      setActiveTab('photo', openPanel, true);
    } else if (studio === 'vector') {
      setActiveTab('shapes', openPanel, true);
    } else if (studio === 'lightroom') {
      const hasImg = state.layers.some(l => l.type === 'image');
      if (!hasImg && typeof loadDemoStudioPhoto === 'function') loadDemoStudioPhoto('light');
      else {
        const imgL = [...state.layers].reverse().find(l => l.type === 'image');
        if (imgL) state.selectedId = imgL.id;
      }
      state.photoSubTab = 'light';
      setActiveTab('photo', openPanel, true);
    } else {
      setActiveTab('canvas', openPanel, true);
    }
    if (typeof syncNUMOTIXToolbarUi === 'function') syncNUMOTIXToolbarUi();
  }

  function setToolMode(mode) {
    // Always cleanly release any previous transient interaction so modes never jam!
    pointerState.mode = null;
    pointerState.activePath = null;
    state.gradDrag = null;
    if (mode !== 'pen') state.penPoints = [];
    if (mode !== 'poly-lasso') state.polyLassoPts = [];
    if (mode !== 'eyedropper') document.getElementById('eyedropperLoupe')?.classList.remove('show');
    if (mode !== 'select') state.editingNodes = false;
    if (typeof closeInlineTextEditor === 'function') closeInlineTextEditor();

    state.toolMode = mode;
    canvasEl.style.cursor = mode === 'select' ? 'default' : (mode === 'hand' ? 'grab' : (mode === 'zoom' ? 'zoom-in' : 'crosshair'));
    if (typeof updatePsToolUi === 'function') updatePsToolUi();
    if (typeof syncNUMOTIXToolbarUi === 'function') syncNUMOTIXToolbarUi();
    renderAll();
  }

  function setActiveTab(tab, openMobileSheet = false, preserveStudio = false) {
    state.activeTab = tab;
    document.getElementById('eyedropperLoupe')?.classList.remove('show');
    if (tab !== 'draw' && tab !== 'photo') {
      state.toolMode = 'select';
      state.penPoints = [];
      canvasEl.style.cursor = 'default';
    }
    if (!preserveStudio) {
      if (tab === 'photo' && state.studio !== 'lightroom') state.studio = 'pixel';
      else if (tab === 'shapes' || tab === 'draw') state.studio = 'vector';
    }
    document.querySelectorAll('.studio-pill').forEach(b => b.classList.toggle('active', b.dataset.studio === state.studio));
    document.querySelectorAll('.rail-btn, .dock-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    if (openMobileSheet) {
      document.getElementById('appShell').classList.remove('v20-hide-panel');
      const bp = document.getElementById('btnTogglePanel');
      if (bp) bp.classList.add('active');
      if (window.innerWidth <= 900) inspectorPanel.classList.add('mobile-open');
      setTimeout(() => { fitCanvasToViewport(); renderCanvas(); }, 40);
    }
    renderInspectorPanel();
    renderCanvas();
  }

  function renderInspectorPanel() {
    const titles = {
      canvas: t('panelCanvas'), photo: t('panelPhoto'), text: t('panelText'),
      shapes: t('panelShapes'), draw: t('panelDraw'), brand: t('panelBrand'),
      layers: t('panelLayers'), templates: t('panelTemplates')
    };
    panelTitle.textContent = titles[state.activeTab] || '';
    panelBody.innerHTML = '';

    if (state.activeTab === 'canvas') renderCanvasTab();
    else if (state.activeTab === 'photo') renderPhotoTab();
    else if (state.activeTab === 'text') renderTextTab();
    else if (state.activeTab === 'shapes') renderShapesTab();
    else if (state.activeTab === 'draw') renderDrawTab();
    else if (state.activeTab === 'brand') renderBrandTab();
    else if (state.activeTab === 'layers') renderLayersTab();
    else if (state.activeTab === 'templates') renderTemplatesTab();
  }

  function renderCanvasTab() {
    const presetsHtml = SIZE_PRESETS.map(p => {
      const active = state.canvas.width === p.w && state.canvas.height === p.h ? 'active' : '';
      return `<button class="card-btn ${active}" data-preset-size="${p.w}x${p.h}">
        <span style="font-weight:700;font-size:12px">${state.lang === 'ar' ? p.ar : p.name}</span>
        <span class="sub">${p.ratio} · ${p.w}×${p.h}</span>
      </button>`;
    }).join('');

    const solidHtml = SOLID_SWATCHES.map(c => `<button class="swatch" style="background:${c}" data-bg-solid="${c}" aria-label="${c}"></button>`).join('');
    const gradHtml = GRADIENT_PRESETS.map((g, i) => `<button class="grad-swatch" data-bg-grad="${i}" style="background:linear-gradient(${g.angle}deg,${g.c1},${g.c2})"><span>${g.name}</span></button>`).join('');

    panelBody.innerHTML = `
      <div>
        <div class="section-label">${t('sizePresets')}</div>
        <div class="grid-2">${presetsHtml}</div>
      </div>

      <div class="context-card">
        <div class="field-inline">
          <span class="section-label" style="margin:0">${t('customSize')}</span>
          <button class="mini-btn" id="btnSwapOrientation" title="Swap Portrait / Landscape">${state.lang === 'ar' ? 'قلب الاتجاه ⇄' : 'Flip ⇄'}</button>
        </div>
        <div class="grid-2">
          <input type="number" id="inpCustomW" class="input-ctrl" value="${formatUnitVal(state.canvas.width)}" step="any" min="1" max="4096">
          <input type="number" id="inpCustomH" class="input-ctrl" value="${formatUnitVal(state.canvas.height)}" step="any" min="1" max="4096">
        </div>
        <div class="grid-2">
          <select id="selDocUnit" class="select-ctrl">
            <option value="px" ${state.docUnit === 'px' ? 'selected' : ''}>Pixels (px)</option>
            <option value="cm" ${state.docUnit === 'cm' ? 'selected' : ''}>Centimeters (cm)</option>
            <option value="mm" ${state.docUnit === 'mm' ? 'selected' : ''}>Millimeters (mm)</option>
            <option value="in" ${state.docUnit === 'in' ? 'selected' : ''}>Inches (in)</option>
          </select>
          <select id="selDocDpi" class="select-ctrl">
            <option value="72" ${state.docDpi === 72 ? 'selected' : ''}>72 ppi (Web)</option>
            <option value="150" ${state.docDpi === 150 ? 'selected' : ''}>150 ppi (Banner)</option>
            <option value="300" ${state.docDpi === 300 ? 'selected' : ''}>300 ppi (Print)</option>
          </select>
        </div>
        <div id="docPxReadout" style="font-size:10.5px;color:var(--text-muted);text-align:center">${state.canvas.width} × ${state.canvas.height} px · ${state.docDpi} ppi</div>
        <button class="action-btn" id="btnApplyCustomSize">${t('applySize')}</button>
      </div>

      <div class="context-card">
        <div class="section-label" style="margin:0">${t('bgStyle')}</div>
        <div class="seg-control">
          <button class="seg-btn ${state.canvas.bgType === 'solid' ? 'active' : ''}" data-bg-mode="solid">${t('solid')}</button>
          <button class="seg-btn ${state.canvas.bgType === 'gradient' ? 'active' : ''}" data-bg-mode="gradient">${t('gradient')}</button>
          <button class="seg-btn ${state.canvas.bgType === 'transparent' ? 'active' : ''}" data-bg-mode="transparent">${t('transparent')}</button>
        </div>
        ${state.canvas.bgType === 'solid' ? `
          <div class="field-inline"><span class="field-label">${t('color')}</span><input type="color" id="inpBgColor1" value="${state.canvas.bgColor}"></div>
          <div class="swatches">${solidHtml}</div>
        ` : ''}
        ${state.canvas.bgType === 'gradient' ? `
          <div class="field-inline">
            <span class="field-label">${t('color1')} / ${t('color2')}</span>
            <div style="display:flex;gap:8px"><input type="color" id="inpBgColor1" value="${state.canvas.bgColor}"><input type="color" id="inpBgColor2" value="${state.canvas.bgColor2}"></div>
          </div>
          ${rangeField('inpBgAngle', t('angle'), state.canvas.bgAngle, 0, 360, '°')}
          <div class="section-label" style="margin:2px 0 0">${t('curatedGradients')}</div>
          <div class="grid-2">${gradHtml}</div>
        ` : ''}
      </div>
    `;

    panelBody.querySelectorAll('[data-preset-size]').forEach(b => b.addEventListener('click', () => { const [w, h] = b.dataset.presetSize.split('x').map(Number); resizeCanvasPreservingCenter(w, h); }));
    document.getElementById('selDocUnit').addEventListener('change', (e) => {
      state.docUnit = e.target.value;
      document.getElementById('inpCustomW').value = formatUnitVal(state.canvas.width);
      document.getElementById('inpCustomH').value = formatUnitVal(state.canvas.height);
    });
    document.getElementById('selDocDpi').addEventListener('change', (e) => {
      state.docDpi = Number(e.target.value) || 72;
      document.getElementById('docPxReadout').textContent = `${state.canvas.width} × ${state.canvas.height} px · ${state.docDpi} ppi`;
    });
    document.getElementById('btnSwapOrientation').addEventListener('click', () => {
      resizeCanvasPreservingCenter(state.canvas.height, state.canvas.width);
      showToast(state.lang === 'ar' ? 'تم عكس اتجاه الصفحة' : 'Orientation flipped');
    });
    document.getElementById('btnApplyCustomSize').addEventListener('click', () => {
      const wPx = unitToPx(parseFloat(document.getElementById('inpCustomW').value) || 1080);
      const hPx = unitToPx(parseFloat(document.getElementById('inpCustomH').value) || 1080);
      resizeCanvasPreservingCenter(Math.max(200, Math.min(4096, wPx)), Math.max(200, Math.min(4096, hPx)));
    });
    panelBody.querySelectorAll('[data-bg-mode]').forEach(b => b.addEventListener('click', () => { state.canvas.bgType = b.dataset.bgMode; pushHistory(); renderAll(); }));
    const c1 = document.getElementById('inpBgColor1'); if (c1) { c1.addEventListener('input', () => { state.canvas.bgColor = c1.value; renderCanvas(); }); c1.addEventListener('change', pushHistory); }
    const c2 = document.getElementById('inpBgColor2'); if (c2) { c2.addEventListener('input', () => { state.canvas.bgColor2 = c2.value; renderCanvas(); }); c2.addEventListener('change', pushHistory); }
    bindRange('inpBgAngle', v => { state.canvas.bgAngle = v; }, '°');
    panelBody.querySelectorAll('[data-bg-solid]').forEach(b => b.addEventListener('click', () => { state.canvas.bgType = 'solid'; state.canvas.bgColor = b.dataset.bgSolid; pushHistory(); renderAll(); }));
    panelBody.querySelectorAll('[data-bg-grad]').forEach(b => b.addEventListener('click', () => {
      const g = GRADIENT_PRESETS[Number(b.dataset.bgGrad)];
      state.canvas.bgType = 'gradient'; state.canvas.bgColor = g.c1; state.canvas.bgColor2 = g.c2; state.canvas.bgAngle = g.angle;
      pushHistory(); renderAll();
    }));
  }

  function renderPhotoTab() {
    const sel = getSelectedLayer();
    const isPhoto = sel && sel.type === 'image';

    panelBody.innerHTML = `
      <div class="grid-2">
        <button class="action-btn primary" id="btnUploadPhotoPanel">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          <span>${state.lang === 'ar' ? 'رفع صورة' : 'Upload'}</span>
        </button>
        <button class="action-btn" id="btnLoadDemoPhoto">${state.lang === 'ar' ? 'صورة تجريبية' : 'Demo Photo'}</button>
      </div>

      ${!isPhoto ? `
        <div class="context-card">
          <div class="section-label" style="margin:0">${state.lang === 'ar' ? 'أدوات الصور الاحترافية (ارفع صورة أو اضغط صورة تجريبية)' : 'Pro Pixel Suite (Upload or Tap Demo Photo)'}</div>
          <div class="grid-2">
            <button class="mini-btn active" id="btnDemoBgRemove">${state.lang === 'ar' ? 'إزالة الخلفية AI' : 'AI Remove BG'}</button>
            <button class="mini-btn" id="btnDemoCurves">${state.lang === 'ar' ? 'RGB Curves & HSL' : 'Curves & HSL'}</button>
            <button class="mini-btn" id="btnDemoWand">${state.lang === 'ar' ? 'العصا السحرية W' : 'Magic Wand (W)'}</button>
            <button class="mini-btn" id="btnDemoLiquify">${state.lang === 'ar' ? 'تشكيل Liquify L' : 'Liquify Warp (L)'}</button>
          </div>
          <p style="margin:2px 0 0;color:var(--text-secondary);font-size:11.5px;line-height:1.5">${t('noPhotoSelected')}</p>
        </div>
      ` : `
        <div class="seg-control">
          <button class="seg-btn ${state.photoSubTab === 'filters' ? 'active' : ''}" data-psub="filters">${t('photoSubFilters')}</button>
          <button class="seg-btn ${state.photoSubTab === 'light' ? 'active' : ''}" data-psub="light">${t('photoSubLight')}</button>
          <button class="seg-btn ${state.photoSubTab === 'tools' ? 'active' : ''}" data-psub="tools">${t('photoSubTools')}</button>
        </div>

        ${state.photoSubTab === 'filters' ? `
          <div class="grid-2">
            ${PHOTO_FILTERS.map(f => `<button class="card-btn ${sel.filterId === f.id ? 'active' : ''}" data-photo-filter="${f.id}"><span style="font-size:11.5px;font-weight:700">${state.lang === 'ar' ? f.ar : f.name}</span></button>`).join('')}
          </div>
        ` : ''}

        ${state.photoSubTab === 'light' ? `
          <button class="action-btn primary" id="btnAutoEnhance">${state.lang === 'ar' ? 'تحسين تلقائي ذكي (Auto Tone)' : 'Auto Enhance (1-Tap LuminaLab)'}</button>
          <div class="context-card">
            ${rangeField('photoExp', t('exposure'), sel.exposure ?? 0, -50, 50, '')}
            ${rangeField('photoBright', t('brightness'), sel.brightness ?? 100, 20, 200, '%')}
            ${rangeField('photoContrast', t('contrast'), sel.contrast ?? 100, 20, 200, '%')}
            ${rangeField('photoHighlights', state.lang === 'ar' ? 'الإضاءة (Highlights)' : 'Highlights', sel.highlights ?? 0, -100, 100, '')}
            ${rangeField('photoShadows', state.lang === 'ar' ? 'الظلال (Shadows)' : 'Shadows', sel.shadows ?? 0, -100, 100, '')}
            ${rangeField('photoWhites', state.lang === 'ar' ? 'الأبيض (Whites)' : 'Whites', sel.whites ?? 0, -100, 100, '')}
            ${rangeField('photoBlacks', state.lang === 'ar' ? 'الأسود (Blacks)' : 'Blacks', sel.blacks ?? 0, -100, 100, '')}
            ${rangeField('photoClarity', state.lang === 'ar' ? 'الحدة والوضوح (Clarity)' : 'Clarity / Sharpen', sel.clarity ?? 0, -50, 100, '')}
            ${rangeField('photoSat', t('saturation'), sel.saturation ?? 100, 0, 200, '%')}
            ${rangeField('photoWarmth', t('warmth'), sel.warmth ?? 0, 0, 100, '%')}
            ${rangeField('photoHue', t('hue'), sel.hue ?? 0, -180, 180, '°')}
            ${rangeField('photoVignette', t('vignette'), sel.vignette ?? 0, 0, 100, '%')}
            ${rangeField('photoFade', t('fade'), sel.fade ?? 0, 0, 100, '%')}
            ${rangeField('photoGrain', state.lang === 'ar' ? 'تحبّب فيلم (Grain)' : 'Film Grain', sel.grain ?? 0, 0, 60, '')}
            ${rangeField('photoBlur', t('blur'), sel.blur ?? 0, 0, 20, 'px')}
            ${rangeField('photoOpacity', t('opacity'), Math.round((sel.opacity ?? 1) * 100), 10, 100, '%')}
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${state.lang === 'ar' ? 'منحنيات الألوان (RGB Curves)' : 'Tone Curves (RGB / R / G / B)'}</div>
            <div class="seg-control">
              ${['rgb', 'r', 'g', 'b'].map(ch => `<button class="seg-btn ${state.activeCurveChannel === ch ? 'active' : ''}" data-cch="${ch}">${ch.toUpperCase()}</button>`).join('')}
            </div>
            <div class="curve-box"><canvas id="curveCanvas" width="260" height="140"></canvas></div>
            ${rangeField('curveS', 'Shadows', sel.curves?.[state.activeCurveChannel]?.s ?? 0, -80, 80, '')}
            ${rangeField('curveM', 'Midtones', sel.curves?.[state.activeCurveChannel]?.m ?? 0, -80, 80, '')}
            ${rangeField('curveH', 'Highlights', sel.curves?.[state.activeCurveChannel]?.h ?? 0, -80, 80, '')}
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${state.lang === 'ar' ? 'تحكم HSL لكل لون لوحده' : 'Selective HSL Color Mixer'}</div>
            <div class="hsl-pill-row">
              ${[
                { id: 'red', c: '#FF453A' }, { id: 'orange', c: '#FF9F0A' }, { id: 'yellow', c: '#FFD60A' },
                { id: 'green', c: '#30D158' }, { id: 'blue', c: '#0A84FF' }, { id: 'purple', c: '#BF5AF2' }
              ].map(b => `<button class="hsl-pill ${state.activeHslBand === b.id ? 'active' : ''}" style="background:${b.c}" data-hsl-band="${b.id}" title="${b.id}"></button>`).join('')}
            </div>
            ${rangeField('hslH', 'Hue', sel.hsl?.[state.activeHslBand]?.h ?? 0, -60, 60, '°')}
            ${rangeField('hslS', 'Saturation', sel.hsl?.[state.activeHslBand]?.s ?? 0, -100, 100, '%')}
            ${rangeField('hslL', 'Luminance', sel.hsl?.[state.activeHslBand]?.l ?? 0, -100, 100, '%')}
          </div>
        ` : ''}

        ${state.photoSubTab === 'tools' ? `
          <div class="context-card">
            <div class="section-label" style="margin:0">${t('spotHealTitle')}</div>
            <button class="action-btn ${state.toolMode === 'heal' ? 'primary' : ''}" id="btnToggleHeal">
              ${state.toolMode === 'heal' ? t('spotHealOn') : t('spotHealOff')}
            </button>
            ${(sel.healSpots && sel.healSpots.length) ? `<button class="mini-btn" id="btnClearHeals">${t('clearHeals')} (${sel.healSpots.length})</button>` : ''}
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${t('shapeMask')}</div>
            <div class="grid-3">
              <button class="mini-btn ${(sel.mask || 'rect') === 'rect' ? 'active' : ''}" data-pmask="rect">${t('rect')}</button>
              <button class="mini-btn ${sel.mask === 'circle' ? 'active' : ''}" data-pmask="circle">${t('circle')}</button>
              <button class="mini-btn ${sel.mask === 'arch' ? 'active' : ''}" data-pmask="arch">Arch</button>
              <button class="mini-btn ${sel.mask === 'hex' ? 'active' : ''}" data-pmask="hex">Hex</button>
              <button class="mini-btn ${sel.mask === 'star' ? 'active' : ''}" data-pmask="star">Star</button>
              <button class="mini-btn ${sel.mask === 'heart' ? 'active' : ''}" data-pmask="heart">Heart</button>
            </div>
            <div class="grid-2" style="margin-top:4px">
              <button class="mini-btn ${state.toolMode === 'eraser' ? 'active' : ''}" id="btnToggleEraser">${state.lang === 'ar' ? 'ممحاة الصورة (E)' : 'Eraser Brush (E)'}</button>
              <button class="mini-btn ${state.toolMode === 'wand' ? 'active' : ''}" id="btnToggleWand">${state.lang === 'ar' ? 'العصا السحرية (W)' : 'Magic Wand (W)'}</button>
              <button class="mini-btn ${state.toolMode === 'liquify' ? 'active' : ''}" id="btnToggleLiquify">${state.lang === 'ar' ? 'تشكيل Liquify (L)' : 'Liquify Warp (L)'}</button>
              ${(sel.eraseStrokes?.length) ? `<button class="mini-btn" id="btnClearErase">${state.lang === 'ar' ? 'مسح الممحاة' : 'Reset Erase'}</button>` : '<span></span>'}
            </div>
            ${rangeField('photoRadius', t('cornerRadius'), sel.radius || 0, 0, Math.round(Math.min(sel.w, sel.h) / 2), 'px')}
            ${rangeField('photoZoom', t('photoZoom'), sel.photoZoom ?? 100, 100, 250, '%')}
            ${rangeField('photoRot', t('rotation'), sel.rotation || 0, -180, 180, '°')}
            <div class="section-label" style="margin:2px 0 0">${t('cropRatio')}</div>
            <div class="grid-4">
              <button class="mini-btn" data-crop-ratio="1">1:1</button>
              <button class="mini-btn" data-crop-ratio="0.8">4:5</button>
              <button class="mini-btn" data-crop-ratio="1.777">16:9</button>
              <button class="mini-btn" data-crop-ratio="0.5625">9:16</button>
            </div>
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${t('aiBgRemoveTitle')}</div>
            <button class="action-btn primary" id="btnAiBgRemove">${t('aiBgRemoveBtn')}</button>
            <div id="aiBgProgress" style="font-size:11px;color:var(--text-secondary);display:none"></div>
            ${sel.origAssetId && sel.origAssetId !== sel.assetId ? `<button class="mini-btn" id="btnAiBgRestore">${t('aiBgRestoreBtn')}</button>` : ''}
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${t('replaceBgTitle')}</div>
            <div class="bg-studio-grid">
              <button class="bg-studio-btn" data-rep-bg="white"><span class="bg-studio-swatch" style="background:#FFFFFF"></span><span>Studio White</span></button>
              <button class="bg-studio-btn" data-rep-bg="obsidian"><span class="bg-studio-swatch" style="background:linear-gradient(135deg,#0A0A0C,#2B220F)"></span><span>Obsidian</span></button>
              <button class="bg-studio-btn" data-rep-bg="cobalt"><span class="bg-studio-swatch" style="background:linear-gradient(135deg,#060A17,#143668)"></span><span>Midnight</span></button>
              <button class="bg-studio-btn" data-rep-bg="golden"><span class="bg-studio-swatch" style="background:linear-gradient(135deg,#2A0E1C,#C8562F)"></span><span>Golden</span></button>
              <button class="bg-studio-btn" data-rep-bg="blur-self"><span class="bg-studio-swatch" style="background:radial-gradient(circle,#5E5CE6,#141417)"></span><span>Blur Photo</span></button>
              <button class="bg-studio-btn" data-rep-bg="upload"><span class="bg-studio-swatch" style="background:var(--bg-hover)"></span><span>Upload BG</span></button>
            </div>
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${t('chromaCutout')}</div>
            <div class="field-inline">
              <span class="field-label">${t('cutoutColor')}</span>
              <div style="display:flex;gap:6px;align-items:center">
                <button class="swatch" style="background:#FFFFFF" data-cut-col="#FFFFFF" title="White"></button>
                <button class="swatch" style="background:#000000" data-cut-col="#000000" title="Black"></button>
                <button class="swatch" style="background:#00FF00" data-cut-col="#00FF00" title="Green"></button>
                <input type="color" id="inpCutoutColor" value="${sel.cutoutColor || '#FFFFFF'}">
              </div>
            </div>
            ${rangeField('inpCutoutTol', t('cutoutTol'), sel.cutoutTol ?? 36, 5, 90, '%')}
            <button class="action-btn ${sel.cutoutEnabled ? 'success' : ''}" id="btnToggleCutout">${sel.cutoutEnabled ? t('disableCutout') : t('enableCutout')}</button>
          </div>

          <div class="context-card">
            <div class="section-label" style="margin:0">${t('transform')}</div>
            <div class="grid-2">
              <button class="action-btn" id="btnPhotoFit">${t('fitCanvas')}</button>
              <button class="action-btn" id="btnPhotoRot90">${t('rot90')}</button>
              <button class="action-btn" id="btnPhotoFlipH">${t('flipH')}</button>
              <button class="action-btn" id="btnPhotoFlipV">${t('flipV')}</button>
            </div>
            <button class="action-btn danger" id="btnPhotoReset">${t('resetAdj')}</button>
          </div>
        ` : ''}
      `}
    `;

    document.getElementById('btnUploadPhotoPanel').addEventListener('click', () => document.getElementById('photoUploadInput').click());
    const bDemo = document.getElementById('btnLoadDemoPhoto'); if (bDemo) bDemo.addEventListener('click', () => loadDemoStudioPhoto());
    const bdBg = document.getElementById('btnDemoBgRemove'); if (bdBg) bdBg.addEventListener('click', () => loadDemoStudioPhoto('tools'));
    const bdCv = document.getElementById('btnDemoCurves'); if (bdCv) bdCv.addEventListener('click', () => loadDemoStudioPhoto('light'));
    const bdWd = document.getElementById('btnDemoWand'); if (bdWd) bdWd.addEventListener('click', () => loadDemoStudioPhoto('tools', 'wand'));
    const bdLq = document.getElementById('btnDemoLiquify'); if (bdLq) bdLq.addEventListener('click', () => loadDemoStudioPhoto('tools', 'liquify'));
    if (!isPhoto) return;

    panelBody.querySelectorAll('[data-psub]').forEach(b => b.addEventListener('click', () => { state.photoSubTab = b.dataset.psub; renderInspectorPanel(); }));
    panelBody.querySelectorAll('[data-photo-filter]').forEach(b => b.addEventListener('click', () => {
      const f = PHOTO_FILTERS.find(x => x.id === b.dataset.photoFilter);
      if (f) { Object.assign(sel, { filterId: f.id, exposure: f.exposure, brightness: f.brightness, contrast: f.contrast, saturation: f.saturation, warmth: f.warmth, hue: f.hue, blur: f.blur, vignette: f.vignette, fade: f.fade }); pushHistory(); renderAll(); }
    }));

    bindRange('photoExp', v => { sel.exposure = v; sel.filterId = 'custom'; }, '');
    bindRange('photoBright', v => { sel.brightness = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoHighlights', v => { sel.highlights = v; sel.filterId = 'custom'; }, '');
    bindRange('photoShadows', v => { sel.shadows = v; sel.filterId = 'custom'; }, '');
    bindRange('photoWhites', v => { sel.whites = v; sel.filterId = 'custom'; }, '');
    bindRange('photoBlacks', v => { sel.blacks = v; sel.filterId = 'custom'; }, '');
    bindRange('photoClarity', v => { sel.clarity = v; sel.filterId = 'custom'; }, '');
    bindRange('photoGrain', v => { sel.grain = v; sel.filterId = 'custom'; }, '');
    const bAuto = document.getElementById('btnAutoEnhance');
    if (bAuto) bAuto.addEventListener('click', () => {
      Object.assign(sel, { exposure: 6, contrast: 112, highlights: -14, shadows: 18, clarity: 22, saturation: 110, filterId: 'custom' });
      pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم التحسين التلقائي للضوء والألوان' : 'Auto Tone applied');
    });
    panelBody.querySelectorAll('[data-cch]').forEach(b => b.addEventListener('click', () => { state.activeCurveChannel = b.dataset.cch; renderInspectorPanel(); }));
    const ensureCurve = () => { if (!sel.curves) sel.curves = {}; if (!sel.curves[state.activeCurveChannel]) sel.curves[state.activeCurveChannel] = { s: 0, m: 0, h: 0 }; return sel.curves[state.activeCurveChannel]; };
    bindRange('curveS', v => { ensureCurve().s = v; drawCurvePreview(sel); }, '');
    bindRange('curveM', v => { ensureCurve().m = v; drawCurvePreview(sel); }, '');
    bindRange('curveH', v => { ensureCurve().h = v; drawCurvePreview(sel); }, '');
    drawCurvePreview(sel);
    panelBody.querySelectorAll('[data-hsl-band]').forEach(b => b.addEventListener('click', () => { state.activeHslBand = b.dataset.hslBand; renderInspectorPanel(); }));
    const ensureHsl = () => { if (!sel.hsl) sel.hsl = {}; if (!sel.hsl[state.activeHslBand]) sel.hsl[state.activeHslBand] = { h: 0, s: 0, l: 0 }; return sel.hsl[state.activeHslBand]; };
    bindRange('hslH', v => { ensureHsl().h = v; }, '°');
    bindRange('hslS', v => { ensureHsl().s = v; }, '%');
    bindRange('hslL', v => { ensureHsl().l = v; }, '%');
    const bEr = document.getElementById('btnToggleEraser');
    if (bEr) bEr.addEventListener('click', () => { setToolMode(state.toolMode === 'eraser' ? 'select' : 'eraser'); if (state.toolMode === 'eraser' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open'); });
    const bWd = document.getElementById('btnToggleWand'); if (bWd) bWd.addEventListener('click', () => { setToolMode(state.toolMode === 'wand' ? 'select' : 'wand'); if (state.toolMode === 'wand' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open'); });
    const bLq = document.getElementById('btnToggleLiquify'); if (bLq) bLq.addEventListener('click', () => { setToolMode(state.toolMode === 'liquify' ? 'select' : 'liquify'); if (state.toolMode === 'liquify' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open'); });
    const bClEr = document.getElementById('btnClearErase');
    if (bClEr) bClEr.addEventListener('click', () => { sel.eraseStrokes = []; pushHistory(); renderAll(); });
    bindRange('photoContrast', v => { sel.contrast = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoSat', v => { sel.saturation = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoWarmth', v => { sel.warmth = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoHue', v => { sel.hue = v; sel.filterId = 'custom'; }, '°');
    bindRange('photoVignette', v => { sel.vignette = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoFade', v => { sel.fade = v; sel.filterId = 'custom'; }, '%');
    bindRange('photoBlur', v => { sel.blur = v; sel.filterId = 'custom'; }, 'px');
    bindRange('photoOpacity', v => { sel.opacity = v / 100; }, '%');
    bindRange('photoRadius', v => { sel.radius = v; }, 'px');
    bindRange('photoZoom', v => { sel.photoZoom = v; }, '%');
    bindRange('photoRot', v => { sel.rotation = v; }, '°');

    const bHeal = document.getElementById('btnToggleHeal');
    if (bHeal) bHeal.addEventListener('click', () => {
      setToolMode(state.toolMode === 'heal' ? 'select' : 'heal');
      if (state.toolMode === 'heal' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open');
    });
    const bClrHeal = document.getElementById('btnClearHeals');
    if (bClrHeal) bClrHeal.addEventListener('click', () => { sel.healSpots = []; pushHistory(); renderAll(); });

    panelBody.querySelectorAll('[data-pmask]').forEach(b => b.addEventListener('click', () => { sel.mask = b.dataset.pmask; pushHistory(); renderAll(); }));
    panelBody.querySelectorAll('[data-crop-ratio]').forEach(b => b.addEventListener('click', () => { sel.h = Math.round(sel.w / Number(b.dataset.cropRatio)); pushHistory(); renderAll(); }));
    panelBody.querySelectorAll('[data-cut-col]').forEach(b => b.addEventListener('click', () => { sel.cutoutColor = b.dataset.cutCol; sel.cutoutEnabled = true; pushHistory(); renderAll(); }));
    const cc = document.getElementById('inpCutoutColor'); if (cc) { cc.addEventListener('input', () => { sel.cutoutColor = cc.value; sel.cutoutEnabled = true; renderCanvas(); }); cc.addEventListener('change', pushHistory); }
    bindRange('inpCutoutTol', v => { sel.cutoutTol = v; }, '%');
    const btc = document.getElementById('btnToggleCutout'); if (btc) btc.addEventListener('click', () => { sel.cutoutEnabled = !sel.cutoutEnabled; pushHistory(); renderAll(); });
    const bAiBg = document.getElementById('btnAiBgRemove');
    if (bAiBg) bAiBg.addEventListener('click', () => runRealAiBackgroundRemoval(sel));
    const bAiRes = document.getElementById('btnAiBgRestore');
    if (bAiRes) bAiRes.addEventListener('click', () => {
      if (sel.origAssetId && imageAssetStore.has(sel.origAssetId)) {
        sel.assetId = sel.origAssetId;
        preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت استعادة الأصل' : 'Original restored'); });
      }
    });
    panelBody.querySelectorAll('[data-rep-bg]').forEach(b => b.addEventListener('click', () => applyReplaceBackground(sel, b.dataset.repBg)));

    const fitB = document.getElementById('btnPhotoFit'); if (fitB) fitB.addEventListener('click', () => { sel.x = Math.round(state.canvas.width/2); sel.y = Math.round(state.canvas.height/2); sel.w = state.canvas.width; sel.h = state.canvas.height; sel.rotation = 0; pushHistory(); renderAll(); });
    const r90 = document.getElementById('btnPhotoRot90'); if (r90) r90.addEventListener('click', () => { sel.rotation = ((sel.rotation||0)+90)%360; pushHistory(); renderAll(); });
    const fh = document.getElementById('btnPhotoFlipH'); if (fh) fh.addEventListener('click', () => { sel.flipH = !sel.flipH; pushHistory(); renderAll(); });
    const fv = document.getElementById('btnPhotoFlipV'); if (fv) fv.addEventListener('click', () => { sel.flipV = !sel.flipV; pushHistory(); renderAll(); });
    const rst = document.getElementById('btnPhotoReset'); if (rst) rst.addEventListener('click', () => {
      Object.assign(sel, { exposure: 0, brightness: 100, contrast: 100, saturation: 100, warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0, radius: 0, mask: 'rect', photoZoom: 100, healSpots: [], cutoutEnabled: false, opacity: 1, rotation: 0, flipH: false, flipV: false, filterId: 'none' });
      pushHistory(); renderAll();
    });
  }

  function renderTextTab() {
    const sel = getSelectedLayer();
    const isText = sel && sel.type === 'text';

    panelBody.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="action-btn primary" id="btnAddHeading">${t('addHeading')}</button>
        <div class="grid-2">
          <button class="action-btn" id="btnAddSub">${t('addSubheading')}</button>
          <button class="action-btn" id="btnAddPill">${t('addBadgeText')}</button>
        </div>
        <button class="action-btn" id="btnUploadCustomFontTop" style="border-color:rgba(0,212,255,0.45);color:#00D4FF">${state.lang === 'ar' ? '+ رفع خط من جهازك (TTF / OTF / WOFF2)' : '+ Upload Custom Font (.ttf / .otf / .woff2)'}</button>
      </div>

      ${!isText ? `<p style="margin:4px 0;color:var(--text-secondary);font-size:12.5px;line-height:1.5">${t('selectTextHint')}</p>` : `
        <div class="context-card">
          <div class="field-row"><span class="field-label">${t('textContent')}</span><textarea id="inpTextContent" class="textarea-ctrl" rows="2">${escapeHtml(sel.text)}</textarea></div>
          <div class="field-row">
            <span class="field-label">${t('fontFamily')}</span>
            <select id="inpFontFamily" class="select-ctrl">${FONT_FAMILIES.map(f => `<option value='${f.value.replace(/'/g, '&apos;')}' ${sel.fontFamily === f.value ? 'selected' : ''}>${f.label}</option>`).join('')}</select>
          </div>
          <div class="field-inline">
            <span class="field-label">${state.lang === 'ar' ? 'اتجاه النص' : 'Type Orientation'}</span>
            <div class="seg-control" style="width:155px">
              <button class="seg-btn ${!sel.vertical ? 'active' : ''}" id="btnTextHoriz">${state.lang === 'ar' ? 'أفقي' : 'Horiz'}</button>
              <button class="seg-btn ${sel.vertical ? 'active' : ''}" id="btnTextVert">${state.lang === 'ar' ? 'عمودي' : 'Vert'}</button>
            </div>
          </div>
          <div class="field-inline">
            <span class="field-label">${t('color')}</span>
            <div style="display:flex;gap:8px">
              <input type="color" id="inpTextColor" value="${toHexSafe(sel.color)}">
              <button class="mini-btn" id="btnTextProColor" title="Pro Color Studio">HEX/HSL</button>
              ${sel.gradText ? `<input type="color" id="inpTextColor2" value="${sel.color2 || '#D4AF37'}">` : ''}
            </div>
          </div>
          ${rangeField('inpFontSize', t('fontSize'), sel.fontSize, 14, 240, 'px')}
          ${rangeField('inpLetterSpacing', t('letterSpacing'), sel.letterSpacing || 0, -4, 16, 'px')}
          ${rangeField('inpLineHeight', t('lineHeight'), Math.round((sel.lineHeight || 1.2) * 100), 90, 200, '%')}
          ${rangeField('inpTextStrokeW', t('strokeWidth'), sel.strokeWidth || 0, 0, 12, 'px')}
          ${(sel.strokeWidth || 0) > 0 ? `<div class="field-inline"><span class="field-label">${t('strokeColor')}</span><input type="color" id="inpTextStrokeC" value="${sel.strokeColor || '#000000'}"></div>` : ''}
          ${rangeField('inpTextOpacity', t('opacity'), Math.round((sel.opacity ?? 1) * 100), 10, 100, '%')}
          ${rangeField('inpTextRot', t('rotation'), sel.rotation || 0, -180, 180, '°')}
          <div class="field-row">
            <span class="field-label">${t('fontWeight')}</span>
            <div class="seg-control">${['400', '600', '700', '900'].map(w => `<button class="seg-btn ${String(sel.fontWeight) === w ? 'active' : ''}" data-fw="${w}">${w}</button>`).join('')}</div>
          </div>
          <div class="field-row">
            <span class="field-label">${t('align')}</span>
            <div class="seg-control">
              <button class="seg-btn ${sel.align === 'left' ? 'active' : ''}" data-talign="left">L</button>
              <button class="seg-btn ${sel.align === 'center' ? 'active' : ''}" data-talign="center">C</button>
              <button class="seg-btn ${sel.align === 'right' ? 'active' : ''}" data-talign="right">R</button>
            </div>
          </div>
          <button class="mini-btn" id="btnUploadCustomFont">${state.lang === 'ar' ? '+ استيراد خط مخصص (.ttf / .woff2)' : '+ Upload Custom Font (.ttf/.woff2)'}</button>
          ${rangeField('inpTextCurve', state.lang === 'ar' ? 'انحناء / دائرة النص (Curve)' : 'Curved / Circular Text', sel.curve || 0, -100, 100, '')}
          <div class="grid-3">
            <button class="mini-btn ${sel.italic ? 'active' : ''}" id="btnTextItalic"><i>Italic</i></button>
            <button class="mini-btn ${sel.underline ? 'active' : ''}" id="btnTextUnderline"><u>Underline</u></button>
            <button class="mini-btn ${sel.uppercase ? 'active' : ''}" id="btnTextUpper">AA CAPS</button>
          </div>
          <div class="grid-3">
            <button class="mini-btn ${sel.shadow ? 'active' : ''}" id="btnTextShadow">${t('shadow')}</button>
            <button class="mini-btn ${sel.bgPill ? 'active' : ''}" id="btnTextPill">${t('textBg')}</button>
            <button class="mini-btn ${sel.gradText ? 'active' : ''}" id="btnTextGrad">${t('gradText')}</button>
          </div>
          ${sel.shadow ? `<div class="field-inline"><span class="field-label">${state.lang === 'ar' ? 'لون الظل' : 'Shadow Color'}</span><input type="color" id="inpTextShadowC" value="${toHexSafe(sel.shadowColor || '#000000')}"></div>${rangeField('inpTextShadowBlur', state.lang === 'ar' ? 'نعومة الظل' : 'Shadow Blur', sel.shadowBlur ?? 20, 0, 60, 'px')}` : ''}
          <div class="field-row">
            <span class="field-label">${state.lang === 'ar' ? 'تأثيرات النص (Text FX)' : 'Text FX (3D / Neon / Hollow)'}</span>
            <div class="seg-control">
              ${['none', '3d', 'neon', 'hollow'].map(fx => `<button class="seg-btn ${(sel.textFx || 'none') === fx ? 'active' : ''}" data-tfx="${fx}">${fx.toUpperCase()}</button>`).join('')}
            </div>
          </div>
          <div class="field-row">
            <span class="field-label">${state.lang === 'ar' ? 'حركة العنصر (Reels Motion)' : 'Reels Motion Animation'}</span>
            <select id="inpTextAnim" class="select-ctrl">
              ${['none', 'fade', 'slide-up', 'slide-left', 'pop', 'pulse'].map(a => `<option value="${a}" ${(sel.anim || 'none') === a ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </div>
          ${sel.bgPill ? `<div class="field-inline"><span class="field-label">${t('textBg')}</span><input type="color" id="inpTextPillColor" value="${sel.bgColor || '#0A84FF'}"></div>` : ''}
          ${alignControlsHtml()}
        </div>
      `}
    `;

    document.getElementById('btnAddHeading').addEventListener('click', () => addTextLayer('heading'));
    document.getElementById('btnAddSub').addEventListener('click', () => addTextLayer('sub'));
    document.getElementById('btnAddPill').addEventListener('click', () => addTextLayer('pill'));
    const bFontTop = document.getElementById('btnUploadCustomFontTop');
    if (bFontTop) bFontTop.addEventListener('click', () => document.getElementById('fontUploadInput').click());
    if (!isText) return;

    const txt = document.getElementById('inpTextContent'); txt.addEventListener('input', () => { sel.text = txt.value; sel.name = txt.value.slice(0, 22) || 'Text'; renderCanvas(); }); txt.addEventListener('change', pushHistory);
    const ff = document.getElementById('inpFontFamily'); ff.addEventListener('change', () => { sel.fontFamily = ff.value; pushHistory(); renderCanvas(); });
    const bTH = document.getElementById('btnTextHoriz'), bTV = document.getElementById('btnTextVert');
    if (bTH) bTH.addEventListener('click', () => { sel.vertical = false; pushHistory(); renderAll(); });
    if (bTV) bTV.addEventListener('click', () => { sel.vertical = true; pushHistory(); renderAll(); });
    const tc = document.getElementById('inpTextColor'); tc.addEventListener('input', () => { sel.color = tc.value; renderCanvas(); }); tc.addEventListener('change', pushHistory);
    const tpc = document.getElementById('btnTextProColor'); if (tpc) tpc.addEventListener('click', () => openProColorStudio(sel.color, (col) => { sel.color = col; pushHistory(); renderAll(); }));
    const tc2 = document.getElementById('inpTextColor2'); if (tc2) { tc2.addEventListener('input', () => { sel.color2 = tc2.value; renderCanvas(); }); tc2.addEventListener('change', pushHistory); }
    bindRange('inpFontSize', v => { sel.fontSize = v; }, 'px');
    bindRange('inpLetterSpacing', v => { sel.letterSpacing = v; }, 'px');
    bindRange('inpLineHeight', v => { sel.lineHeight = v / 100; }, '%');
    bindRange('inpTextStrokeW', v => { sel.strokeWidth = v; }, 'px');
    const sc = document.getElementById('inpTextStrokeC'); if (sc) { sc.addEventListener('input', () => { sel.strokeColor = sc.value; renderCanvas(); }); sc.addEventListener('change', pushHistory); }
    bindRange('inpTextOpacity', v => { sel.opacity = v / 100; }, '%');
    bindRange('inpTextRot', v => { sel.rotation = v; }, '°');
    panelBody.querySelectorAll('[data-fw]').forEach(b => b.addEventListener('click', () => { sel.fontWeight = b.dataset.fw; pushHistory(); renderAll(); }));
    panelBody.querySelectorAll('[data-talign]').forEach(b => b.addEventListener('click', () => { sel.align = b.dataset.talign; pushHistory(); renderAll(); }));
    document.getElementById('btnTextItalic')?.addEventListener('click', () => { sel.italic = !sel.italic; pushHistory(); renderAll(); });
    document.getElementById('btnTextUnderline')?.addEventListener('click', () => { sel.underline = !sel.underline; pushHistory(); renderAll(); });
    document.getElementById('btnTextUpper')?.addEventListener('click', () => { sel.uppercase = !sel.uppercase; pushHistory(); renderAll(); });
    document.getElementById('btnTextShadow').addEventListener('click', () => { sel.shadow = !sel.shadow; pushHistory(); renderAll(); });
    const shC = document.getElementById('inpTextShadowC'); if (shC) { shC.addEventListener('input', () => { sel.shadowColor = shC.value; renderCanvas(); }); shC.addEventListener('change', pushHistory); }
    if (sel.shadow) bindRange('inpTextShadowBlur', v => { sel.shadowBlur = v; }, 'px');
    document.getElementById('btnTextPill').addEventListener('click', () => { sel.bgPill = !sel.bgPill; pushHistory(); renderAll(); });
    document.getElementById('btnTextGrad').addEventListener('click', () => { sel.gradText = !sel.gradText; pushHistory(); renderAll(); });
    bindRange('inpTextCurve', v => { sel.curve = v; }, '');
    panelBody.querySelectorAll('[data-tfx]').forEach(b => b.addEventListener('click', () => { sel.textFx = b.dataset.tfx; pushHistory(); renderAll(); }));
    const tanim = document.getElementById('inpTextAnim'); if (tanim) tanim.addEventListener('change', () => { sel.anim = tanim.value; pushHistory(); });
    const bFont = document.getElementById('btnUploadCustomFont'); if (bFont) bFont.addEventListener('click', () => document.getElementById('fontUploadInput').click());
    const pc = document.getElementById('inpTextPillColor'); if (pc) { pc.addEventListener('input', () => { sel.bgColor = pc.value; renderCanvas(); }); pc.addEventListener('change', pushHistory); }
    bindAlignControls(sel);
  }

  function renderShapesTab() {
    const sel = getSelectedLayer();
    const isVec = sel && (sel.type === 'shape' || sel.type === 'icon' || sel.type === 'polygon');
    const shapes = [
      { id: 'rect', label: t('rect'), svg: '<rect x="4" y="4" width="16" height="16" rx="3"/>' },
      { id: 'circle', label: t('circle'), svg: '<circle cx="12" cy="12" r="8"/>' },
      { id: 'triangle', label: t('triangle'), svg: '<path d="M12 4l9 16H3Z"/>' },
      { id: 'diamond', label: t('diamond'), svg: '<path d="M12 2l9 10-9 10-9-10Z"/>' },
      { id: 'hex', label: t('hex'), svg: '<polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/>' },
      { id: 'star', label: t('star'), svg: '<polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9 12 2"/>' },
      { id: 'badge', label: t('badgeShape'), svg: '<rect x="3" y="7" width="18" height="10" rx="5"/>' },
      { id: 'glass', label: t('glass'), svg: '<rect x="3" y="5" width="18" height="14" rx="3" stroke-dasharray="3 2"/>' },
      { id: 'line', label: t('line'), svg: '<line x1="4" y1="12" x2="20" y2="12"/>' },
      { id: 'arrow', label: t('arrow'), svg: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>' }
    ];

    panelBody.innerHTML = `
      <div>
        <div class="section-label">${t('addShapeTitle')}</div>
        <div class="grid-3">${shapes.map(s => `<button class="card-btn" data-add-shape="${s.id}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.svg}</svg><span style="font-size:10.5px;font-weight:600">${s.label}</span></button>`).join('')}</div>
      </div>
      <div>
        <div class="section-label">${t('addIconTitle')}</div>
        <div class="grid-4">${VECTOR_ICONS.map(ic => `<button class="card-btn" data-add-icon="${ic.id}" title="${ic.label}"><svg width="18" height="18" viewBox="0 0 24 24" fill="${ic.id === 'check' ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${ic.id === 'check' ? '2.4' : '0'}"><path d="${ic.path}"/></svg></button>`).join('')}</div>
      </div>
      <div class="context-card">
        <div class="section-label" style="margin:0">${state.lang === 'ar' ? 'دمج وقص الأشكال (Boolean) · حدد شكلين بـ Shift' : 'Boolean Operations (Shift+Click 2 Shapes)'}</div>
        <div class="grid-3">
          <button class="mini-btn" data-bool="union">Union</button>
          <button class="mini-btn" data-bool="subtract">Subtract</button>
          <button class="mini-btn" data-bool="intersect">Intersect</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:4px">
          <input type="text" id="inpQrText" class="input-ctrl" placeholder="URL / WhatsApp for QR..." value="https://numotix.com">
          <button class="mini-btn active" id="btnAddQrCode" style="white-space:nowrap">+ QR</button>
        </div>
      </div>
      ${isVec ? `
        <div class="context-card">
          ${sel.type === 'shape' ? `
            <div class="section-label" style="margin:0">${t('fillMode')}</div>
            <div class="seg-control">
              <button class="seg-btn ${sel.fillType === 'solid' ? 'active' : ''}" data-sfill="solid">${t('solid')}</button>
              <button class="seg-btn ${sel.fillType === 'gradient' ? 'active' : ''}" data-sfill="gradient">${t('gradient')}</button>
            </div>
          ` : ''}
          <div class="field-inline">
            <span class="field-label">${t('color')}</span>
            <div style="display:flex;gap:8px">
              <input type="color" id="inpShapeFill1" value="${toHexSafe(sel.fill)}">
              <button class="mini-btn" id="btnShapeProColor" title="Pro Color Studio">HEX/HSL</button>
              ${sel.type === 'shape' && sel.fillType === 'gradient' ? `<input type="color" id="inpShapeFill2" value="${toHexSafe(sel.fill2 || '#5E5CE6')}">` : ''}
            </div>
          </div>
          ${sel.type === 'shape' && sel.fillType === 'gradient' ? rangeField('inpShapeGradAngle', t('angle'), sel.fillAngle || 135, 0, 360, '°') : ''}
          <div class="field-inline"><span class="field-label">${t('strokeColor')}</span><input type="color" id="inpShapeStroke" value="${toHexSafe(sel.stroke)}"></div>
          ${rangeField('inpShapeStrokeW', t('strokeWidth'), sel.strokeWidth || 0, 0, 24, 'px')}
          ${sel.type === 'shape' && (sel.shape === 'rect' || sel.shape === 'glass') ? rangeField('inpShapeRadius', t('cornerRadius'), sel.radius || 0, 0, 140, 'px') : ''}
          ${rangeField('inpShapeOpacity', t('opacity'), Math.round((sel.opacity ?? 1) * 100), 5, 100, '%')}
          ${rangeField('inpShapeRot', t('rotation'), sel.rotation || 0, -180, 180, '°')}
          <div class="field-row">
            <span class="field-label">${t('blendMode')}</span>
            <select id="inpShapeBlend" class="select-ctrl">${['source-over', 'multiply', 'screen', 'overlay', 'soft-light', 'lighten', 'darken'].map(m => `<option value="${m}" ${sel.blendMode === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
          </div>
          <button class="action-btn ${sel.shadow ? 'primary' : ''}" id="btnShapeShadow">${t('shadow')}</button>
          ${alignControlsHtml()}
        </div>
      ` : ''}
    `;

    panelBody.querySelectorAll('[data-add-shape]').forEach(b => b.addEventListener('click', () => addShapeLayer(b.dataset.addShape)));
    panelBody.querySelectorAll('[data-add-icon]').forEach(b => b.addEventListener('click', () => addIconLayer(b.dataset.addIcon)));
    panelBody.querySelectorAll('[data-bool]').forEach(b => b.addEventListener('click', () => applyBooleanOp(b.dataset.bool)));
    const bQr = document.getElementById('btnAddQrCode'); if (bQr) bQr.addEventListener('click', () => addQrLayer(document.getElementById('inpQrText').value.trim() || 'https://numotix.com'));
    if (!isVec) return;

    panelBody.querySelectorAll('[data-sfill]').forEach(b => b.addEventListener('click', () => { sel.fillType = b.dataset.sfill; pushHistory(); renderAll(); }));
    const f1 = document.getElementById('inpShapeFill1'); f1.addEventListener('input', () => { sel.fill = f1.value; renderCanvas(); }); f1.addEventListener('change', pushHistory);
    const spc = document.getElementById('btnShapeProColor'); if (spc) spc.addEventListener('click', () => openProColorStudio(sel.fill, (col) => { sel.fill = col; pushHistory(); renderAll(); }));
    const f2 = document.getElementById('inpShapeFill2'); if (f2) { f2.addEventListener('input', () => { sel.fill2 = f2.value; renderCanvas(); }); f2.addEventListener('change', pushHistory); }
    const st = document.getElementById('inpShapeStroke'); st.addEventListener('input', () => { sel.stroke = st.value; renderCanvas(); }); st.addEventListener('change', pushHistory);
    if (sel.type === 'shape' && sel.fillType === 'gradient') bindRange('inpShapeGradAngle', v => { sel.fillAngle = v; }, '°');
    bindRange('inpShapeStrokeW', v => { sel.strokeWidth = v; }, 'px');
    if (sel.type === 'shape' && (sel.shape === 'rect' || sel.shape === 'glass')) bindRange('inpShapeRadius', v => { sel.radius = v; }, 'px');
    bindRange('inpShapeOpacity', v => { sel.opacity = v / 100; }, '%');
    bindRange('inpShapeRot', v => { sel.rotation = v; }, '°');
    const bm = document.getElementById('inpShapeBlend'); bm.addEventListener('change', () => { sel.blendMode = bm.value; pushHistory(); renderCanvas(); });
    document.getElementById('btnShapeShadow').addEventListener('click', () => { sel.shadow = !sel.shadow; pushHistory(); renderAll(); });
    bindAlignControls(sel);
  }

  function renderDrawTab() {
    panelBody.innerHTML = `
      <div class="context-card">
        <div class="section-label" style="margin:0">${t('penModeTitle')}</div>
        ${getSelectedLayer()?.type === 'polygon' ? `<button class="action-btn ${state.editingNodes ? 'success' : ''}" id="btnToggleEditNodes">${state.editingNodes ? t('editNodesOn') : t('editNodesOff')}</button>` : ''}
        <button class="action-btn ${state.toolMode === 'pen' ? 'primary' : ''}" id="btnTogglePenMode">
          ${state.toolMode === 'pen' ? t('penModeOn') : t('penModeOff')}
        </button>
        ${state.toolMode === 'pen' && state.penPoints.length >= 3 ? `<button class="action-btn success" id="btnFinishPenPanel">${t('finishPen')} (${state.penPoints.length})</button>` : ''}
        <p style="margin:0;color:var(--text-secondary);font-size:11.5px">${t('penHint')}</p>
      </div>

      <div class="context-card">
        <div class="section-label" style="margin:0">${t('drawModeTitle')}</div>
        <button class="action-btn ${state.toolMode === 'brush' ? 'primary' : ''}" id="btnToggleDrawMode">
          ${state.toolMode === 'brush' ? t('drawModeOn') : t('drawModeOff')}
        </button>
        <div class="field-inline"><span class="field-label">${t('brushColor')}</span><input type="color" id="inpBrushColor" value="${state.brushColor}"></div>
        <div class="swatches">${SOLID_SWATCHES.map(c => `<button class="swatch" style="background:${c}" data-brush-c="${c}"></button>`).join('')}</div>
        ${rangeField('inpBrushSize', t('brushSize'), state.brushSize, 2, 48, 'px')}
      </div>
    `;

    document.getElementById('btnTogglePenMode').addEventListener('click', () => {
      setToolMode(state.toolMode === 'pen' ? 'select' : 'pen');
      if (state.toolMode === 'pen' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open');
    });
    const bfp = document.getElementById('btnFinishPenPanel'); if (bfp) bfp.addEventListener('click', finishPenPath);
    const ben = document.getElementById('btnToggleEditNodes'); if (ben) ben.addEventListener('click', () => { state.editingNodes = !state.editingNodes; renderAll(); });
    document.getElementById('btnToggleDrawMode').addEventListener('click', () => {
      setToolMode(state.toolMode === 'brush' ? 'select' : 'brush');
      if (state.toolMode === 'brush' && window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open');
    });
    const bc = document.getElementById('inpBrushColor'); bc.addEventListener('input', () => { state.brushColor = bc.value; });
    panelBody.querySelectorAll('[data-brush-c]').forEach(b => b.addEventListener('click', () => { state.brushColor = b.dataset.brushC; renderInspectorPanel(); }));
    bindRange('inpBrushSize', v => { state.brushSize = v; }, 'px', false);
  }

  function renderBrandTab() {
    panelBody.innerHTML = `
      <div class="context-card">
        <div class="section-label" style="margin:0">${t('brandKitTitle')}</div>
        <div class="field-row">
          <span class="field-label">${t('brandName')}</span>
          <input type="text" id="inpBrandName" class="input-ctrl" value="${escapeHtml(state.brand.name)}">
        </div>
        <div class="brand-wheel-box" style="background:var(--bg-app);border:1px solid var(--border);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="field-label" style="margin:0;color:#00D4FF;font-weight:800">${state.lang === 'ar' ? 'دائرة الألوان والتباين (360°)' : '360° Color Wheel & Contrast'}</span>
            <span id="bwHexBadge" style="font-family:monospace;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:var(--bg-elevated);border:1px solid var(--border)">#00D4FF</span>
          </div>
          <div style="display:flex;justify-content:center;position:relative">
            <canvas id="brandColorWheel" width="196" height="196" style="border-radius:50%;cursor:crosshair;touch-action:none;box-shadow:0 4px 18px rgba(0,0,0,0.4)"></canvas>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary)"><span>${state.lang === 'ar' ? 'الدرجة / الإضاءة (Lightness)' : 'Lightness / Tone'}</span><b id="bwLightLbl">50%</b></div>
            <input type="range" id="bwLightRange" min="8" max="94" value="50" style="width:100%">
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-secondary)"><span>${state.lang === 'ar' ? 'التشبع (Saturation)' : 'Saturation'}</span><b id="bwSatLbl">100%</b></div>
            <input type="range" id="bwSatRange" min="0" max="100" value="100" style="width:100%">
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <div id="bwPreviewDot" style="width:28px;height:28px;border-radius:8px;border:1px solid rgba(255,255,255,0.25);background:#00D4FF;flex-shrink:0"></div>
            <input type="text" id="bwHexInput" class="input-ctrl" value="#00D4FF" style="font-family:monospace;font-size:12px;padding:5px 8px;height:30px">
            <button class="mini-btn active" id="btnAddBrandColor" style="height:30px">+ ${state.lang === 'ar' ? 'إضافة' : 'Add'}</button>
          </div>
          <div id="bwContrastRow" style="display:flex;justify-content:space-between;font-size:10.5px;padding:5px 8px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border)"></div>
          <div>
            <div style="font-size:10.5px;color:var(--text-secondary);margin-bottom:4px">${state.lang === 'ar' ? 'درجات اللون (فاتح ↔ غامق)' : 'Tints & Shades'}</div>
            <div id="bwShadesRow" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px"></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
              <span style="font-size:10.5px;color:var(--text-secondary)">${state.lang === 'ar' ? 'تناسق الألوان التلقائي (Harmony)' : 'Auto Color Harmonies'}</span>
              <button class="mini-btn" id="btnAddHarmonyAll" style="font-size:10px;padding:2px 6px">+ ${state.lang === 'ar' ? 'أضف الكل' : 'Add All'}</button>
            </div>
            <div id="bwHarmonyRow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px"></div>
          </div>
        </div>
        <div class="field-row">
          <div class="field-inline">
            <span class="field-label">${state.lang === 'ar' ? 'ألوان هويتك المحفوظة (غير محدودة)' : 'Saved Brand Colors (Unlimited)'}</span>
            <input type="color" id="inpBrandNewColor" value="#00D4FF" style="display:none">
          </div>
          <div class="brand-swatch-grid" id="brandSwatchGrid">
            ${(state.brand.colors || [state.brand.primary, state.brand.secondary, state.brand.accent]).map((hex, i) => `
              <div class="brand-swatch-item" style="background:${hex}" data-bcolor="${hex}" title="Click to apply ${hex}">
                <button class="brand-swatch-del" data-bdel="${i}" title="Remove">×</button>
              </div>
            `).join('')}
          </div>
          <div style="display:none"><input type="color" id="inpBrandC1" value="${state.brand.primary}"><input type="color" id="inpBrandC2" value="${state.brand.secondary}"><input type="color" id="inpBrandC3" value="${state.brand.accent}"></div>
        </div>
        <button class="action-btn primary" id="btnApplyBrandBg">${t('applyBrandBg')}</button>
        <button class="action-btn" id="btnStampNumotixLogo">${state.lang === 'ar' ? 'إضافة شعار NUMOTIX للكانفاس' : 'Stamp NUMOTIX Logo on Canvas'}</button>
        <button class="action-btn" id="btnApplyBrandSel">${t('applyBrandSel')}</button>
        <div class="grid-2"><button class="mini-btn" id="btnOpenProColor">${t('openColorStudio')}</button><button class="mini-btn" id="btnPickEyedropper">${t('eyedropperBtn')}</button></div>
      </div>

      <div>
        <div class="section-label">${t('pantoneTitle')}</div>
        <p style="margin:0 0 8px;color:var(--text-secondary);font-size:11.5px">${t('pantoneHint')}</p>
        <div class="grid-3">
          ${PANTONE_SWATCHES.map(p => `
            <button class="pantone-chip" data-pantone="${p.hex}">
              <div class="pantone-color" style="background:${p.hex}"></div>
              <div class="pantone-meta">${p.code}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const saveBrand = () => safeSet('numotix_studio_brand', JSON.stringify(state.brand));
    document.getElementById('inpBrandName').addEventListener('input', (e) => { state.brand.name = e.target.value; saveBrand(); });
    document.getElementById('inpBrandC1').addEventListener('input', (e) => { state.brand.primary = e.target.value; saveBrand(); });
    document.getElementById('inpBrandC2').addEventListener('input', (e) => { state.brand.secondary = e.target.value; saveBrand(); });
    document.getElementById('inpBrandC3').addEventListener('input', (e) => { state.brand.accent = e.target.value; saveBrand(); });
    if (!Array.isArray(state.brand.colors) || !state.brand.colors.length) state.brand.colors = [state.brand.primary, state.brand.secondary, state.brand.accent, '#0A84FF', '#FFFFFF'];
    // Interactive 360° Brand Color Wheel Engine
    if (!state._bw) state._bw = { h: 190, s: 100, l: 50 };
    const bwCanvas = document.getElementById('brandColorWheel');
    const bwHexInput = document.getElementById('bwHexInput');
    const bwHexBadge = document.getElementById('bwHexBadge');
    const bwPreviewDot = document.getElementById('bwPreviewDot');
    const bwLightRange = document.getElementById('bwLightRange');
    const bwSatRange = document.getElementById('bwSatRange');
    const bwLightLbl = document.getElementById('bwLightLbl');
    const bwSatLbl = document.getElementById('bwSatLbl');
    const bwContrastRow = document.getElementById('bwContrastRow');
    const bwShadesRow = document.getElementById('bwShadesRow');
    const bwHarmonyRow = document.getElementById('bwHarmonyRow');

    function bwRelLum(r, g, b) {
      const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    }
    function bwDrawWheel() {
      if (!bwCanvas) return;
      const w = bwCanvas.width, h = bwCanvas.height, r = w / 2, cx = r, cy = r;
      const c = bwCanvas.getContext('2d');
      const img = c.createImageData(w, h), d = img.data;
      const light = state._bw.l;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - cx, dy = y - cy, dist = Math.hypot(dx, dy);
          const idx = (y * w + x) * 4;
          if (dist <= r) {
            const hue = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
            const sat = Math.min(100, (dist / r) * 100);
            const rgb = hslToRgb(hue, sat, light);
            d[idx] = rgb.r; d[idx + 1] = rgb.g; d[idx + 2] = rgb.b; d[idx + 3] = 255;
          }
        }
      }
      c.putImageData(img, 0, 0);
      // Draw selection reticle
      const ang = (state._bw.h * Math.PI) / 180;
      const rr = (state._bw.s / 100) * (r - 6);
      const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr;
      c.beginPath(); c.arc(px, py, 7, 0, Math.PI * 2);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.arc(px, py, 5, 0, Math.PI * 2);
      c.strokeStyle = '#000000'; c.lineWidth = 1.2; c.stroke();
    }
    function bwSyncUi() {
      const rgb = hslToRgb(state._bw.h, state._bw.s, state._bw.l);
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      document.getElementById('inpBrandNewColor').value = hex;
      if (bwHexInput) bwHexInput.value = hex;
      if (bwHexBadge) bwHexBadge.textContent = hex;
      if (bwPreviewDot) bwPreviewDot.style.background = hex;
      if (bwLightRange) bwLightRange.value = Math.round(state._bw.l);
      if (bwSatRange) bwSatRange.value = Math.round(state._bw.s);
      if (bwLightLbl) bwLightLbl.textContent = Math.round(state._bw.l) + '%';
      if (bwSatLbl) bwSatLbl.textContent = Math.round(state._bw.s) + '%';
      // WCAG Contrast against White & Black
      const lum = bwRelLum(rgb.r, rgb.g, rgb.b);
      const cWhite = ((1.05) / (lum + 0.05)).toFixed(1);
      const cBlack = ((lum + 0.05) / 0.05).toFixed(1);
      const badge = (ratio) => Number(ratio) >= 7 ? 'AAA' : (Number(ratio) >= 4.5 ? 'AA' : 'Low');
      if (bwContrastRow) {
        bwContrastRow.innerHTML = `<span>On White: <b>${cWhite}:1</b> (${badge(cWhite)})</span><span>On Black: <b>${cBlack}:1</b> (${badge(cBlack)})</span>`;
      }
      // 6 Shades / Tints
      if (bwShadesRow) {
        const shades = [18, 32, 46, 60, 74, 88].map(lv => {
          const sRgb = hslToRgb(state._bw.h, state._bw.s, lv);
          return rgbToHex(sRgb.r, sRgb.g, sRgb.b);
        });
        bwShadesRow.innerHTML = shades.map(sh => `<button class="mini-btn" data-bw-apply="${sh}" style="height:24px;padding:0;background:${sh};border-color:rgba(255,255,255,0.2)" title="${sh}"></button>`).join('');
      }
      // 4 Harmonies (Base, Complementary, Analogous, Triadic)
      const harmHues = [state._bw.h, (state._bw.h + 180) % 360, (state._bw.h + 30) % 360, (state._bw.h + 120) % 360];
      const harmHexes = harmHues.map(hh => { const hr = hslToRgb(hh, state._bw.s, state._bw.l); return rgbToHex(hr.r, hr.g, hr.b); });
      state._bwHarmonies = harmHexes;
      if (bwHarmonyRow) {
        bwHarmonyRow.innerHTML = harmHexes.map(hh => `<button class="mini-btn" data-bw-apply="${hh}" style="height:24px;padding:0;background:${hh};border-color:rgba(255,255,255,0.2)" title="${hh}"></button>`).join('');
      }
      panelBody.querySelectorAll('[data-bw-apply]').forEach(b => b.addEventListener('click', () => {
        const hx = b.dataset.bwApply;
        const sel = getSelectedLayer();
        if (sel) {
          if (sel.type === 'text') sel.color = hx;
          else if (sel.type === 'shape' || sel.type === 'polygon' || sel.type === 'icon' || sel.type === 'qr') sel.fill = hx;
          pushHistory(); renderAll(); showToast(hx);
        } else {
          state.canvas.bgType = 'solid'; state.canvas.bgColor = hx; pushHistory(); renderAll(); showToast(hx);
        }
      }));
      bwDrawWheel();
    }
    if (bwCanvas) {
      let bwDrag = false;
      const pickWheel = (e) => {
        const rect = bwCanvas.getBoundingClientRect();
        const r = rect.width / 2;
        const dx = (e.clientX - rect.left) - r, dy = (e.clientY - rect.top) - r;
        state._bw.h = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        state._bw.s = Math.min(100, (Math.hypot(dx, dy) / r) * 100);
        bwSyncUi();
      };
      bwCanvas.addEventListener('pointerdown', (e) => { bwDrag = true; bwCanvas.setPointerCapture?.(e.pointerId); pickWheel(e); });
      bwCanvas.addEventListener('pointermove', (e) => { if (bwDrag) pickWheel(e); });
      bwCanvas.addEventListener('pointerup', () => { bwDrag = false; });
      bwCanvas.addEventListener('pointercancel', () => { bwDrag = false; });
    }
    bwLightRange?.addEventListener('input', () => { state._bw.l = Number(bwLightRange.value); bwSyncUi(); });
    bwSatRange?.addEventListener('input', () => { state._bw.s = Number(bwSatRange.value); bwSyncUi(); });
    bwHexInput?.addEventListener('change', () => {
      const v = bwHexInput.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v)) {
        const rgb = hexToRgb(v), hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
        state._bw = { h: hsl.h, s: hsl.s, l: hsl.l }; bwSyncUi();
      }
    });
    document.getElementById('btnAddHarmonyAll')?.addEventListener('click', () => {
      (state._bwHarmonies || []).forEach(hx => { if (!state.brand.colors.includes(hx)) state.brand.colors.push(hx); });
      saveBrand(); renderInspectorPanel();
      showToast(state.lang === 'ar' ? 'تمت إضافة التناسق اللوني بالكامل!' : 'Added harmony palette!');
    });
    bwSyncUi();

    document.getElementById('btnAddBrandColor').addEventListener('click', () => {
      const hex = document.getElementById('inpBrandNewColor').value;
      if (!state.brand.colors.includes(hex)) { state.brand.colors.push(hex); state.brand.accent = hex; saveBrand(); renderInspectorPanel(); showToast(state.lang === 'ar' ? 'تمت إضافة اللون للبراند' : 'Color added to Brand Kit'); }
    });
    panelBody.querySelectorAll('[data-bcolor]').forEach(el => el.addEventListener('click', (e) => {
      if (e.target.closest('[data-bdel]')) return;
      const hex = el.dataset.bcolor;
      const sel = getSelectedLayer();
      if (sel) {
        if (sel.type === 'text') sel.color = hex;
        else if (sel.type === 'shape' || sel.type === 'polygon' || sel.type === 'icon' || sel.type === 'qr') sel.fill = hex;
        pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق لون البراند' : `Applied ${hex}`);
      } else {
        state.canvas.bgType = 'solid'; state.canvas.bgColor = hex; pushHistory(); renderAll();
      }
    }));
    panelBody.querySelectorAll('[data-bdel]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.bdel);
      if (state.brand.colors.length > 1) { state.brand.colors.splice(idx, 1); state.brand.primary = state.brand.colors[0]; saveBrand(); renderInspectorPanel(); }
    }));

    const btnLogo = document.getElementById('btnStampNumotixLogo');
    if (btnLogo) btnLogo.addEventListener('click', stampNumotixLogoLayer);
    document.getElementById('btnApplyBrandBg').addEventListener('click', () => {
      state.canvas.bgType = 'gradient'; state.canvas.bgColor = state.brand.primary; state.canvas.bgColor2 = state.brand.secondary; state.canvas.bgAngle = 135;
      pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق ألوان البراند' : 'Brand Kit applied to background');
    });
    const bpc = document.getElementById('btnOpenProColor'); if (bpc) bpc.addEventListener('click', () => openProColorStudio(null));
    const bed = document.getElementById('btnPickEyedropper'); if (bed) bed.addEventListener('click', () => startEyedropper(null));
    document.getElementById('btnApplyBrandSel').addEventListener('click', () => {
      const sel = getSelectedLayer();
      if (!sel) { showToast(state.lang === 'ar' ? 'حدد عنصراً أولاً' : 'Select a layer first'); return; }
      if (sel.type === 'text') sel.color = state.brand.accent;
      else if (sel.type === 'shape' || sel.type === 'icon' || sel.type === 'polygon') sel.fill = state.brand.accent;
      pushHistory(); renderAll();
    });

    panelBody.querySelectorAll('[data-pantone]').forEach(btn => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.pantone;
        const sel = getSelectedLayer();
        if (sel) {
          if (sel.type === 'text') sel.color = hex;
          else if (sel.type === 'shape' || sel.type === 'icon' || sel.type === 'polygon') sel.fill = hex;
          else if (sel.type === 'path') sel.color = hex;
        } else {
          state.canvas.bgType = 'solid'; state.canvas.bgColor = hex;
        }
        pushHistory(); renderAll();
      });
    });
  }

  function toggleGroupSelected() {
    const ids = state.selectedIds.length >= 2 ? state.selectedIds : (state.selectedId ? [state.selectedId] : []);
    if (!ids.length) return;
    const targets = state.layers.filter(l => ids.includes(l.id));
    if (targets.some(l => l.groupId)) {
      const gids = new Set(targets.map(l => l.groupId).filter(Boolean));
      state.layers.forEach(l => { if (gids.has(l.groupId)) delete l.groupId; });
      pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم فك التجميع' : 'Ungrouped');
    } else if (targets.length >= 2) {
      const gid = uid('grp');
      targets.forEach(l => { l.groupId = gid; });
      pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تجميع الطبقات' : 'Layers grouped');
    } else {
      showToast(state.lang === 'ar' ? 'اضغط Shift لتحديد طبقتين أو أكثر' : 'Shift+Click 2+ layers to group');
    }
  }

  function renderLayersTab() {
    if (!state.layers.length) { panelBody.innerHTML = `<p style="color:var(--text-secondary);font-size:12.5px">${t('noLayers')}</p>`; return; }
    const sel = getSelectedLayer();
    const listHtml = [...state.layers].reverse().map(l => {
      const tag = l.type === 'text' ? 'T' : l.type === 'image' ? 'IMG' : l.type === 'path' ? 'PEN' : l.type === 'polygon' ? 'VEC' : l.type === 'icon' ? 'ICO' : 'SHP';
      const isSel = l.id === state.selectedId || state.selectedIds.includes(l.id);
      return `
        <div class="layer-item ${isSel ? 'selected' : ''} ${!l.visible ? 'hidden-layer' : ''}" data-layer-id="${l.id}" draggable="true">
          <span class="layer-drag-handle" title="Drag to reorder"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/><circle cx="15" cy="18" r="2"/></svg></span>
          <div class="layer-icon">${tag}</div>
          <div class="layer-name">${escapeHtml(l.name || l.type)}</div>
          ${l.groupId ? `<span class="layer-group-pill">GRP</span>` : ''}
          <div class="layer-actions">
            <button class="layer-act-btn" data-l-act="vis" data-id="${l.id}" title="Visibility"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></button>
            <button class="layer-act-btn" data-l-act="lock" data-id="${l.id}" title="Lock"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="${l.locked ? 'M7 11V7a5 5 0 0 1 10 0v4' : 'M7 11V7a5 5 0 0 1 9.9-1'}"/></svg></button>
            <button class="layer-act-btn" data-l-act="dup" data-id="${l.id}" title="Duplicate"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
            <button class="layer-act-btn danger" data-l-act="del" data-id="${l.id}" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>
          </div>
        </div>
      `;
    }).join('');

    const hasGrp = sel && sel.groupId;
    panelBody.innerHTML = `
      ${sel ? `
        <div class="field-inline" style="gap:6px">
          <select id="selLayerBlend" class="select-ctrl" style="height:28px;font-size:11px;flex:1" title="Layer Blend Mode">
            ${[['source-over','Normal'],['multiply','Multiply'],['screen','Screen'],['overlay','Overlay'],['darken','Darken'],['lighten','Lighten'],['color-dodge','Color Dodge'],['color-burn','Color Burn'],['hard-light','Hard Light'],['soft-light','Soft Light'],['difference','Difference'],['exclusion','Exclusion'],['hue','Hue'],['saturation','Saturation'],['color','Color'],['luminosity','Luminosity']].map(([v,lbl]) => `<option value="${v}" ${(sel.blendMode || 'source-over') === v ? 'selected' : ''}>${lbl}</option>`).join('')}
          </select>
          <button class="mini-btn" id="btnFlattenImg" title="Flatten all layers into 1 photo">Flatten</button>
        </div>
      ` : ''}
      <div class="grid-2">
        <button class="mini-btn active" id="btnOpenLayerFx" ${!sel ? 'disabled' : ''}>fx Styles &amp; Mask</button>
        <select id="selAddAdjLayer" class="select-ctrl" style="height:28px;font-size:11px;padding:0 6px">
          <option value="">+ Adjustment Layer</option>
          <option value="bw">Black &amp; White</option>
          <option value="contrast">High Contrast</option>
          <option value="duotone">Gold Duotone</option>
          <option value="warm">Warm Cinema</option>
          <option value="invert">Invert Colors</option>
          <option value="posterize">Posterize</option>
          <option value="threshold">Threshold B/W</option>
        </select>
      </div>
      ${sel ? `<div class="grid-3"><button class="mini-btn" id="btnLayerUp">${t('bringFront')}</button><button class="mini-btn" id="btnLayerDown">${t('sendBack')}</button><button class="mini-btn" id="btnLayerGroup">${hasGrp ? t('ungroupLayers') : t('groupLayers')}</button></div><div class="grid-2"><button class="mini-btn" id="btnDistH">Distribute H</button><button class="mini-btn" id="btnDistV">Distribute V</button></div>` : ''}
      <div class="layer-list" id="layerListWrap">${listHtml}</div>`;
    document.getElementById('selAddAdjLayer').addEventListener('change', (e) => {
      const mode = e.target.value; if (!mode) return;
      const names = { bw: 'Adj: Black & White', contrast: 'Adj: High Contrast', duotone: 'Adj: Gold Duotone', warm: 'Adj: Warm Cinema', invert: 'Adj: Invert', posterize: 'Adj: Posterize', threshold: 'Adj: Threshold' };
      const layer = { id: uid('adj'), type: 'adjustment', adjType: mode, name: names[mode] || 'Adjustment', x: 0, y: 0, w: state.canvas.width, h: state.canvas.height, opacity: 1, visible: true, locked: false };
      state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
      showToast(state.lang === 'ar' ? 'تمت إضافة طبقة تعديل' : `${layer.name} added`);
    });
    if (sel) {
      const bmSel = document.getElementById('selLayerBlend');
      if (bmSel) bmSel.addEventListener('change', (e) => { sel.blendMode = e.target.value; pushHistory(); renderCanvas(); });
      const flatBtn = document.getElementById('btnFlattenImg');
      if (flatBtn) flatBtn.addEventListener('click', flattenAllLayers);
      document.getElementById('btnOpenLayerFx').addEventListener('click', () => openLayerFxModal(sel));
      document.getElementById('btnLayerUp').addEventListener('click', () => moveLayerOrder(sel.id, 1));
      document.getElementById('btnLayerDown').addEventListener('click', () => moveLayerOrder(sel.id, -1));
      document.getElementById('btnLayerGroup').addEventListener('click', toggleGroupSelected);
      document.getElementById('btnDistH').addEventListener('click', () => distributeLayers('x'));
      document.getElementById('btnDistV').addEventListener('click', () => distributeLayers('y'));
    }
    let dragSrcId = null;
    panelBody.querySelectorAll('.layer-item').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-l-act]')) return;
        const id = el.dataset.layerId;
        if (e.shiftKey) {
          if (state.selectedIds.includes(id)) state.selectedIds = state.selectedIds.filter(x => x !== id);
          else state.selectedIds.push(id);
          state.selectedId = id;
        } else { state.selectedId = id; state.selectedIds = [id]; }
        renderAll();
      });
      el.addEventListener('dragstart', (e) => { dragSrcId = el.dataset.layerId; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
      el.addEventListener('dragend', () => { el.classList.remove('dragging'); panelBody.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over')); });
      el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('drag-over'); });
      el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
      el.addEventListener('drop', (e) => {
        e.preventDefault(); el.classList.remove('drag-over');
        const targetId = el.dataset.layerId;
        if (!dragSrcId || dragSrcId === targetId) return;
        const fromIdx = state.layers.findIndex(x => x.id === dragSrcId);
        const toIdx = state.layers.findIndex(x => x.id === targetId);
        if (fromIdx < 0 || toIdx < 0) return;
        const [moved] = state.layers.splice(fromIdx, 1);
        state.layers.splice(toIdx, 0, moved);
        pushHistory(); renderAll();
      });
    });
    panelBody.querySelectorAll('[data-l-act]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation(); const id = btn.dataset.id, act = btn.dataset.lAct, l = state.layers.find(x => x.id === id); if (!l) return;
      if (act === 'vis') { l.visible = !l.visible; pushHistory(); renderAll(); }
      else if (act === 'lock') { l.locked = !l.locked; pushHistory(); renderAll(); }
      else if (act === 'dup') duplicateLayer(id);
      else if (act === 'del') deleteLayer(id);
    }));
  }

  function renderTemplatesTab() {
    const items = [
      { id: 'numotix-launch', en: 'NUMOTIX Flagship', ar: 'واجهة NUMOTIX الفاخرة', sub: '1:1 · Obsidian & Gold' },
      { id: 'sale-30', en: 'Flash Sale 30%', ar: 'إعلان خصم 30%', sub: '1:1 · Glass Card + Gradient Text' },
      { id: 'restaurant', en: 'Restaurant / Menu Promo', ar: 'إعلان مطعم احترافي', sub: '1:1 · Warm Grill Editorial' },
      { id: 'yt-thumb', en: 'YouTube Thumbnail', ar: 'صورة مصغرة يوتيوب', sub: '16:9 · High Impact' },
      { id: 'apple-quote', en: 'Minimal Editorial Quote', ar: 'بطاقة اقتباس نضيفة', sub: '1:1 · Light Editorial' },
      { id: 'story-promo', en: 'Story / Reels Promo', ar: 'إعلان ستوري ريلز', sub: '9:16 · Midnight Blue' },
      { id: 'real-estate', en: 'Luxury Real Estate', ar: 'إعلان عقارات فاخرة', sub: '1:1 · Emerald & Gold' },
      { id: 'medical-clinic', en: 'Medical Clinic Promo', ar: 'إعلان عيادة طبية', sub: '1:1 · Pure Ceramic White' },
      { id: 'biz-card', en: 'Executive Business Card', ar: 'كارت شخصي احترافي', sub: '1.9:1 · Obsidian + QR Ready' },
      { id: 'modern-cv', en: 'Modern CV / Resume', ar: 'سيرة ذاتية احترافية CV', sub: 'A4 Print · Clean Swiss Layout' },
      { id: 'fashion-story', en: 'Fashion Collection Story', ar: 'ستوري أزياء وعروض', sub: '9:16 · Editorial Serif' },
      { id: 'blank', en: 'Blank Canvas', ar: 'كانفاس فارغ', sub: '1:1 · Start Fresh' }
    ];
    panelBody.innerHTML = `
      <div class="context-card">
        <div class="section-label" style="margin:0">${state.lang === 'ar' ? 'إطارات وكولاج الصور (Photo Frames)' : 'Photo Frames & Collages'}</div>
        <div class="grid-2">
          <button class="mini-btn" data-frame="polaroid">Polaroid Frame</button>
          <button class="mini-btn" data-frame="grid2">2-Photo Split</button>
          <button class="mini-btn" data-frame="grid3">3-Photo Collage</button>
          <button class="mini-btn" data-frame="phone">Phone Mock Frame</button>
        </div>
      </div>
      <p style="margin:0;color:var(--text-secondary);font-size:12px">${t('templatesHint')}</p>
      <div style="display:flex;flex-direction:column;gap:8px">${items.map(it => `<button class="card-btn" style="align-items:flex-start;text-align:start;padding:11px 12px" data-tpl="${it.id}"><span style="font-weight:700;font-size:13px">${state.lang === 'ar' ? it.ar : it.en}</span><span class="sub">${it.sub}</span></button>`).join('')}</div>`;
    panelBody.querySelectorAll('[data-tpl]').forEach(b => b.addEventListener('click', () => loadTemplateV07(b.dataset.tpl)));
    panelBody.querySelectorAll('[data-frame]').forEach(b => b.addEventListener('click', () => addPhotoCollageFrame(b.dataset.frame)));
  }

  function rangeField(id, label, value, min, max, unit) {
    return `<div class="field-row"><div class="field-inline"><span class="field-label">${label}</span><span class="field-value" id="${id}_val">${value}${unit}</span></div><input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></div>`;
  }
  function bindRange(id, onInput, unit, commitHistory = true) {
    const el = document.getElementById(id), valEl = document.getElementById(`${id}_val`);
    if (!el) return;
    el.addEventListener('input', () => { const v = Number(el.value); if (valEl) valEl.textContent = `${v}${unit}`; onInput(v); renderCanvas(); });
    if (commitHistory) el.addEventListener('change', pushHistory);
  }
  function alignControlsHtml() {
    return `<div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:8px"><span class="section-label" style="margin:0">${t('alignLayer')}</span><div class="grid-2"><button class="mini-btn" id="btnAlignH">${t('centerH')}</button><button class="mini-btn" id="btnAlignV">${t('centerV')}</button><button class="mini-btn" id="btnQuickDup">${t('duplicate')}</button><button class="mini-btn" style="color:var(--danger)" id="btnQuickDel">${t('delete')}</button></div></div>`;
  }
  function bindAlignControls(sel) {
    const bh = document.getElementById('btnAlignH'), bv = document.getElementById('btnAlignV'), bd = document.getElementById('btnQuickDup'), bdel = document.getElementById('btnQuickDel');
    if (bh) bh.addEventListener('click', () => { sel.x = Math.round(state.canvas.width / 2); pushHistory(); renderCanvas(); });
    if (bv) bv.addEventListener('click', () => { sel.y = Math.round(state.canvas.height / 2); pushHistory(); renderCanvas(); });
    if (bd) bd.addEventListener('click', () => duplicateLayer(sel.id));
    if (bdel) bdel.addEventListener('click', () => deleteLayer(sel.id));
  }
  function toHexSafe(color) { return (typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color)) ? color : '#0A84FF'; }
  function escapeHtml(str) { return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ============================================================================
     10. AI COMMAND ENGINE (SMART LOCAL + GEMINI BYOK)
  ============================================================================ */
  const COLOR_MAP = [
    { keys: ['أسود','سوداء','اسود','سودا','غامق','black','dark','obsidian'], hex: '#0A0A0C' },
    { keys: ['ذهبي','ذهبية','دهبي','دهبية','gold','golden'], hex: '#D4AF37' },
    { keys: ['أبيض','بيضاء','ابيض','بيضا','فاتح','white'], hex: '#FFFFFF' },
    { keys: ['كحلي','navy','midnight'], hex: '#0F1F3D' },
    { keys: ['أزرق','زرقاء','ازرق','سماوي','blue','cyan'], hex: '#0A84FF' },
    { keys: ['أحمر','حمراء','احمر','نبيتي','red','crimson'], hex: '#FF453A' },
    { keys: ['أخضر','خضراء','اخضر','زمردي','green','emerald'], hex: '#1B6B46' },
    { keys: ['بنفسجي','موف','purple','violet'], hex: '#5E5CE6' },
    { keys: ['برتقالي','اورنج','orange'], hex: '#FF9F0A' },
    { keys: ['وردي','بمبي','pink','rose'], hex: '#FF375F' },
    { keys: ['رمادي','فضي','رصاصي','gray','grey','silver','titanium'], hex: '#636366' }
  ];

  function extractColors(cmd) {
    const lower = cmd.toLowerCase(), hits = [];
    COLOR_MAP.forEach(entry => { for (const k of entry.keys) { const pos = lower.indexOf(k); if (pos !== -1) { hits.push({ pos, hex: entry.hex }); break; } } });
    hits.sort((a, b) => a.pos - b.pos);
    return [...new Set(hits.map(h => h.hex))];
  }

  function showAiFeedback(msg, isError = false) {
    document.getElementById('aiFeedbackText').textContent = msg;
    document.getElementById('aiFeedbackLine').className = `ai-feedback-line show${isError ? ' err' : ''}`;
  }

  function executeSingleClause(clause, actionsDone) {
    const cmd = clause.trim(); if (!cmd) return;
    const isAr = state.lang === 'ar';

    if (/براند|brand/i.test(cmd)) {
      state.canvas.bgType = 'gradient'; state.canvas.bgColor = state.brand.primary; state.canvas.bgColor2 = state.brand.secondary; state.canvas.bgAngle = 135;
      actionsDone.push(isAr ? 'تطبيق ألوان البراند' : 'Applied Brand Kit colors'); return;
    }
    if (/هوامش الطباعة|طباعة|bleed/i.test(cmd) && !/a4/i.test(cmd)) {
      state.bleedEnabled = !state.bleedEnabled;
      document.getElementById('btnBleedToggle').classList.toggle('active', state.bleedEnabled);
      actionsDone.push(isAr ? (state.bleedEnabled ? 'إظهار هوامش الطباعة' : 'إخفاء هوامش الطباعة') : 'Toggled print bleed'); return;
    }
    if (/a4/i.test(cmd)) {
      resizeCanvasPreservingCenter(1240, 1754);
      state.bleedEnabled = true; document.getElementById('btnBleedToggle').classList.add('active');
      actionsDone.push(isAr ? 'مقاس طباعة A4 مع الهوامش' : 'Resized to A4 Print with bleed'); return;
    }
    if (/إعلان مطعم|اعلان مطعم|بوستر مطعم|restaurant|food|menu/i.test(cmd)) { loadTemplate('restaurant', true); actionsDone.push(isAr ? 'إعلان مطعم جاهز' : 'Restaurant promo created'); return; }
    if (/غلاف يوتيوب|صورة مصغرة|thumbnail/i.test(cmd)) { loadTemplate('yt-thumb', true); actionsDone.push(isAr ? 'غلاف يوتيوب 16:9' : 'YouTube thumbnail created'); return; }
    if (/قالب خصم|بوستر خصم|إعلان خصم|sale poster/i.test(cmd)) { loadTemplate('sale-30', true); actionsDone.push(isAr ? 'بوستر خصم 30%' : 'Sale poster created'); return; }

    if (/ستوري|ريلز|تيك توك|story|reels|9:16/i.test(cmd)) { resizeCanvasPreservingCenter(1080, 1920); actionsDone.push(isAr ? 'مقاس ستوري 9:16' : 'Resized 9:16'); }
    else if (/يوتيوب|غلاف|youtube|16:9/i.test(cmd)) { resizeCanvasPreservingCenter(1920, 1080); actionsDone.push(isAr ? 'مقاس يوتيوب 16:9' : 'Resized 16:9'); }
    else if (/بوست|إنستجرام|انستجرام|instagram|1:1/i.test(cmd) && !/قص|crop/i.test(cmd)) { resizeCanvasPreservingCenter(1080, 1080); actionsDone.push(isAr ? 'مقاس بوست 1:1' : 'Resized 1:1'); }

    if (/خلفية|خلفيه|background|bg/i.test(cmd) && !/امسح الخلفية|ازالة الخلفية|إزالة الخلفية|remove.*background/i.test(cmd)) {
      const cols = extractColors(cmd);
      if (/شفاف|transparent/i.test(cmd)) { state.canvas.bgType = 'transparent'; actionsDone.push(isAr ? 'خلفية شفافة' : 'Transparent bg'); }
      else if (cols.length >= 2) { state.canvas.bgType = 'gradient'; state.canvas.bgColor = cols[0]; state.canvas.bgColor2 = cols[1]; state.canvas.bgAngle = 135; actionsDone.push(isAr ? 'تدرج الخلفية' : 'Gradient bg'); }
      else if (cols.length === 1) { state.canvas.bgType = 'solid'; state.canvas.bgColor = cols[0]; actionsDone.push(isAr ? 'لون الخلفية' : 'Solid bg'); }
    }

    const textMatch = cmd.match(/(?:أضف|اضف|ضيف|اكتب|حط|ضع|add|write|create|put)\s+(?:عنوان|نص|كلمة|جملة|heading|title|text|headline)?\s*[:«"']?(.+)/i);
    if (textMatch && textMatch[1] && !/دائرة|دائره|مربع|مستطيل|نجمة|نجمه|شارة|بطاقة|زجاج|سهم|مثلث|تاج|circle|rect|square|star|badge|glass|arrow|crown|ظل|shadow/i.test(cmd)) {
      const cleanText = textMatch[1].replace(/^["'«]|["'»]$/g, '').trim();
      if (cleanText.length) { addTextLayer('heading', cleanText); actionsDone.push(isAr ? `إضافة نص: "${cleanText}"` : `Added text: "${cleanText}"`); return; }
    }

    const cols = extractColors(cmd);
    if (/بطاقة زجاج|زجاجي|glass/i.test(cmd)) { addShapeLayer('glass'); actionsDone.push(isAr ? 'بطاقة زجاجية' : 'Added glass card'); }
    else if (/(?:أضف|اضف|ضيف|ارسم|add|create).*(?:دائرة|دائره|circle)/i.test(cmd)) { addShapeLayer('circle', cols[0] || '#D4AF37'); actionsDone.push(isAr ? 'دائرة' : 'Added circle'); }
    else if (/(?:أضف|اضف|ضيف|ارسم|add|create).*(?:مربع|مستطيل|rect|square)/i.test(cmd)) { addShapeLayer('rect', cols[0] || '#0A84FF'); actionsDone.push(isAr ? 'مربع' : 'Added rect'); }
    else if (/(?:أضف|اضف|ضيف|ارسم|add|create).*(?:نجمة|نجمه|star)/i.test(cmd)) { addShapeLayer('star', cols[0] || '#D4AF37'); actionsDone.push(isAr ? 'نجمة' : 'Added star'); }
    else if (/(?:أضف|اضف|ضيف|ارسم|add|create).*(?:تاج|crown)/i.test(cmd)) { addIconLayer('crown', cols[0] || '#D4AF37'); actionsDone.push(isAr ? 'أيقونة تاج' : 'Added crown'); }

    const photos = state.layers.filter(l => l.type === 'image');
    const targetPhotos = (getSelectedLayer()?.type === 'image') ? [getSelectedLayer()] : photos;
    if (/امسح الخلفية|ازالة الخلفية|إزالة الخلفية|remove.*background|cutout/i.test(cmd)) {
      if (targetPhotos.length) { targetPhotos.forEach(p => { p.cutoutEnabled = true; p.cutoutColor = /سوداء|أسود|black/i.test(cmd) ? '#000000' : '#FFFFFF'; p.cutoutTol = 40; }); actionsDone.push(isAr ? 'عزل الخلفية' : 'Removed bg color'); }
      else actionsDone.push(isAr ? 'ارفع صورة أولاً' : 'Upload a photo first');
    }

    const filterChecks = [
      { id: 'cinematic', re: /سينمائي|cinematic/i }, { id: 'noir', re: /أبيض وأسود|ابيض واسود|black\s*(&|and)\s*white|noir/i },
      { id: 'warm', re: /دافئ|warm/i }, { id: 'vivid', re: /حيوي|vivid/i }, { id: 'apple', re: /apple clean/i },
      { id: 'matte', re: /مات|matte/i }, { id: 'moody', re: /درامي|moody/i }, { id: 'hdr', re: /hdr/i }
    ];
    for (const fc of filterChecks) {
      if (fc.re.test(cmd)) {
        const f = PHOTO_FILTERS.find(x => x.id === fc.id);
        if (targetPhotos.length && f) {
          targetPhotos.forEach(p => Object.assign(p, { filterId: f.id, exposure: f.exposure, brightness: f.brightness, contrast: f.contrast, saturation: f.saturation, warmth: f.warmth, hue: f.hue, blur: f.blur, vignette: f.vignette, fade: f.fade }));
          actionsDone.push(isAr ? `فلتر ${f.ar}` : `${f.name} filter`);
        } else actionsDone.push(isAr ? 'ارفع صورة أولاً' : 'Upload a photo first');
        break;
      }
    }
    if (targetPhotos.length) {
      if (/نور|سطوع|brighter/i.test(cmd)) { targetPhotos.forEach(p => { p.brightness = Math.min(200, (p.brightness ?? 100) + 18); }); actionsDone.push(isAr ? 'زيادة السطوع' : 'Brighter'); }
      if (/فينيت|vignette/i.test(cmd)) { targetPhotos.forEach(p => { p.vignette = Math.min(100, (p.vignette ?? 0) + 40); }); actionsDone.push(isAr ? 'فينيت' : 'Vignette'); }
      if (/بلور|ضباب|blur/i.test(cmd)) { targetPhotos.forEach(p => { p.blur = Math.min(20, (p.blur ?? 0) + 5); }); actionsDone.push(isAr ? 'ضبابية' : 'Blur'); }
    }

    const sel = getSelectedLayer();
    if (sel) {
      if (/وسطن|توسيط|center/i.test(cmd)) { sel.x = Math.round(state.canvas.width/2); sel.y = Math.round(state.canvas.height/2); actionsDone.push(isAr ? 'توسيط' : 'Centered'); }
      if (/كبر|bigger/i.test(cmd)) { if (sel.type === 'text') sel.fontSize = Math.min(280, Math.round(sel.fontSize*1.25)); else { sel.w = Math.round(sel.w*1.2); sel.h = Math.round(sel.h*1.2); } actionsDone.push(isAr ? 'تكبير' : 'Scaled up'); }
      if (/صغر|smaller/i.test(cmd)) { if (sel.type === 'text') sel.fontSize = Math.max(14, Math.round(sel.fontSize*0.8)); else { sel.w = Math.max(24, Math.round(sel.w*0.8)); sel.h = Math.max(24, Math.round(sel.h*0.8)); } actionsDone.push(isAr ? 'تصغير' : 'Scaled down'); }
      if (/ظل|shadow/i.test(cmd)) { sel.shadow = true; actionsDone.push(isAr ? 'ظل' : 'Shadow'); }
      if (/امسح|احذف|delete/i.test(cmd) && !/خلفية|background/i.test(cmd)) { deleteLayer(sel.id); actionsDone.push(isAr ? 'حذف' : 'Deleted'); }
      if (!/خلفية|background|أضف|اضف|add/i.test(cmd) && cols.length) {
        if (sel.type === 'text') { sel.color = cols[0]; actionsDone.push(isAr ? 'لون النص' : 'Text color'); }
        else if (sel.type === 'shape' || sel.type === 'icon' || sel.type === 'polygon') { sel.fill = cols[0]; actionsDone.push(isAr ? 'لون الشكل' : 'Shape color'); }
      }
    }
    if (/تراجع|undo/i.test(cmd)) { undo(); actionsDone.push(isAr ? 'تراجع' : 'Undone'); }
    if (/صدّر|تحميل|export/i.test(cmd)) { exportModal.classList.add('open'); actionsDone.push(isAr ? 'التصدير' : 'Export'); }
  }

  function runLocalAiCommand(rawCmd) {
    const actionsDone = [];
    const protectedCmd = rawCmd
      .replace(/(أسود|سوداء|اسود|أبيض|بيضاء|أزرق|أحمر|أخضر|ذهبي|ذهبية|بنفسجي|برتقالي|كحلي|رمادي)\s+و\s*(ذهبي|ذهبية|دهبي|أبيض|بيضاء|أسود|سوداء|أزرق|أحمر|أخضر|بنفسجي|برتقالي|فضي)/gi, '$1__COL__$2')
      .replace(/(black|white|blue|red|green|gold|dark|purple|navy|orange)\s+(?:and|&)\s+(gold|white|black|blue|red|green|purple|silver|orange)/gi, '$1__COL__$2');
    const clauses = protectedCmd
      .split(/\s*(?:,|،| ثم |\s+then\s+|\s+and\s+|\s+و(?=(?:أضف|اضف|ضيف|اكتب|حط|اعمل|خلي|غير|وسطن|كبر|صغر|فلتر|قص|امسح|ارسم|طبق)))/i)
      .map(s => s.replace(/__COL__/g, ' و ').trim()).filter(Boolean);
    clauses.forEach(c => executeSingleClause(c, actionsDone));
    if (actionsDone.length) { pushHistory(); renderAll(); showAiFeedback(`✓ ${actionsDone.join(' · ')}`); return true; }
    return false;
  }

  async function runGeminiByokCommand(cmd) {
    const key = state.ai.key.trim(), model = state.ai.model || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
    const systemPrompt = `Return ONLY valid JSON: {"summary":"short","actions":[...]}. Ops: setPreset(width,height), setBackground(bgType,bgColor,bgColor2,bgAngle), addText(text,fontSize,color,y), addShape(shape,fill,w,h), addIcon(iconId,fill), updateSelected(color,fill,fontSize,x,y,rotation,shadow), applyFilter(filterId), removePhotoBg(color). Canvas:${state.canvas.width}x${state.canvas.height}, selected:${getSelectedLayer()?.type||'none'}.`;
    try {
      const res = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\nCommand: ${cmd}` }] }], generationConfig: { temperature: 0.2, responseMimeType: 'application/json' } })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const parsed = JSON.parse((data?.candidates?.[0]?.content?.parts?.[0]?.text || '').replace(/```json|```/g, '').trim());
      if (!Array.isArray(parsed.actions)) throw new Error('Schema');
      parsed.actions.forEach(a => {
        if (a.op === 'setPreset' && a.width && a.height) resizeCanvasPreservingCenter(a.width, a.height);
        else if (a.op === 'setBackground') { state.canvas.bgType = a.bgType||'solid'; if (a.bgColor) state.canvas.bgColor = a.bgColor; if (a.bgColor2) state.canvas.bgColor2 = a.bgColor2; if (typeof a.bgAngle === 'number') state.canvas.bgAngle = a.bgAngle; }
        else if (a.op === 'addText' && a.text) { const l = addTextLayer('heading', a.text); if (a.fontSize) l.fontSize = a.fontSize; if (a.color) l.color = a.color; if (a.y) l.y = a.y; }
        else if (a.op === 'addShape' && a.shape) { const l = addShapeLayer(a.shape, a.fill||'#0A84FF'); if (a.w) l.w = a.w; if (a.h) l.h = a.h; }
        else if (a.op === 'addIcon' && a.iconId) addIconLayer(a.iconId, a.fill||'#D4AF37');
        else if (a.op === 'updateSelected') {
          const sel = getSelectedLayer();
          if (sel) { if (a.color && sel.type==='text') sel.color = a.color; if (a.fill && sel.type!=='text') sel.fill = a.fill; if (a.fontSize && sel.type==='text') sel.fontSize = a.fontSize; if (typeof a.x==='number') sel.x = a.x; if (typeof a.y==='number') sel.y = a.y; if (typeof a.shadow==='boolean') sel.shadow = a.shadow; }
        }
      });
      pushHistory(); renderAll(); showAiFeedback(`✓ Gemini AI: ${parsed.summary || 'Done'}`); return true;
    } catch (err) { return { error: err.message || 'Error' }; }
  }

  async function executeAiPrompt() {
    const input = document.getElementById('aiCommandInput'), cmd = input.value.trim(); if (!cmd) return;
    const btn = document.getElementById('btnAiRun'); btn.disabled = true;
    let handled = false, geminiErr = null;
    if (state.ai.key.trim()) { const r = await runGeminiByokCommand(cmd); if (r === true) handled = true; else if (r?.error) geminiErr = r.error; }
    if (!handled) handled = runLocalAiCommand(cmd);
    if (!handled) showAiFeedback(state.lang === 'ar' ? `جرب: "خلي الخلفية سوداء وذهبية واكتب خصم 50%" أو "طبق ألوان البراند"${geminiErr ? ` (${geminiErr})` : ''}` : `Try: "black & gold bg and write 50% Off" or "apply brand colors"${geminiErr ? ` (${geminiErr})` : ''}`, true);
    else input.value = '';
    btn.disabled = false;
  }

  /* Voice */
  const btnVoice = document.getElementById('btnVoice');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, isListening = false;
  btnVoice.addEventListener('click', () => {
    if (!SpeechRec) { showAiFeedback(state.lang === 'ar' ? 'الصوت غير مدعوم في هذا المتصفح — اكتب الأمر مباشرة' : 'Voice unsupported in this browser — type instead', true); return; }
    if (isListening && recognition) { recognition.stop(); return; }
    recognition = new SpeechRec(); recognition.lang = state.lang === 'ar' ? 'ar-EG' : 'en-US';
    recognition.onstart = () => { isListening = true; btnVoice.classList.add('listening'); showAiFeedback(state.lang === 'ar' ? 'جاري الاستماع...' : 'Listening...'); };
    recognition.onresult = (ev) => { document.getElementById('aiCommandInput').value = ev.results[0][0].transcript; executeAiPrompt(); };
    recognition.onerror = () => showAiFeedback(state.lang === 'ar' ? 'تأكد من السماح للميكروفون' : 'Check microphone permission', true);
    recognition.onend = () => { isListening = false; btnVoice.classList.remove('listening'); };
    try { recognition.start(); } catch { /* ignore */ }
  });

  function renderAiChips() {
    const c = document.getElementById('aiChips');
    c.innerHTML = I18N[state.lang].aiChips.map(x => `<button class="ai-chip">${escapeHtml(x)}</button>`).join('');
    c.querySelectorAll('.ai-chip').forEach(b => b.addEventListener('click', () => { document.getElementById('aiCommandInput').value = b.textContent; executeAiPrompt(); }));
  }

  /* ============================================================================
     11. EXPORT (PNG / JPG / WEBP + PURE VECTOR SVG + JSON PROJECT)
  ============================================================================ */
  const exportModal = document.getElementById('exportModal');

  function svgGradCoords(angleDeg) {
    const rad = ((angleDeg || 135) - 90) * Math.PI / 180;
    const x1 = 50 - Math.cos(rad) * 50, y1 = 50 - Math.sin(rad) * 50;
    const x2 = 50 + Math.cos(rad) * 50, y2 = 50 + Math.sin(rad) * 50;
    return `x1="${x1.toFixed(1)}%" y1="${y1.toFixed(1)}%" x2="${x2.toFixed(1)}%" y2="${y2.toFixed(1)}%"`;
  }

  function buildVectorSvg() {
    const { width: w, height: h, bgType, bgColor, bgColor2, bgAngle } = state.canvas;
    const defs = [
      `<filter id="dropShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.45"/></filter>`
    ];
    let body = '';
    if (bgType === 'solid') body += `<rect width="${w}" height="${h}" fill="${bgColor}"/>`;
    else if (bgType === 'gradient') {
      defs.push(`<linearGradient id="bgGrad" ${svgGradCoords(bgAngle)}><stop offset="0%" stop-color="${bgColor}"/><stop offset="100%" stop-color="${bgColor2}"/></linearGradient>`);
      body += `<rect width="${w}" height="${h}" fill="url(#bgGrad)"/>`;
    }
    state.layers.forEach((l, idx) => {
      if (!l.visible) return;
      const tf = `translate(${l.x} ${l.y}) rotate(${l.rotation || 0})`;
      const op = `opacity="${l.opacity ?? 1}"`;
      const flt = l.shadow ? ' filter="url(#dropShadow)"' : '';
      if (l.type === 'shape') {
        const hw = l.w / 2, hh = l.h / 2;
        let fillAttr = l.shape === 'glass' ? 'rgba(255,255,255,0.12)' : (l.fill || '#0A84FF');
        if (l.fillType === 'gradient' && l.shape !== 'glass') {
          const gid = `sg_${idx}`;
          defs.push(`<linearGradient id="${gid}" ${svgGradCoords(l.fillAngle)}><stop offset="0%" stop-color="${l.fill}"/><stop offset="100%" stop-color="${l.fill2 || '#5E5CE6'}"/></linearGradient>`);
          fillAttr = `url(#${gid})`;
        }
        const strokeAttr = l.shape === 'glass' ? 'rgba(255,255,255,0.25)' : (l.stroke || 'none');
        const sw = l.shape === 'glass' ? Math.max(2, l.strokeWidth || 2) : (l.strokeWidth || 0);
        if (l.shape === 'circle') body += `<ellipse transform="${tf}" ${op}${flt} rx="${hw}" ry="${hh}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        else if (l.shape === 'rect' || l.shape === 'badge' || l.shape === 'glass') {
          const rx = l.shape === 'badge' ? Math.min(l.w, l.h) / 2 : (l.radius || 0);
          body += `<rect transform="${tf}" ${op}${flt} x="${-hw}" y="${-hh}" width="${l.w}" height="${l.h}" rx="${rx}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'triangle') {
          body += `<polygon transform="${tf}" ${op}${flt} points="0,${-hh} ${hw},${hh} ${-hw},${hh}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'diamond') {
          body += `<polygon transform="${tf}" ${op}${flt} points="0,${-hh} ${hw},0 0,${hh} ${-hw},0" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'hex') {
          const r = Math.min(hw, hh), pts = [];
          for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 - Math.PI / 6; pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`); }
          body += `<polygon transform="${tf}" ${op}${flt} points="${pts.join(' ')}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'star') {
          const outerR = Math.min(hw, hh), innerR = outerR * 0.45, pts = [];
          for (let i = 0; i < 10; i++) { const r = i % 2 === 0 ? outerR : innerR; const a = (i * Math.PI) / 5 - Math.PI / 2; pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`); }
          body += `<polygon transform="${tf}" ${op}${flt} points="${pts.join(' ')}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'arrow') {
          const headW = Math.min(l.w * 0.42, l.h), sh = l.h * 0.18;
          const pts = `${-hw},${-sh} ${hw - headW},${-sh} ${hw - headW},${-hh} ${hw},0 ${hw - headW},${hh} ${hw - headW},${sh} ${-hw},${sh}`;
          body += `<polygon transform="${tf}" ${op}${flt} points="${pts}" fill="${fillAttr}" stroke="${strokeAttr}" stroke-width="${sw}"/>`;
        } else if (l.shape === 'line') {
          body += `<line transform="${tf}" ${op}${flt} x1="${-hw}" y1="0" x2="${hw}" y2="0" stroke="${l.fill || '#FFFFFF'}" stroke-width="${Math.max(4, l.h)}" stroke-linecap="round"/>`;
        }
      } else if (l.type === 'icon') {
        const ic = VECTOR_ICONS.find(x => x.id === l.iconId) || VECTOR_ICONS[0];
        const sx = (l.w / 24).toFixed(3), sy = (l.h / 24).toFixed(3);
        const iconStyle = ic.id === 'check' ? `fill="none" stroke="${l.fill || '#D4AF37'}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"` : `fill="${l.fill || '#D4AF37'}"`;
        body += `<g transform="${tf} scale(${sx} ${sy}) translate(-12 -12)" ${op}${flt}><path d="${ic.path}" ${iconStyle}/></g>`;
      } else if (l.type === 'text') {
        const fs = l.fontSize || 48, lh = fs * (l.lineHeight || 1.22);
        const lines = wrapTextLines(ctx, l.text, Math.max(40, l.w - 24));
        const totalH = lines.length * lh;
        let fillAttr = l.color || '#FFFFFF';
        if (l.gradText) {
          const gid = `tg_${idx}`;
          defs.push(`<linearGradient id="${gid}" ${svgGradCoords(120)}><stop offset="0%" stop-color="${l.color || '#FFFFFF'}"/><stop offset="100%" stop-color="${l.color2 || '#D4AF37'}"/></linearGradient>`);
          fillAttr = `url(#${gid})`;
        }
        const anchor = l.align === 'left' ? 'start' : (l.align === 'right' ? 'end' : 'middle');
        const ax = l.align === 'left' ? -l.w / 2 + 12 : (l.align === 'right' ? l.w / 2 - 12 : 0);
        const startY = -totalH / 2 + lh / 2;
        if (l.bgPill) {
          const pillH = Math.max(l.h, totalH + 28);
          body += `<rect transform="${tf}" ${op} x="${-l.w / 2}" y="${-pillH / 2}" width="${l.w}" height="${pillH}" rx="${Math.min(l.w, pillH) / 2}" fill="${l.bgColor || '#0A84FF'}"/>`;
        }
        const strokeTxt = (l.strokeWidth || 0) > 0 ? ` stroke="${l.strokeColor || '#000000'}" stroke-width="${l.strokeWidth * 2}" paint-order="stroke"` : '';
        const fam = escapeHtml((l.fontFamily || 'sans-serif').replace(/"/g, ''));
        lines.forEach((ln, i) => {
          body += `<text transform="${tf}" ${op}${flt} x="${ax}" y="${(startY + i * lh).toFixed(1)}" fill="${fillAttr}"${strokeTxt} font-size="${fs}" font-weight="${l.fontWeight || '700'}" font-family="${fam}" text-anchor="${anchor}" dominant-baseline="central">${escapeHtml(ln)}</text>`;
        });
      } else if (l.type === 'qr') {
        const { count, grid } = buildQrMatrix(l.text, l.ecc || 'M');
        const quiet = 3, sz = Math.min(l.w, l.h), cell = sz / (count + quiet * 2);
        const ox = -sz / 2 + quiet * cell, oy = -sz / 2 + quiet * cell;
        let rects = `<rect x="${-l.w / 2}" y="${-l.h / 2}" width="${l.w}" height="${l.h}" rx="12" fill="${l.bg || '#FFFFFF'}"/>`;
        for (let r = 0; r < count; r++) for (let col = 0; col < count; col++) {
          if (grid[r][col]) rects += `<rect x="${(ox + col * cell).toFixed(2)}" y="${(oy + r * cell).toFixed(2)}" width="${(cell + 0.2).toFixed(2)}" height="${(cell + 0.2).toFixed(2)}" fill="${l.fill || '#0A0A0C'}"/>`;
        }
        body += `<g transform="${tf}" ${op}>${rects}</g>`;
      } else if (l.type === 'image') {
        const src = resolveLayerSrc(l);
        if (src) {
          const hw = l.w / 2, hh = l.h / 2, cid = `clip_${idx}`;
          if (l.mask === 'circle') defs.push(`<clipPath id="${cid}"><ellipse cx="0" cy="0" rx="${hw}" ry="${hh}"/></clipPath>`);
          else if (l.mask === 'arch') { const r = Math.min(hw, hh); defs.push(`<clipPath id="${cid}"><path d="M${-hw},${hh} L${-hw},${-hh + r} A${r},${r} 0 0 1 ${hw},${-hh + r} L${hw},${hh} Z"/></clipPath>`); }
          else defs.push(`<clipPath id="${cid}"><rect x="${-hw}" y="${-hh}" width="${l.w}" height="${l.h}" rx="${l.radius || 0}"/></clipPath>`);
          body += `<g transform="${tf} scale(${l.flipH ? -1 : 1} ${l.flipV ? -1 : 1})" ${op}><image clip-path="url(#${cid})" x="${-hw}" y="${-hh}" width="${l.w}" height="${l.h}" href="${src}" preserveAspectRatio="xMidYMid slice"/></g>`;
        }
      } else if ((l.type === 'path' || l.type === 'polygon') && l.points?.length) {
        const sx = l.w / Math.max(1, l.origW), sy = l.h / Math.max(1, l.origH);
        const pts = l.points;
        let d = `M ${(pts[0].x * sx).toFixed(1)} ${(pts[0].y * sy).toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1], cur = pts[i];
          if (prev.outX !== undefined || cur.inX !== undefined) {
            d += ` C ${((prev.outX ?? prev.x) * sx).toFixed(1)} ${((prev.outY ?? prev.y) * sy).toFixed(1)}, ${((cur.inX ?? cur.x) * sx).toFixed(1)} ${((cur.inY ?? cur.y) * sy).toFixed(1)}, ${(cur.x * sx).toFixed(1)} ${(cur.y * sy).toFixed(1)}`;
          } else d += ` L ${(cur.x * sx).toFixed(1)} ${(cur.y * sy).toFixed(1)}`;
        }
        if (l.type === 'polygon') {
          const last = pts[pts.length - 1], first = pts[0];
          if (last.outX !== undefined || first.inX !== undefined) d += ` C ${((last.outX ?? last.x) * sx).toFixed(1)} ${((last.outY ?? last.y) * sy).toFixed(1)}, ${((first.inX ?? first.x) * sx).toFixed(1)} ${((first.inY ?? first.y) * sy).toFixed(1)}, ${(first.x * sx).toFixed(1)} ${(first.y * sy).toFixed(1)}`;
          d += ' Z';
          body += `<path transform="${tf}" ${op}${flt} d="${d}" fill="${l.fill || '#0A84FF'}" stroke="${l.stroke || 'none'}" stroke-width="${l.strokeWidth || 0}"/>`;
        } else {
          body += `<path transform="${tf}" ${op}${flt} d="${d}" fill="none" stroke="${l.color || '#0A84FF'}" stroke-width="${l.strokeWidth || 8}" stroke-linecap="round" stroke-linejoin="round"/>`;
        }
      }
    });
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${defs.join('')}</defs>${body}</svg>`;
  }

  function doExportImage() {
    const fmt = state.exportOpts.format || 'png';
    const name = (document.getElementById('exportFileName').value.trim() || 'numotix-studio-design').replace(/[^a-zA-Z0-9_\-\u0600-\u06FF]/g, '-');

    if (fmt === 'svg') {
      const blob = new Blob([buildVectorSvg()], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `${name}.svg`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      exportModal.classList.remove('open');
      showToast(state.lang === 'ar' ? `تم تحميل ${name}.svg` : `Downloaded ${name}.svg`);
      return;
    }
    if (fmt === 'pdf') {
      exportPrintPdf(name);
      return;
    }
    if (fmt === 'webm') {
      exportMotionVideo(name);
      return;
    }

    const scale = state.exportOpts.scale || 2;
    const quality = (state.exportOpts.quality || 92) / 100;
    const off = document.createElement('canvas'); off.width = state.canvas.width * scale; off.height = state.canvas.height * scale;
    const octx = off.getContext('2d'); octx.scale(scale, scale);
    if (fmt === 'jpeg' && state.canvas.bgType === 'transparent') { octx.fillStyle = '#FFFFFF'; octx.fillRect(0, 0, state.canvas.width, state.canvas.height); }
    drawSceneToContext(octx, state.canvas.width, state.canvas.height, false);
    const mime = fmt === 'jpeg' ? 'image/jpeg' : (fmt === 'webp' ? 'image/webp' : 'image/png');
    const ext = fmt === 'jpeg' ? 'jpg' : fmt;

    const trigger = (href, rev) => {
      const a = document.createElement('a'); a.href = href; a.download = `${name}.${ext}`;
      document.body.appendChild(a); a.click(); a.remove();
      if (rev) setTimeout(() => URL.revokeObjectURL(href), 2000);
      exportModal.classList.remove('open');
      showToast(state.lang === 'ar' ? `تم تحميل ${name}.${ext}` : `Downloaded ${name}.${ext}`);
    };
    if (off.toBlob) off.toBlob(b => b ? trigger(URL.createObjectURL(b), true) : trigger(off.toDataURL(mime, quality), false), mime, quality);
    else trigger(off.toDataURL(mime, quality), false);
  }

  function saveProjectJson() {
    const payload = JSON.parse(serializeState(true));
    payload.app = 'NUMOTIX Studio'; payload.version = '0.3-pro';
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'numotix-studio-project.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(state.lang === 'ar' ? 'تم حفظ ملف المشروع' : 'Project JSON saved');
  }

  /* ============================================================================
     12. GLOBAL EVENTS, SHORTCUTS & INIT
  ============================================================================ */
  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('btnLang').textContent = state.lang === 'ar' ? 'EN' : 'AR';
    document.getElementById('aiCommandInput').placeholder = t('aiPlaceholder');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    renderAiChips(); renderInspectorPanel();
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('iconSun').style.display = state.theme === 'dark' ? 'block' : 'none';
    document.getElementById('iconMoon').style.display = state.theme === 'light' ? 'block' : 'none';
  }
  function updateAiBadge() { document.getElementById('aiModeBadge').textContent = state.ai.key.trim() ? 'GEMINI BYOK' : 'LOCAL AI'; }
  function showToast(msg) {
    const stack = document.getElementById('toastStack'), el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 220); }, 2300);
  }

  document.querySelectorAll('.studio-pill').forEach(b => b.addEventListener('click', () => switchStudio(b.dataset.studio, false)));
  document.querySelectorAll('.rail-btn').forEach(b => b.addEventListener('click', () => setActiveTab(b.dataset.tab, false)));
  document.querySelectorAll('.dock-btn').forEach(b => b.addEventListener('click', () => {
    const same = state.activeTab === b.dataset.tab && inspectorPanel.classList.contains('mobile-open');
    if (same) inspectorPanel.classList.remove('mobile-open'); else setActiveTab(b.dataset.tab, true);
  }));
  document.getElementById('btnCloseMobilePanel').addEventListener('click', () => inspectorPanel.classList.remove('mobile-open'));
  document.getElementById('btnDismissAiFb').addEventListener('click', () => document.getElementById('aiFeedbackLine').classList.remove('show'));
  document.getElementById('btnFinishPen').addEventListener('click', finishPenPath);

  /* Contextual Taskbar buttons */
  document.getElementById('ctxCenter').addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.x = Math.round(state.canvas.width/2); s.y = Math.round(state.canvas.height/2); pushHistory(); renderCanvas(); } });
  document.getElementById('ctxDup').addEventListener('click', () => { const s = getSelectedLayer(); if (s) duplicateLayer(s.id); });
  document.getElementById('ctxFront').addEventListener('click', () => { const s = getSelectedLayer(); if (s) moveLayerOrder(s.id, 1); });
  document.getElementById('ctxShadow').addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.shadow = !s.shadow; pushHistory(); renderAll(); } });
  document.getElementById('ctxLock').addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.locked = !s.locked; pushHistory(); renderAll(); } });
  document.getElementById('ctxDel').addEventListener('click', () => { const s = getSelectedLayer(); if (s) deleteLayer(s.id); });

  const btnCompare = document.getElementById('btnCompareOriginal');
  const startCmp = () => { state.comparingOriginal = true; btnCompare.classList.add('active'); renderCanvas(); };
  const stopCmp = () => { if (!state.comparingOriginal) return; state.comparingOriginal = false; btnCompare.classList.remove('active'); renderCanvas(); };
  btnCompare.addEventListener('pointerdown', startCmp); btnCompare.addEventListener('pointerup', stopCmp); btnCompare.addEventListener('pointerleave', stopCmp); btnCompare.addEventListener('pointercancel', stopCmp);

  document.getElementById('btnUndo').addEventListener('click', undo);
  document.getElementById('btnRedo').addEventListener('click', redo);
  document.getElementById('btnLang').addEventListener('click', () => { state.lang = state.lang === 'en' ? 'ar' : 'en'; safeSet('numotix_studio_lang', state.lang); applyLanguage(); });
  document.getElementById('btnTheme').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; safeSet('numotix_studio_theme', state.theme); applyTheme(); });
  document.getElementById('btnSnapToggle').addEventListener('click', (e) => { state.snapEnabled = !state.snapEnabled; e.currentTarget.classList.toggle('active', state.snapEnabled); });
  document.getElementById('btnGridToggle').addEventListener('click', (e) => { state.gridEnabled = !state.gridEnabled; e.currentTarget.classList.toggle('active', state.gridEnabled); renderCanvas(); });
  document.getElementById('btnBleedToggle').addEventListener('click', (e) => { state.bleedEnabled = !state.bleedEnabled; e.currentTarget.classList.toggle('active', state.bleedEnabled); renderCanvas(); });
  document.getElementById('btnPreviewToggle').addEventListener('click', toggleCleanPreview);

  function toggleCleanPreview() {
    state.cleanPreview = !state.cleanPreview;
    document.getElementById('appShell').classList.toggle('clean-preview', state.cleanPreview);
    document.getElementById('btnPreviewToggle').classList.toggle('active', state.cleanPreview);
    setTimeout(() => { fitCanvasToViewport(); renderCanvas(); }, 40);
  }

  document.getElementById('btnZoomIn').addEventListener('click', () => { state.zoom = Math.min(2.5, +(state.zoom + 0.15).toFixed(2)); applyCanvasDisplaySize(); renderCanvas(); });
  document.getElementById('btnZoomOut').addEventListener('click', () => { state.zoom = Math.max(0.35, +(state.zoom - 0.15).toFixed(2)); applyCanvasDisplaySize(); renderCanvas(); });
  document.getElementById('btnZoomFit').addEventListener('click', () => { fitCanvasToViewport(); renderCanvas(); });

  document.getElementById('btnAiRun').addEventListener('click', executeAiPrompt);
  document.getElementById('aiCommandInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') executeAiPrompt(); });

  document.getElementById('photoUploadInput').addEventListener('change', (e) => { const f = e.target.files?.[0]; if (f) handleImageFile(f); e.target.value = ''; });
  document.getElementById('projectUploadInput').addEventListener('change', (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => { restoreSnapshot(ev.target.result); pushHistory(); exportModal.classList.remove('open'); showToast(state.lang === 'ar' ? 'تم فتح المشروع' : 'Project loaded'); };
    reader.readAsText(f); e.target.value = '';
  });

  document.getElementById('btnExportOpen').addEventListener('click', () => exportModal.classList.add('open'));
  document.getElementById('btnCloseExport').addEventListener('click', () => exportModal.classList.remove('open'));
  exportModal.addEventListener('click', (e) => { if (e.target === exportModal) exportModal.classList.remove('open'); });
  document.querySelectorAll('#exportFormatSeg .seg-btn').forEach(btn => btn.addEventListener('click', () => {
    state.exportOpts.format = btn.dataset.fmt;
    document.querySelectorAll('#exportFormatSeg .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('exportQualityRow').style.display = (btn.dataset.fmt === 'jpeg' || btn.dataset.fmt === 'webp') ? 'flex' : 'none';
    document.getElementById('exportScaleRow').style.display = (btn.dataset.fmt === 'svg' || btn.dataset.fmt === 'webm') ? 'none' : 'flex';
  }));
  document.querySelectorAll('#exportScaleSeg .seg-btn').forEach(btn => btn.addEventListener('click', () => {
    state.exportOpts.scale = Number(btn.dataset.scale);
    document.querySelectorAll('#exportScaleSeg .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
  }));
  document.getElementById('exportQualityRange').addEventListener('input', (e) => { state.exportOpts.quality = Number(e.target.value); document.getElementById('exportQualityVal').textContent = `${e.target.value}%`; });
  document.getElementById('btnDoExport').addEventListener('click', doExportImage);
  document.getElementById('btnSaveProject').addEventListener('click', saveProjectJson);
  document.getElementById('btnLoadProject').addEventListener('click', () => document.getElementById('projectUploadInput').click());

  /* AI Modal */
  const aiModal = document.getElementById('aiModal'), aiTestStatus = document.getElementById('aiTestStatus');
  function openAiModal() { document.getElementById('geminiKeyInput').value = state.ai.key; document.getElementById('geminiModelSelect').value = state.ai.model; aiTestStatus.style.display = 'none'; aiModal.classList.add('open'); }
  document.getElementById('btnAiSettings').addEventListener('click', openAiModal);
  document.getElementById('aiModeBadge').addEventListener('click', openAiModal);
  document.getElementById('btnCloseAiModal').addEventListener('click', () => aiModal.classList.remove('open'));
  aiModal.addEventListener('click', (e) => { if (e.target === aiModal) aiModal.classList.remove('open'); });
  document.getElementById('btnTestGeminiKey').addEventListener('click', async () => {
    const key = document.getElementById('geminiKeyInput').value.trim(), model = document.getElementById('geminiModelSelect').value;
    aiTestStatus.style.display = 'block';
    if (!key) { aiTestStatus.style.color = 'var(--danger)'; aiTestStatus.textContent = state.lang === 'ar' ? 'أدخل مفتاح Gemini أولاً.' : 'Enter a Gemini API key first.'; return; }
    aiTestStatus.style.color = 'var(--text-secondary)'; aiTestStatus.textContent = state.lang === 'ar' ? 'جاري الاختبار...' : 'Testing...';
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'OK' }] }] })
      });
      aiTestStatus.style.color = res.ok ? 'var(--success)' : 'var(--danger)';
      aiTestStatus.textContent = res.ok ? (state.lang === 'ar' ? '✓ المفتاح شغال 100%!' : '✓ API Key connected!') : `HTTP ${res.status}`;
    } catch { aiTestStatus.style.color = 'var(--danger)'; aiTestStatus.textContent = state.lang === 'ar' ? 'تعذر الاتصال — الوضع المحلي شغال.' : 'Offline — Local AI active.'; }
  });
  document.getElementById('btnSaveGeminiKey').addEventListener('click', () => {
    state.ai.key = document.getElementById('geminiKeyInput').value.trim();
    state.ai.model = document.getElementById('geminiModelSelect').value;
    safeSet('numotix_studio_gemini_key', state.ai.key); safeSet('numotix_studio_gemini_model', state.ai.model);
    updateAiBadge(); aiModal.classList.remove('open'); showToast(state.ai.key ? 'Gemini BYOK saved' : 'Local AI active');
  });
  document.getElementById('btnClearGeminiKey').addEventListener('click', () => {
    state.ai.key = ''; document.getElementById('geminiKeyInput').value = ''; safeSet('numotix_studio_gemini_key', '');
    updateAiBadge(); aiModal.classList.remove('open'); showToast(state.lang === 'ar' ? 'الوضع المحلي المجاني مفعل' : 'Switched to Local AI');
  });


  /* ============================================================================
     13. V0.3 PRO ENGINES: COLOR STUDIO, EYEDROPPER, AI BG REMOVAL & AI IMAGE GEN
  ============================================================================ */
  const csModal = document.getElementById('colorStudioModal');
  const csSvCanvas = document.getElementById('csSvCanvas');
  const csSvCtx = csSvCanvas.getContext('2d');
  const csState = { h: 210, s: 96, v: 100, a: 1, onApply: null };

  function hsvToRgb(h, s, v) {
    s /= 100; v /= 100;
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }
  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = 60 * (((g - b) / d) % 6);
      else if (max === g) h = 60 * ((b - r) / d + 2);
      else h = 60 * ((r - g) / d + 4);
    }
    if (h < 0) h += 360;
    return { h: Math.round(h), s: Math.round(max === 0 ? 0 : (d / max) * 100), v: Math.round(max * 100) };
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }
  function hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0]; else if (h < 120) [r, g, b] = [x, c, 0]; else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c]; else if (h < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }
  function rgbToHex(r, g, b) { return '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase(); }

  function renderColorStudioUI() {
    const w = csSvCanvas.width, h = csSvCanvas.height;
    const base = hsvToRgb(csState.h, 100, 100);
    csSvCtx.fillStyle = `rgb(${base.r},${base.g},${base.b})`;
    csSvCtx.fillRect(0, 0, w, h);
    const wg = csSvCtx.createLinearGradient(0, 0, w, 0);
    wg.addColorStop(0, '#FFFFFF'); wg.addColorStop(1, 'rgba(255,255,255,0)');
    csSvCtx.fillStyle = wg; csSvCtx.fillRect(0, 0, w, h);
    const bg = csSvCtx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, '#000000');
    csSvCtx.fillStyle = bg; csSvCtx.fillRect(0, 0, w, h);

    const dot = document.getElementById('csSvDot');
    dot.style.left = `${csState.s}%`; dot.style.top = `${100 - csState.v}%`;
    document.getElementById('csHueRange').value = csState.h;
    document.getElementById('csAlphaRange').value = Math.round(csState.a * 100);
    document.getElementById('csAlphaVal').textContent = `${Math.round(csState.a * 100)}%`;

    const rgb = hsvToRgb(csState.h, csState.s, csState.v);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    const outColor = csState.a < 0.995 ? `rgba(${rgb.r},${rgb.g},${rgb.b},${csState.a.toFixed(2)})` : hex;
    document.getElementById('csHex').value = hex;
    document.getElementById('csR').value = rgb.r; document.getElementById('csG').value = rgb.g; document.getElementById('csB').value = rgb.b;
    document.getElementById('csH').value = hsl.h; document.getElementById('csS').value = hsl.s; document.getElementById('csL').value = hsl.l;
    document.getElementById('csPreviewBox').style.background = outColor;
    document.getElementById('csPreviewText').textContent = outColor;

    // 10-Step Shades & Tints Ramp (Lightest Tint -> Pure -> Darkest Shade)
    const rampWrap = document.getElementById('csShadesRamp');
    if (rampWrap) {
      const ramp = [];
      for (let i = 0; i < 10; i++) {
        const lVal = Math.round(92 - i * 9);
        const rc = hslToRgb(hsl.h, Math.max(12, hsl.s), lVal);
        ramp.push(rgbToHex(rc.r, rc.g, rc.b));
      }
      rampWrap.innerHTML = ramp.map(hx => `<button class="shade-cell" style="background:${hx}" data-shx="${hx}" title="${hx}"></button>`).join('');
      rampWrap.querySelectorAll('[data-shx]').forEach(b => b.addEventListener('click', () => {
        const rgb2 = hexToRgb(b.dataset.shx); Object.assign(csState, rgbToHsv(rgb2.r, rgb2.g, rgb2.b)); renderColorStudioUI();
      }));
    }
    // Harmonies: Complementary, Analogous (-30, +30), Triadic (+120, +240), Tint, Shade
    const harmAngles = [0, 180, 30, 330, 120, 240];
    const harms = harmAngles.map(off => {
      const c = hsvToRgb((csState.h + off) % 360, csState.s, csState.v);
      return rgbToHex(c.r, c.g, c.b);
    });
    harms.push(rgbToHex(...Object.values(hsvToRgb(csState.h, Math.max(10, csState.s - 35), Math.min(100, csState.v + 20)))));
    harms.push(rgbToHex(...Object.values(hsvToRgb(csState.h, csState.s, Math.max(15, csState.v - 35)))));
    const hWrap = document.getElementById('csHarmonies');
    hWrap.innerHTML = harms.map(hx => `<button class="cs-harmony-chip" style="background:${hx}" data-hx="${hx}" title="${hx}"></button>`).join('');
    hWrap.querySelectorAll('[data-hx]').forEach(b => b.addEventListener('click', () => {
      const rgb2 = hexToRgb(b.dataset.hx);
      Object.assign(csState, rgbToHsv(rgb2.r, rgb2.g, rgb2.b));
      renderColorStudioUI();
    }));
  }

  function openProColorStudio(initialColor, onApply) {
    const rgb = hexToRgb(toHexSafe(initialColor || '#0A84FF'));
    Object.assign(csState, rgbToHsv(rgb.r, rgb.g, rgb.b), { a: 1, onApply: onApply || null });
    renderColorStudioUI();
    csModal.classList.add('open');
  }

  function sampleCanvasColorAt(cx, cy) {
    try {
      const px = Math.max(0, Math.min(canvasEl.width - 1, Math.round(cx)));
      const py = Math.max(0, Math.min(canvasEl.height - 1, Math.round(cy)));
      const d = ctx.getImageData(px, py, 1, 1).data;
      return rgbToHex(d[0], d[1], d[2]);
    } catch { return '#0A84FF'; }
  }

  function startEyedropper(cb) {
    state.eyedropperCallback = cb || null;
    setToolMode('eyedropper');
    canvasEl.style.cursor = 'crosshair';
    if (window.innerWidth <= 900) inspectorPanel.classList.remove('mobile-open');
    showToast(state.lang === 'ar' ? 'اضغط على أي نقطة في التصميم لالتقاط لونها' : 'Tap anywhere on canvas to pick color');
  }

  const csSvWrap = document.getElementById('csSvWrap');
  let csDragging = false;
  const pickSv = (e) => {
    const r = csSvWrap.getBoundingClientRect();
    csState.s = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 100);
    csState.v = Math.round((1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))) * 100);
    renderColorStudioUI();
  };
  csSvWrap.addEventListener('pointerdown', (e) => { csDragging = true; pickSv(e); });
  window.addEventListener('pointermove', (e) => { if (csDragging) pickSv(e); });
  window.addEventListener('pointerup', () => { csDragging = false; });

  document.getElementById('csHueRange').addEventListener('input', (e) => { csState.h = Number(e.target.value); renderColorStudioUI(); });
  document.getElementById('csAlphaRange').addEventListener('input', (e) => { csState.a = Number(e.target.value) / 100; renderColorStudioUI(); });
  document.getElementById('csHex').addEventListener('change', (e) => {
    const v = e.target.value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(v)) { const rgb = hexToRgb(v); Object.assign(csState, rgbToHsv(rgb.r, rgb.g, rgb.b)); renderColorStudioUI(); }
  });
  ['csR', 'csG', 'csB'].forEach(id => document.getElementById(id).addEventListener('change', () => {
    const r = +document.getElementById('csR').value || 0, g = +document.getElementById('csG').value || 0, b = +document.getElementById('csB').value || 0;
    Object.assign(csState, rgbToHsv(r, g, b)); renderColorStudioUI();
  }));
  ['csH', 'csS', 'csL'].forEach(id => document.getElementById(id).addEventListener('change', () => {
    const rgb = hslToRgb(+document.getElementById('csH').value || 0, +document.getElementById('csS').value || 0, +document.getElementById('csL').value || 50);
    Object.assign(csState, rgbToHsv(rgb.r, rgb.g, rgb.b)); renderColorStudioUI();
  }));
  document.getElementById('btnCloseColorStudio').addEventListener('click', () => csModal.classList.remove('open'));
  csModal.addEventListener('click', (e) => { if (e.target === csModal) csModal.classList.remove('open'); });
  document.getElementById('btnCsEyedropper').addEventListener('click', () => {
    csModal.classList.remove('open');
    startEyedropper((hex) => { openProColorStudio(hex, csState.onApply); });
  });
  document.getElementById('btnApplyColorStudio').addEventListener('click', () => {
    const rgb = hsvToRgb(csState.h, csState.s, csState.v);
    const outColor = csState.a < 0.995 ? `rgba(${rgb.r},${rgb.g},${rgb.b},${csState.a.toFixed(2)})` : rgbToHex(rgb.r, rgb.g, rgb.b);
    if (csState.onApply) csState.onApply(outColor);
    else {
      const s = getSelectedLayer();
      if (s && s.type === 'text') s.color = outColor;
      else if (s && (s.type === 'shape' || s.type === 'icon' || s.type === 'polygon')) s.fill = outColor;
      else { state.canvas.bgType = 'solid'; state.canvas.bgColor = outColor; }
      pushHistory(); renderAll();
    }
    csModal.classList.remove('open');
  });

  /* Real In-Browser AI Background Removal (@imgly/background-removal) + Smart Offline Fallback */
  function runOfflineEdgeCutout(img) {
    if (typeof computeSmartBorderCutout === 'function') {
      return computeSmartBorderCutout(img, 36, 2, false);
    }
    const off = document.createElement('canvas'); off.width = img.naturalWidth || img.width; off.height = img.naturalHeight || img.height;
    off.getContext('2d').drawImage(img, 0, 0);
    return off.toDataURL('image/png');
  }

  async function runRealAiBackgroundRemoval(layer) {
    const prog = document.getElementById('aiBgProgress');
    const btn = document.getElementById('btnAiBgRemove');
    const src = resolveLayerSrc(layer);
    if (!src) return;
    if (prog) { prog.style.display = 'block'; prog.textContent = state.lang === 'ar' ? 'جاري تحميل محرك إزالة الخلفية بالـ AI داخل المتصفح...' : 'Loading in-browser AI segmentation model...'; }
    if (btn) btn.disabled = true;
    try {
      const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm');
      const removeBg = mod.removeBackground || mod.default;
      if (typeof removeBg !== 'function') throw new Error('API unavailable');
      if (prog) prog.textContent = state.lang === 'ar' ? 'جاري قص الشخص/المنتج بدقة داخل جهازك...' : 'Removing background locally on your device...';
      const blob = await removeBg(src);
      const dataUrl = await new Promise((res, rej) => {
        const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob);
      });
      if (!layer.origAssetId) layer.origAssetId = layer.assetId;
      layer.assetId = registerImageAsset(dataUrl);
      layer.cutoutEnabled = false;
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إزالة الخلفية بالـ AI بنجاح!' : 'AI background removed!'); });
    } catch {
      // Offline / sandbox fallback: smart 4-corner auto-edge cutout
      const rawImg = imageCache.get(src);
      if (rawImg) {
        const cutUrl = runOfflineEdgeCutout(rawImg);
        if (!layer.origAssetId) layer.origAssetId = layer.assetId;
        layer.assetId = registerImageAsset(cutUrl);
        preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إزالة الخلفية بالوضع المحلي الذكي' : 'Background removed (offline smart cutout)'); });
      }
    } finally {
      if (btn) btn.disabled = false;
      if (prog) prog.style.display = 'none';
    }
  }

  /* One-Tap Replace Background Studio */
  let pendingBgLayerId = null;
  function applyReplaceBackground(layer, preset) {
    if (preset === 'upload') {
      pendingBgLayerId = layer.id;
      document.getElementById('bgPhotoUploadInput').click();
      return;
    }
    if (preset === 'white') { state.canvas.bgType = 'solid'; state.canvas.bgColor = '#FFFFFF'; }
    else if (preset === 'obsidian') { state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#0A0A0C'; state.canvas.bgColor2 = '#2B220F'; state.canvas.bgAngle = 135; }
    else if (preset === 'cobalt') { state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#060A17'; state.canvas.bgColor2 = '#143668'; state.canvas.bgAngle = 135; }
    else if (preset === 'golden') { state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#2A0E1C'; state.canvas.bgColor2 = '#C8562F'; state.canvas.bgAngle = 135; }
    else if (preset === 'blur-self') {
      const idx = state.layers.findIndex(x => x.id === layer.id);
      const clone = {
        ...JSON.parse(JSON.stringify(layer)),
        id: uid('img_bg'), name: state.lang === 'ar' ? 'خلفية ضبابية' : 'Blurred Backdrop',
        assetId: layer.origAssetId || layer.assetId,
        x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w: state.canvas.width, h: state.canvas.height, blur: 14, cutoutEnabled: false, mask: 'rect', radius: 0
      };
      state.layers.splice(Math.max(0, idx), 0, clone);
    }
    pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تم تبديل الخلفية' : 'Background replaced');
  }

  document.getElementById('bgPhotoUploadInput').addEventListener('change', (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = ev.target.result;
      const assetId = registerImageAsset(src);
      const img = new Image();
      img.onload = () => {
        imageCache.set(src, img);
        const idx = state.layers.findIndex(x => x.id === pendingBgLayerId);
        const bgLayer = {
          id: uid('img_bg'), type: 'image', name: state.lang === 'ar' ? 'صورة خلفية' : 'Custom Backdrop',
          assetId, origAssetId: assetId,
          x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
          w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1,
          exposure: 0, brightness: 100, contrast: 100, saturation: 100, warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0,
          radius: 0, mask: 'rect', photoZoom: 100, healSpots: [], cutoutEnabled: false, cutoutColor: '#FFFFFF', cutoutTol: 36,
          flipH: false, flipV: false, filterId: 'none', blendMode: 'source-over', visible: true, locked: false
        };
        state.layers.splice(Math.max(0, idx), 0, bgLayer);
        pushHistory(); renderAll();
        showToast(state.lang === 'ar' ? 'تمت إضافة صورة الخلفية' : 'Custom backdrop added');
      };
      img.src = src;
    };
    reader.readAsDataURL(f); e.target.value = '';
  });

  /* AI Image Generation (BYOK · Gemini / Imagen API · $0 Host Cost) */
  document.getElementById('btnGenAiImage').addEventListener('click', async () => {
    const promptEl = document.getElementById('aiImgPrompt');
    const styleEl = document.getElementById('aiImgStyle');
    const statusEl = document.getElementById('aiImgGenStatus');
    const key = document.getElementById('geminiKeyInput').value.trim() || state.ai.key.trim();
    const rawPrompt = promptEl.value.trim();
    statusEl.style.display = 'block';
    if (!key) { statusEl.style.color = 'var(--danger)'; statusEl.textContent = state.lang === 'ar' ? 'أدخل مفتاح Gemini API الخاص بك أولاً (BYOK).' : 'Paste your Gemini API key above first (BYOK).'; return; }
    if (!rawPrompt) { statusEl.style.color = 'var(--danger)'; statusEl.textContent = state.lang === 'ar' ? 'اكتب وصف الصورة المطلوبة أولاً.' : 'Enter an image description first.'; return; }
    statusEl.style.color = 'var(--text-secondary)'; statusEl.textContent = state.lang === 'ar' ? 'جاري توليد الصورة بالـ AI...' : 'Generating AI image...';
    const fullPrompt = `${rawPrompt}, ${styleEl.value}`;
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(key)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instances: [{ prompt: fullPrompt }], parameters: { sampleCount: 1 } })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
      if (!b64) throw new Error('No image returned');
      const dataUrl = `data:image/png;base64,${b64}`;
      const assetId = registerImageAsset(dataUrl);
      const img = new Image();
      img.onload = () => {
        imageCache.set(dataUrl, img);
        const dim = Math.round(Math.min(state.canvas.width, state.canvas.height) * 0.85);
        const layer = {
          id: uid('img_ai'), type: 'image', name: rawPrompt.slice(0, 20),
          assetId, origAssetId: assetId, x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
          w: dim, h: dim, rotation: 0, opacity: 1, exposure: 0, brightness: 100, contrast: 100, saturation: 100,
          warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0, radius: 0, mask: 'rect', photoZoom: 100,
          healSpots: [], cutoutEnabled: false, cutoutColor: '#FFFFFF', cutoutTol: 36, flipH: false, flipV: false,
          filterId: 'none', blendMode: 'source-over', visible: true, locked: false
        };
        state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
        aiModal.classList.remove('open');
        showToast(state.lang === 'ar' ? 'تمت إضافة الصورة المولدة بالـ AI!' : 'AI image added to canvas!');
      };
      img.src = dataUrl;
    } catch (err) {
      statusEl.style.color = 'var(--danger)';
      statusEl.textContent = state.lang === 'ar'
        ? `تعذر التوليد (${err.message}). تأكد أن مفتاح Gemini مفعل عليه Imagen API.`
        : `Generation failed (${err.message}). Ensure your Gemini key has Imagen API enabled.`;
    }
  });


  /* ============================================================================
     14. V0.4 ULTRA ENGINES: CURVES, BOOLEAN, QR, RULERS, PRINT PDF, MOTION & PROJECTS
  ============================================================================ */
  function drawCurvePreview(layer) {
    const cv = document.getElementById('curveCanvas');
    if (!cv) return;
    const c = cv.getContext('2d'), w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.1)'; c.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      c.beginPath(); c.moveTo((w / 4) * i, 0); c.lineTo((w / 4) * i, h); c.stroke();
      c.beginPath(); c.moveTo(0, (h / 4) * i); c.lineTo(w, (h / 4) * i); c.stroke();
    }
    c.strokeStyle = 'rgba(255,255,255,0.22)'; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(0, h); c.lineTo(w, 0); c.stroke(); c.setLineDash([]);
    const ch = layer?.curves?.[state.activeCurveChannel] || { s: 0, m: 0, h: 0 };
    const col = state.activeCurveChannel === 'r' ? '#FF453A' : state.activeCurveChannel === 'g' ? '#30D158' : state.activeCurveChannel === 'b' ? '#0A84FF' : '#FFFFFF';
    c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const t = x / w;
      const adj = ((ch.s || 0) * Math.pow(1 - t, 2) * t * 3 + (ch.m || 0) * 4 * t * (1 - t) + (ch.h || 0) * Math.pow(t, 2) * (1 - t) * 3) / 180;
      const y = h - Math.max(0, Math.min(1, t + adj)) * h;
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }

  /* Boolean Compound Vector Layer (Union / Subtract / Intersect) */
  function applyBooleanOp(op) {
    const selShapes = state.layers.filter(l => (state.selectedIds.includes(l.id) || l.id === state.selectedId) && l.type === 'shape');
    if (selShapes.length < 2) {
      showToast(state.lang === 'ar' ? 'حدد شكلين بـ Shift+Click أولاً للدمج أو القص' : 'Shift+Click 2 shapes first for Boolean op');
      return;
    }
    const [a, b] = selShapes.slice(0, 2);
    const cx = Math.round((a.x + b.x) / 2), cy = Math.round((a.y + b.y) / 2);
    const minX = Math.min(a.x - a.w / 2, b.x - b.w / 2), maxX = Math.max(a.x + a.w / 2, b.x + b.w / 2);
    const minY = Math.min(a.y - a.h / 2, b.y - b.h / 2), maxY = Math.max(a.y + a.h / 2, b.y + b.h / 2);
    const comp = {
      id: uid('bool'), type: 'boolean', op, name: `Boolean (${op})`,
      x: cx, y: cy, w: Math.max(40, Math.round(maxX - minX)), h: Math.max(40, Math.round(maxY - minY)),
      a: { ...a, x: a.x - cx, y: a.y - cy },
      b: { ...b, x: b.x - cx, y: b.y - cy },
      rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false
    };
    state.layers = state.layers.filter(l => l.id !== a.id && l.id !== b.id);
    state.layers.push(comp);
    state.selectedId = comp.id; state.selectedIds = [comp.id];
    pushHistory(); renderAll();
    showToast(`Boolean ${op} applied`);
  }

  function drawBooleanLayer(c, layer) {
    const pad = 40, ow = Math.max(60, Math.round(layer.w + pad * 2)), oh = Math.max(60, Math.round(layer.h + pad * 2));
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const oc = off.getContext('2d');
    oc.save(); oc.translate(ow / 2 + layer.a.x, oh / 2 + layer.a.y); oc.rotate(((layer.a.rotation || 0) * Math.PI) / 180);
    drawShapeLayer(oc, layer.a); oc.restore();
    oc.save();
    oc.globalCompositeOperation = layer.op === 'subtract' ? 'destination-out' : (layer.op === 'intersect' ? 'source-in' : 'source-over');
    oc.translate(ow / 2 + layer.b.x, oh / 2 + layer.b.y); oc.rotate(((layer.b.rotation || 0) * Math.PI) / 180);
    drawShapeLayer(oc, layer.b); oc.restore();
    c.drawImage(off, -ow / 2, -oh / 2);
  }

  /* Deterministic Visual QR Matrix Generator (Zero External Libs) */
  function addQrLayer(text) {
    const layer = {
      id: uid('qr'), type: 'qr', name: 'QR: ' + text.slice(0, 14), text,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: 240, h: 240, fill: '#FFFFFF', bg: '#141417',
      rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false
    };
    state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تمت إضافة رمز QR' : 'QR Code added');
  }

  function buildQrMatrix(text, ecc = 'M') {
    const payload = String(text || 'https://numotix.com').trim() || 'https://numotix.com';
    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, ecc === 'H' ? 'H' : 'M');
        const utf8 = unescape(encodeURIComponent(payload));
        qr.addData(utf8, 'Byte');
        qr.make();
        const count = qr.getModuleCount();
        const grid = [];
        for (let r = 0; r < count; r++) {
          const row = [];
          for (let col = 0; col < count; col++) row.push(qr.isDark(r, col) ? 1 : 0);
          grid.push(row);
        }
        return { count, grid, scannable: true };
      } catch { /* fallback below */ }
    }
    const n = 21, grid = Array.from({ length: n }, () => Array(n).fill(0));
    const putFinder = (gx, gy) => {
      for (let r = 0; r < 7; r++) for (let col = 0; col < 7; col++) {
        grid[gy + r][gx + col] = (r === 0 || r === 6 || col === 0 || col === 6 || (r >= 2 && r <= 4 && col >= 2 && col <= 4)) ? 1 : 0;
      }
    };
    putFinder(0, 0); putFinder(n - 7, 0); putFinder(0, n - 7);
    return { count: n, grid, scannable: false };
  }

  function drawQrLayer(c, layer) {
    const { count, grid } = buildQrMatrix(layer.text, layer.ecc || 'M');
    const quiet = 3; // ISO quiet zone margin for instant phone scanning
    const size = Math.min(layer.w, layer.h);
    const cell = size / (count + quiet * 2);
    const ox = -size / 2 + quiet * cell, oy = -size / 2 + quiet * cell;
    c.fillStyle = layer.bg || '#FFFFFF';
    drawRoundedRectPath(c, -layer.w / 2, -layer.h / 2, layer.w, layer.h, 12);
    c.fill();
    c.fillStyle = layer.fill || '#0A0A0C';
    const drawCell = cell + 0.35; // overlap slightly to avoid subpixel seams
    for (let r = 0; r < count; r++) {
      for (let col = 0; col < count; col++) {
        if (grid[r][col]) c.fillRect(ox + col * cell, oy + r * cell, drawCell, drawCell);
      }
    }
  }

  /* Rulers & Smart Guides Overlay */
  function drawRulersAndGuides(c, w, h) {
    const inv = 1 / Math.max(0.2, state.fitScale * state.zoom);
    const rw = 22 * inv;
    c.save();
    c.fillStyle = 'rgba(20,20,24,0.85)'; c.fillRect(0, 0, w, rw); c.fillRect(0, 0, rw, h);
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.fillStyle = '#A1A1AA';
    c.font = `${Math.round(9 * inv)}px ui-monospace, monospace`; c.lineWidth = inv;
    for (let x = 0; x <= w; x += 100) {
      c.beginPath(); c.moveTo(x, rw * 0.55); c.lineTo(x, rw); c.stroke();
      if (x > 0) c.fillText(String(x), x + 3 * inv, rw * 0.45);
    }
    for (let y = 0; y <= h; y += 100) {
      c.beginPath(); c.moveTo(rw * 0.55, y); c.lineTo(rw, y); c.stroke();
      if (y > 0) c.fillText(String(y), 3 * inv, y + 10 * inv);
    }
    // Center cross guides
    c.strokeStyle = 'rgba(0, 212, 255, 0.55)'; c.setLineDash([6 * inv, 6 * inv]);
    c.beginPath(); c.moveTo(w / 2, rw); c.lineTo(w / 2, h); c.moveTo(rw, h / 2); c.lineTo(w, h / 2); c.stroke();
    c.restore();
  }

  /* Smart Distribute Layers */
  function distributeLayers(axis) {
    const targets = state.layers.filter(l => (state.selectedIds.length >= 3 ? state.selectedIds.includes(l.id) : l.visible));
    if (targets.length < 3) { showToast(state.lang === 'ar' ? 'تحتاج 3 طبقات على الأقل للتوزيع' : 'Need 3+ layers to distribute'); return; }
    const sorted = [...targets].sort((a, b) => a[axis] - b[axis]);
    const min = sorted[0][axis], max = sorted[sorted.length - 1][axis];
    const step = (max - min) / (sorted.length - 1);
    sorted.forEach((l, i) => { l[axis] = Math.round(min + step * i); });
    pushHistory(); renderAll();
    showToast(axis === 'x' ? 'Distributed horizontally' : 'Distributed vertically');
  }

  /* Native Print-Ready PDF Generator (Single-Page %PDF-1.4 with JPEG stream, Zero CDNs!) */
  function exportPrintPdf(name) {
    const scale = state.exportOpts.scale || 2;
    const w = state.canvas.width, h = state.canvas.height;
    const off = document.createElement('canvas'); off.width = w * scale; off.height = h * scale;
    const octx = off.getContext('2d'); octx.scale(scale, scale);
    if (state.canvas.bgType === 'transparent') { octx.fillStyle = '#FFFFFF'; octx.fillRect(0, 0, w, h); }
    drawSceneToContext(octx, w, h, false);
    const dataUrl = off.toDataURL('image/jpeg', 0.94);
    const bin = atob(dataUrl.split(',')[1]);
    const jpgBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) jpgBytes[i] = bin.charCodeAt(i);

    const ptW = Math.round(w * 0.75), ptH = Math.round(h * 0.75);
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let len = 0;
    const pushStr = (s) => { const u = enc.encode(s); parts.push(u); len += u.length; };
    const pushBytes = (u) => { parts.push(u); len += u.length; };
    pushStr('%PDF-1.4\n');
    offsets.push(len); pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offsets.push(len); pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    offsets.push(len); pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);
    offsets.push(len); pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${off.width} /Height ${off.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`);
    pushBytes(jpgBytes); pushStr('\nendstream\nendobj\n');
    const content = `q\n${ptW} 0 0 ${ptH} 0 0 cm\n/Im0 Do\nQ\n`;
    offsets.push(len); pushStr(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);
    const xrefStart = len;
    pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);
    const blob = new Blob(parts, { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${name}.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    exportModal.classList.remove('open');
    showToast(state.lang === 'ar' ? `تم تحميل ${name}.pdf للطباعة` : `Downloaded print-ready ${name}.pdf`);
  }

  /* Reels Motion Preview & WebM Video Export */
  let motionRaf = null;
  function playMotionPreview(onDone = null) {
    if (motionRaf) cancelAnimationFrame(motionRaf);
    // Ensure at least one layer animates if none explicitly set
    if (!state.layers.some(l => l.anim && l.anim !== 'none')) {
      state.layers.forEach((l, i) => { l.anim = i % 2 === 0 ? 'fade' : 'slide-up'; });
    }
    state.motionPlaying = true; state.motionProgress = 0;
    const t0 = performance.now(), dur = 2600;
    const step = (now) => {
      state.motionProgress = Math.min(1, (now - t0) / dur);
      renderCanvas();
      if (state.motionProgress < 1) motionRaf = requestAnimationFrame(step);
      else { state.motionPlaying = false; renderCanvas(); if (onDone) onDone(); }
    };
    motionRaf = requestAnimationFrame(step);
  }

  function exportMotionVideo(name) {
    if (typeof MediaRecorder === 'undefined' || !canvasEl.captureStream) {
      showToast(state.lang === 'ar' ? 'المتصفح لا يدعم تسجيل الفيديو المباشر' : 'Video recording unsupported on this browser');
      return;
    }
    exportModal.classList.remove('open');
    const stream = canvasEl.captureStream(30);
    const chunks = [];
    const rec = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm' });
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `${name}.webm`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2500);
      showToast(state.lang === 'ar' ? `تم تصدير فيديو ${name}.webm` : `Exported ${name}.webm`);
    };
    rec.start();
    showToast(state.lang === 'ar' ? 'جاري تسجيل الفيديو المتحرك...' : 'Recording animated video...');
    playMotionPreview(() => setTimeout(() => { if (rec.state !== 'inactive') rec.stop(); }, 250));
  }

  /* Custom Font Loader (.ttf / .otf / .woff / .woff2) — Supports Arabic/Unicode & Multi-Upload */
  document.getElementById('fontUploadInput').addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let loadedCount = 0, lastFam = null, lastLabel = '';
    for (const f of files) {
      try {
        const buf = await f.arrayBuffer();
        const displayName = f.name.replace(/\.[^.]+$/, '').trim() || 'Custom Font';
        const safeId = 'NumotixFont_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 9999);
        const face = new FontFace(safeId, buf);
        await face.load();
        document.fonts.add(face);
        const cssVal = `"${safeId}", sans-serif`;
        FONT_FAMILIES.unshift({ label: displayName + ' ★', value: cssVal });
        lastFam = cssVal; lastLabel = displayName; loadedCount++;
      } catch { /* skip invalid font */ }
    }
    if (loadedCount > 0 && lastFam) {
      let s = getSelectedLayer();
      if (!s || s.type !== 'text') {
        s = [...state.layers].reverse().find(l => l.type === 'text');
      }
      if (s && s.type === 'text') { s.fontFamily = lastFam; pushHistory(); }
      renderAll();
      showToast(state.lang === 'ar'
        ? (loadedCount > 1 ? `تم رفع ${loadedCount} خطوط بنجاح!` : `تم رفع وتطبيق الخط: ${lastLabel}`)
        : (loadedCount > 1 ? `Loaded ${loadedCount} custom fonts!` : `Loaded font: ${lastLabel}`));
    } else {
      showToast(state.lang === 'ar' ? 'تعذر قراءة ملف الخط — تأكد أنه TTF أو OTF أو WOFF2' : 'Invalid font file (use TTF/OTF/WOFF2)');
    }
    e.target.value = '';
  });

  /* Split-Screen Compare Handle */
  const splitHandle = document.getElementById('splitHandle');
  let splitDragging = false;
  function updateSplitUI() {
    const sel = getSelectedLayer();
    const btnS = document.getElementById('btnSplitCompare');
    const show = !!(sel && sel.type === 'image');
    if (btnS) { btnS.style.display = show ? 'inline-flex' : 'none'; btnS.classList.toggle('active', state.splitCompare); }
    splitHandle.classList.toggle('show', show && state.splitCompare);
    splitHandle.style.left = `${Math.round(state.splitPos * 100)}%`;
  }
  document.getElementById('btnSplitCompare').addEventListener('click', () => { state.splitCompare = !state.splitCompare; updateSplitUI(); renderCanvas(); });
  splitHandle.addEventListener('pointerdown', (e) => { e.stopPropagation(); splitDragging = true; });
  window.addEventListener('pointermove', (e) => {
    if (!splitDragging) return;
    const rect = canvasEl.getBoundingClientRect();
    state.splitPos = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / Math.max(1, rect.width)));
    splitHandle.style.left = `${Math.round(state.splitPos * 100)}%`;
    renderCanvas();
  });
  window.addEventListener('pointerup', () => { splitDragging = false; });

  /* Rulers & Motion Stage Buttons */
  document.getElementById('btnRulersToggle').addEventListener('click', (e) => {
    state.rulersEnabled = !state.rulersEnabled;
    e.currentTarget.classList.toggle('active', state.rulersEnabled);
    renderCanvas();
  });
  document.getElementById('btnPlayMotion').addEventListener('click', () => playMotionPreview());

  /* Multi-Project Manager (IndexedDB) */
  const projectsModal = document.getElementById('projectsModal');
  function openProjectsDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('No IDB'));
      const req = indexedDB.open('numotix_studio_projects_v4', 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains('projects')) req.result.createObjectStore('projects', { keyPath: 'id' }); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function renderProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    try {
      const db = await openProjectsDb();
      const items = await new Promise((res) => {
        const tx = db.transaction('projects', 'readonly');
        const req = tx.objectStore('projects').getAll();
        req.onsuccess = () => res((req.result || []).sort((a, b) => b.updatedAt - a.updatedAt));
        req.onerror = () => res([]);
      });
      if (!items.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-secondary);font-size:12px;margin:8px 0">${state.lang === 'ar' ? 'لا توجد مشاريع محفوظة بعد. احفظ تصميمك الحالي بالأعلى.' : 'No saved projects yet. Save your current canvas above.'}</p>`;
        return;
      }
      grid.innerHTML = items.map(p => `
        <div class="project-card">
          <img class="project-thumb" src="${p.thumb}" alt="${escapeHtml(p.name)}">
          <div class="project-meta">
            <div class="project-name">${escapeHtml(p.name)}</div>
            <div class="grid-2" style="gap:5px">
              <button class="mini-btn active" data-open-proj="${p.id}">${state.lang === 'ar' ? 'فتح' : 'Open'}</button>
              <button class="mini-btn" data-del-proj="${p.id}">${state.lang === 'ar' ? 'حذف' : 'Delete'}</button>
            </div>
          </div>
        </div>
      `).join('');
      grid.querySelectorAll('[data-open-proj]').forEach(b => b.addEventListener('click', () => {
        const proj = items.find(x => x.id === b.dataset.openProj);
        if (proj) { restoreSnapshot(proj.data); pushHistory(); projectsModal.classList.remove('open'); showToast(state.lang === 'ar' ? 'تم فتح المشروع' : 'Project opened'); }
      }));
      grid.querySelectorAll('[data-del-proj]').forEach(b => b.addEventListener('click', async () => {
        const tx = db.transaction('projects', 'readwrite');
        tx.objectStore('projects').delete(b.dataset.delProj);
        tx.oncomplete = () => renderProjectsGrid();
      }));
    } catch { grid.innerHTML = '<p style="color:var(--text-secondary)">Storage unavailable.</p>'; }
  }
  document.getElementById('btnProjectsOpen').addEventListener('click', () => { projectsModal.classList.add('open'); renderProjectsGrid(); });
  document.getElementById('btnCloseProjects').addEventListener('click', () => projectsModal.classList.remove('open'));
  projectsModal.addEventListener('click', (e) => { if (e.target === projectsModal) projectsModal.classList.remove('open'); });
  document.getElementById('btnSaveNamedProject').addEventListener('click', async () => {
    const name = document.getElementById('inpNewProjectName').value.trim() || 'NUMOTIX Design';
    const thumbCanvas = document.createElement('canvas'); thumbCanvas.width = 320; thumbCanvas.height = 240;
    const tc = thumbCanvas.getContext('2d'); tc.drawImage(canvasEl, 0, 0, 320, 240);
    const thumb = thumbCanvas.toDataURL('image/jpeg', 0.72);
    try {
      const db = await openProjectsDb();
      const tx = db.transaction('projects', 'readwrite');
      tx.objectStore('projects').put({ id: uid('proj'), name, thumb, data: serializeState(true), updatedAt: Date.now() });
      tx.oncomplete = () => { renderProjectsGrid(); showToast(state.lang === 'ar' ? 'تم حفظ المشروع في قائمتك' : 'Project saved'); };
    } catch { showToast('Save failed'); }
  });


  /* ============================================================================
     15. V0.7 ENGINES: QUICK BAR, MULTI-PAGE, WAND, LIQUIFY, MOCKUPS, STOCK & QR
  ============================================================================ */
  /* Demo Studio Photo Generator (100% Instant, Zero External URLs — lets users test AI BG Remove, Curves, Wand & Liquify immediately!) */
  function loadDemoStudioPhoto(subTab = 'tools', toolAfter = null) {
    const off = document.createElement('canvas'); off.width = 760; off.height = 760;
    const c = off.getContext('2d');
    // Clean studio backdrop (light silver-grey)
    const bg = c.createLinearGradient(0, 0, 760, 760);
    bg.addColorStop(0, '#E8ECF2'); bg.addColorStop(1, '#CFD6E2');
    c.fillStyle = bg; c.fillRect(0, 0, 760, 760);
    // Floor shadow
    const sh = c.createRadialGradient(380, 620, 20, 380, 620, 190);
    sh.addColorStop(0, 'rgba(0,0,0,0.32)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = sh; c.fillRect(160, 560, 440, 130);
    // Luxury Obsidian & Gold Perfume/Watch Studio Object
    const bodyG = c.createLinearGradient(250, 220, 510, 600);
    bodyG.addColorStop(0, '#1C1D24'); bodyG.addColorStop(0.5, '#0B0B0F'); bodyG.addColorStop(1, '#2B2414');
    c.fillStyle = bodyG; drawRoundedRectPath(c, 250, 240, 260, 360, 36); c.fill();
    // Specular glass highlight
    const hl = c.createLinearGradient(265, 250, 340, 580);
    hl.addColorStop(0, 'rgba(255,255,255,0.28)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = hl; drawRoundedRectPath(c, 268, 256, 56, 326, 22); c.fill();
    // Gold cap
    const capG = c.createLinearGradient(320, 130, 440, 240);
    capG.addColorStop(0, '#F6E299'); capG.addColorStop(0.5, '#D4AF37'); capG.addColorStop(1, '#8C6B16');
    c.fillStyle = capG; drawRoundedRectPath(c, 325, 140, 110, 94, 14); c.fill();
    c.fillStyle = '#D4AF37'; c.fillRect(355, 232, 50, 12);
    // Label plate
    c.fillStyle = 'rgba(212,175,55,0.16)'; c.strokeStyle = '#D4AF37'; c.lineWidth = 2.5;
    drawRoundedRectPath(c, 292, 340, 176, 150, 14); c.fill(); c.stroke();
    c.fillStyle = '#F5F5F7'; c.font = '800 28px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('NUMOTIX', 380, 405);
    c.fillStyle = '#D4AF37'; c.font = '700 15px Inter, sans-serif'; c.fillText('NOIR EDITION', 380, 445);

    const dataUrl = off.toDataURL('image/png');
    const assetId = registerImageAsset(dataUrl);
    const img = new Image();
    img.onload = () => {
      imageCache.set(dataUrl, img);
      const dim = Math.round(Math.min(state.canvas.width, state.canvas.height) * 0.72);
      const layer = {
        id: uid('img_demo'), type: 'image', name: state.lang === 'ar' ? 'منتج استوديو' : 'Studio Product',
        assetId, origAssetId: assetId, x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w: dim, h: dim, rotation: 0, opacity: 1, exposure: 0, brightness: 100, contrast: 100, saturation: 100,
        warmth: 0, hue: 0, blur: 0, vignette: 0, fade: 0, radius: 0, mask: 'rect', photoZoom: 100,
        healSpots: [], cutoutEnabled: false, cutoutColor: '#E0E5EE', cutoutTol: 32, flipH: false, flipV: false,
        filterId: 'none', blendMode: 'source-over', visible: true, locked: false
      };
      state.layers.push(layer); state.selectedId = layer.id; state.photoSubTab = subTab;
      if (toolAfter) setToolMode(toolAfter);
      switchStudio('pixel', false); pushHistory(); renderAll();
      showToast(state.lang === 'ar' ? 'تم تحميل صورة استوديو جاهزة للتجربة!' : 'Demo studio photo ready to edit!');
    };
    img.src = dataUrl;
  }

  /* Magic Wand Contiguous Flood-Fill Cutout (W) */
  function applyMagicWandCutout(layer, canvasPt) {
    const src = resolveLayerSrc(layer), img = imageCache.get(src);
    if (!img) return;
    const local = toLocalCoords(canvasPt, layer);
    if (Math.abs(local.x) > layer.w / 2 || Math.abs(local.y) > layer.h / 2) return;
    const ow = Math.min(900, img.naturalWidth || img.width), oh = Math.min(900, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    const sx = Math.max(0, Math.min(ow - 1, Math.round(((local.x + layer.w / 2) / layer.w) * ow)));
    const sy = Math.max(0, Math.min(oh - 1, Math.round(((local.y + layer.h / 2) / layer.h) * oh)));
    const si = (sy * ow + sx) * 4;
    const tr = d[si], tg = d[si + 1], tb = d[si + 2], tol = 46;
    const vis = new Uint8Array(ow * oh);
    const stack = [sx, sy];
    while (stack.length) {
      const y = stack.pop(), x = stack.pop();
      const idx = y * ow + x;
      if (x < 0 || x >= ow || y < 0 || y >= oh || vis[idx]) continue;
      const p = idx * 4;
      if (d[p + 3] === 0) continue;
      if (Math.hypot(d[p] - tr, d[p + 1] - tg, d[p + 2] - tb) > tol) continue;
      vis[idx] = 1; d[p + 3] = 0;
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer.assetId = registerImageAsset(outUrl);
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم قص المنطقة بالعصا السحرية!' : 'Magic Wand region removed!'); });
  }

  /* Liquify / Push-Warp Brush (L) — Real Inverse Displacement Pixel Warp */
  function applyLiquifyPush(layer, p1, p2) {
    const src = resolveLayerSrc(layer), img = imageCache.get(src);
    if (!img) return;
    const l1 = toLocalCoords(p1, layer), l2 = toLocalCoords(p2, layer);
    const ow = Math.min(720, img.naturalWidth || img.width), oh = Math.min(720, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const srcData = c.getImageData(0, 0, ow, oh), dstData = c.createImageData(ow, oh);
    const sd = srcData.data, dd = dstData.data; dd.set(sd);
    const cx = ((l2.x + layer.w / 2) / layer.w) * ow, cy = ((l2.y + layer.h / 2) / layer.h) * oh;
    const vx = ((l2.x - l1.x) / layer.w) * ow * 1.4, vy = ((l2.y - l1.y) / layer.h) * oh * 1.4;
    const rad = Math.max(24, (state.brushSize * 4 / Math.max(1, layer.w)) * ow);
    const x0 = Math.max(0, Math.floor(cx - rad)), x1 = Math.min(ow - 1, Math.ceil(cx + rad));
    const y0 = Math.max(0, Math.floor(cy - rad)), y1 = Math.min(oh - 1, Math.ceil(cy + rad));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dist = Math.hypot(x - cx, y - cy);
        if (dist >= rad) continue;
        const falloff = Math.pow(1 - dist / rad, 2);
        const sx = Math.max(0, Math.min(ow - 1, Math.round(x - vx * falloff)));
        const sy = Math.max(0, Math.min(oh - 1, Math.round(y - vy * falloff)));
        const di = (y * ow + x) * 4, si = (sy * ow + sx) * 4;
        dd[di] = sd[si]; dd[di + 1] = sd[si + 1]; dd[di + 2] = sd[si + 2]; dd[di + 3] = sd[si + 3];
      }
    }
    c.putImageData(dstData, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer.assetId = registerImageAsset(outUrl);
    const nImg = new Image();
    nImg.onload = () => { imageCache.set(outUrl, nImg); renderCanvas(); };
    nImg.src = outUrl;
  }

  /* Multi-Page / Carousel Manager */
  function syncCurrentPageToPages() {
    if (!state.pages.length) state.pages = [serializeState(false)];
    state.pages[state.activePageIdx] = serializeState(false);
  }
  function renderPagesStrip() {
    const wrap = document.getElementById('pagesChipList');
    if (!wrap) return;
    if (!state.pages.length) state.pages = [serializeState(false)];
    wrap.innerHTML = state.pages.map((_, i) => `<button class="page-chip ${i === state.activePageIdx ? 'active' : ''}" data-pg="${i}">${state.lang === 'ar' ? 'صفحة' : 'Page'} ${i + 1}</button>`).join('');
    wrap.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.pg);
      if (idx === state.activePageIdx) return;
      syncCurrentPageToPages();
      state.activePageIdx = idx;
      restoreSnapshot(state.pages[idx]);
      renderPagesStrip();
    }));
  }
  document.getElementById('btnAddPage').addEventListener('click', () => {
    syncCurrentPageToPages();
    const blank = JSON.stringify({ canvas: { ...state.canvas }, brand: state.brand, layers: [], selectedId: null });
    state.pages.push(blank); state.activePageIdx = state.pages.length - 1;
    restoreSnapshot(blank); pushHistory(); renderPagesStrip();
    showToast(state.lang === 'ar' ? `تمت إضافة صفحة ${state.pages.length}` : `Added Page ${state.pages.length}`);
  });
  document.getElementById('btnDupPage').addEventListener('click', () => {
    syncCurrentPageToPages();
    const copy = state.pages[state.activePageIdx];
    state.pages.splice(state.activePageIdx + 1, 0, copy);
    state.activePageIdx += 1;
    restoreSnapshot(copy); pushHistory(); renderPagesStrip();
    showToast(state.lang === 'ar' ? 'تم تكرار الصفحة' : 'Page duplicated');
  });
  document.getElementById('btnDelPage').addEventListener('click', () => {
    if (state.pages.length <= 1) { showToast(state.lang === 'ar' ? 'لا يمكن حذف الصفحة الوحيدة' : 'Cannot delete the only page'); return; }
    state.pages.splice(state.activePageIdx, 1);
    state.activePageIdx = Math.max(0, state.activePageIdx - 1);
    restoreSnapshot(state.pages[state.activePageIdx]); pushHistory(); renderPagesStrip();
  });

  /* QR Code Studio Modal */
  const qrModal = document.getElementById('qrStudioModal');
  let activeQrEcc = 'M';
  function renderQrModalPreview() {
    const cv = document.getElementById('qrPreviewCanvas'), c = cv.getContext('2d');
    const txt = document.getElementById('qrModalInput').value || 'https://numotix.com';
    const info = buildQrMatrix(txt, activeQrEcc);
    c.clearRect(0, 0, cv.width, cv.height);
    c.save(); c.translate(cv.width / 2, cv.height / 2);
    drawQrLayer(c, { text: txt, ecc: activeQrEcc, w: cv.width - 8, h: cv.height - 8, fill: document.getElementById('qrModalFg').value, bg: document.getElementById('qrModalBg').value });
    c.restore();
    const badge = document.getElementById('qrVerifiedBadge');
    if (badge) badge.textContent = info.scannable ? (state.lang === 'ar' ? `QR حقيقي قابل للمسح (${info.count}×${info.count})` : `ISO/IEC 18004 · 100% Scannable (${info.count}×${info.count})`) : 'Offline Fallback Pattern';
  }
  document.getElementById('qtQrCode').addEventListener('click', () => { qrModal.classList.add('open'); renderQrModalPreview(); });
  document.getElementById('btnCloseQrModal').addEventListener('click', () => qrModal.classList.remove('open'));
  qrModal.addEventListener('click', (e) => { if (e.target === qrModal) qrModal.classList.remove('open'); });
  document.querySelectorAll('#qrTypeSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#qrTypeSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
    document.getElementById('qrModalInput').value = b.dataset.qrPre;
    renderQrModalPreview();
  }));
  document.querySelectorAll('#qrEccSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#qrEccSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
    activeQrEcc = b.dataset.ecc || 'M';
    renderQrModalPreview();
  }));
  ['qrModalInput', 'qrModalFg', 'qrModalBg'].forEach(id => document.getElementById(id).addEventListener('input', renderQrModalPreview));
  document.getElementById('btnQrDownloadPng').addEventListener('click', () => {
    const txt = document.getElementById('qrModalInput').value.trim() || 'https://numotix.com';
    const hi = document.createElement('canvas'); hi.width = 1024; hi.height = 1024;
    const hc = hi.getContext('2d'); hc.translate(512, 512);
    drawQrLayer(hc, { text: txt, ecc: activeQrEcc, w: 1024, h: 1024, fill: document.getElementById('qrModalFg').value, bg: document.getElementById('qrModalBg').value });
    const a = document.createElement('a'); a.download = 'numotix-qr-code.png'; a.href = hi.toDataURL('image/png'); a.click();
    showToast(state.lang === 'ar' ? 'تم تحميل رمز QR بجودة 1024px' : 'Downloaded 1024px Scannable QR PNG');
  });
  document.getElementById('btnQrModalAdd').addEventListener('click', () => {
    const txt = document.getElementById('qrModalInput').value.trim() || 'https://numotix.com';
    const layer = {
      id: uid('qr'), type: 'qr', name: 'QR: ' + txt.slice(0, 14), text: txt, ecc: activeQrEcc,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: 280, h: 280, fill: document.getElementById('qrModalFg').value, bg: document.getElementById('qrModalBg').value,
      rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false
    };
    state.layers.push(layer); state.selectedId = layer.id; pushHistory(); renderAll();
    qrModal.classList.remove('open'); showToast(state.lang === 'ar' ? 'تمت إضافة رمز QR حقيقي قابل للمسح!' : 'Scannable QR Code added!');
  });

  /* 3D Studio Mockups Engine */
  const mockupModal = document.getElementById('mockupModal');
  function render3dMockup() {
    const cv = document.getElementById('mockupCanvas'), c = cv.getContext('2d'), w = cv.width, h = cv.height;
    // Capture clean live design without selection overlays
    const art = document.createElement('canvas'); art.width = state.canvas.width; art.height = state.canvas.height;
    drawSceneToContext(art.getContext('2d'), art.width, art.height, false);
    // Studio lighting backdrop
    const bg = c.createRadialGradient(w * 0.5, h * 0.35, 40, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#272935'); bg.addColorStop(1, '#090A0E');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const mk = state.activeMockup;
    if (mk === 'phone') {
      c.save(); c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 50; c.shadowOffsetY = 26;
      c.fillStyle = '#1B1C22'; drawRoundedRectPath(c, 325, 58, 310, 604, 48); c.fill();
      c.restore();
      c.strokeStyle = '#6B7080'; c.lineWidth = 4; drawRoundedRectPath(c, 325, 58, 310, 604, 48); c.stroke();
      c.save(); drawRoundedRectPath(c, 341, 74, 278, 572, 36); c.clip();
      c.drawImage(art, 341, 74, 278, 572);
      const gl = c.createLinearGradient(341, 74, 619, 400);
      gl.addColorStop(0, 'rgba(255,255,255,0.16)'); gl.addColorStop(0.45, 'rgba(255,255,255,0)');
      c.fillStyle = gl; c.fillRect(341, 74, 278, 572);
      c.fillStyle = '#000000'; drawRoundedRectPath(c, 434, 88, 92, 24, 12); c.fill();
      c.restore();
    } else if (mk === 'laptop') {
      c.save(); c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 45; c.shadowOffsetY = 22;
      c.fillStyle = '#181920'; drawRoundedRectPath(c, 150, 95, 660, 425, 22); c.fill();
      c.restore();
      c.strokeStyle = '#636878'; c.lineWidth = 3; drawRoundedRectPath(c, 150, 95, 660, 425, 22); c.stroke();
      c.save(); drawRoundedRectPath(c, 170, 118, 620, 380, 8); c.clip();
      c.drawImage(art, 170, 118, 620, 380); c.restore();
      const baseG = c.createLinearGradient(90, 520, 870, 560);
      baseG.addColorStop(0, '#5A5E6B'); baseG.addColorStop(0.5, '#C2C6D1'); baseG.addColorStop(1, '#525663');
      c.fillStyle = baseG; drawRoundedRectPath(c, 92, 522, 776, 26, 8); c.fill();
    } else if (mk === 'mug') {
      c.save(); c.strokeStyle = '#E4E6EC'; c.lineWidth = 28;
      c.beginPath(); c.arc(620, 365, 84, -Math.PI * 0.42, Math.PI * 0.42); c.stroke(); c.restore();
      c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 45; c.shadowOffsetY = 24;
      const mugG = c.createLinearGradient(290, 160, 620, 160);
      mugG.addColorStop(0, '#D4D7DF'); mugG.addColorStop(0.35, '#FFFFFF'); mugG.addColorStop(0.85, '#E4E7EF'); mugG.addColorStop(1, '#AEB3BF');
      c.fillStyle = mugG; drawRoundedRectPath(c, 290, 160, 330, 410, 26); c.fill(); c.restore();
      c.save(); drawRoundedRectPath(c, 315, 215, 280, 290, 12); c.clip();
      c.drawImage(art, 315, 215, 280, 290);
      const cyl = c.createLinearGradient(315, 0, 595, 0);
      cyl.addColorStop(0, 'rgba(0,0,0,0.28)'); cyl.addColorStop(0.3, 'rgba(255,255,255,0.14)'); cyl.addColorStop(0.7, 'rgba(0,0,0,0)'); cyl.addColorStop(1, 'rgba(0,0,0,0.34)');
      c.fillStyle = cyl; c.fillRect(315, 215, 280, 290); c.restore();
    } else {
      // Premium T-Shirt Mockup
      c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 20;
      c.fillStyle = '#1E2028'; c.beginPath();
      c.moveTo(350, 95); c.quadraticCurveTo(480, 145, 610, 95); c.lineTo(750, 190); c.lineTo(690, 310); c.lineTo(620, 275);
      c.lineTo(625, 630); c.lineTo(335, 630); c.lineTo(340, 275); c.lineTo(270, 310); c.lineTo(210, 190); c.closePath();
      c.fill(); c.restore();
      c.save(); drawRoundedRectPath(c, 375, 220, 210, 240, 10); c.clip();
      c.globalAlpha = 0.92; c.drawImage(art, 375, 220, 210, 240); c.restore();
    }
  }
  document.getElementById('qtMockup3d').addEventListener('click', () => { mockupModal.classList.add('open'); render3dMockup(); });
  document.getElementById('btnCloseMockup').addEventListener('click', () => mockupModal.classList.remove('open'));
  mockupModal.addEventListener('click', (e) => { if (e.target === mockupModal) mockupModal.classList.remove('open'); });
  document.querySelectorAll('#mockupTypeSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
    state.activeMockup = b.dataset.mk;
    document.querySelectorAll('#mockupTypeSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
    render3dMockup();
  }));
  document.getElementById('btnDownloadMockup').addEventListener('click', () => {
    const cv = document.getElementById('mockupCanvas');
    const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = `numotix-mockup-${state.activeMockup}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    showToast(state.lang === 'ar' ? 'تم تحميل الموكاب بنجاح!' : 'Mockup PNG downloaded!');
  });

  /* Built-in Stock Backdrops & Pro Stickers Library */
  const stockModal = document.getElementById('stockModal');
  let activeStockTab = 'stickers';
  const PRO_STICKERS = [
    { label: 'SALE 50%', text: '50% OFF', bg: '#FF453A', fg: '#FFFFFF' },
    { label: 'NEW ARRIVAL', text: 'NEW', bg: '#0A84FF', fg: '#FFFFFF' },
    { label: 'VIP GOLD', text: 'VIP', bg: '#D4AF37', fg: '#0A0A0C' },
    { label: 'LIMITED', text: 'LIMITED', bg: '#5E5CE6', fg: '#FFFFFF' },
    { label: 'خصم خاص', text: 'خصم خاص', bg: '#FF9F0A', fg: '#0A0A0C' },
    { label: 'توصيل مجاني', text: 'توصيل مجاني', bg: '#30D158', fg: '#0A0A0C' },
    { label: '100% FREE', text: '100% FREE', bg: '#141417', fg: '#D4AF37' },
    { label: 'HOT DEAL', text: 'HOT DEAL', bg: '#EE2737', fg: '#FFFFFF' },
    { label: 'الأكثر مبيعاً', text: 'الأكثر مبيعاً', bg: '#D4AF37', fg: '#101820' }
  ];
  const STOCK_BACKDROPS = [
    { label: 'Obsidian Gold', c1: '#0A0A0C', c2: '#3B2C0F', a: 135 },
    { label: 'Cyber Neon', c1: '#09051A', c2: '#3A0CA3', a: 145 },
    { label: 'Emerald Studio', c1: '#041C14', c2: '#0E6B4E', a: 135 },
    { label: 'Titanium Slate', c1: '#18181D', c2: '#4A4B56', a: 155 },
    { label: 'Rose Velvet', c1: '#2B0A1E', c2: '#B53862', a: 135 },
    { label: 'Clean Marble', c1: '#F8F9FB', c2: '#DCE2EC', a: 160 }
  ];
  function renderStockGrid() {
    const grid = document.getElementById('stockGrid');
    if (activeStockTab === 'stickers') {
      grid.innerHTML = PRO_STICKERS.map((s, i) => `
        <button class="sticker-card" data-stk="${i}">
          <span style="padding:6px 12px;border-radius:99px;background:${s.bg};color:${s.fg};font-size:11px;font-weight:800">${s.text}</span>
          <span style="color:var(--text-secondary);font-size:10px">${s.label}</span>
        </button>
      `).join('');
      grid.querySelectorAll('[data-stk]').forEach(b => b.addEventListener('click', () => {
        const s = PRO_STICKERS[Number(b.dataset.stk)];
        const l = makeBaseText({ name: s.label, text: s.text, x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2), w: 340, h: 74, fontSize: 34, fontWeight: '900', color: s.fg, bgPill: true, bgColor: s.bg, fontFamily: FONT_FAMILIES[1].value, shadow: true });
        state.layers.push(l); state.selectedId = l.id; pushHistory(); renderAll();
        stockModal.classList.remove('open'); showToast(state.lang === 'ar' ? 'تمت إضافة الملصق' : 'Sticker added');
      }));
    } else {
      grid.innerHTML = STOCK_BACKDROPS.map((b, i) => `
        <button class="sticker-card" data-bdk="${i}">
          <div class="stock-preview" style="background:linear-gradient(${b.a}deg,${b.c1},${b.c2})"></div>
          <span>${b.label}</span>
        </button>
      `).join('');
      grid.querySelectorAll('[data-bdk]').forEach(btn => btn.addEventListener('click', () => {
        const b = STOCK_BACKDROPS[Number(btn.dataset.bdk)];
        state.canvas.bgType = 'gradient'; state.canvas.bgColor = b.c1; state.canvas.bgColor2 = b.c2; state.canvas.bgAngle = b.a;
        pushHistory(); renderAll(); stockModal.classList.remove('open');
        showToast(state.lang === 'ar' ? 'تم تطبيق الخلفية الجاهزة' : 'Studio backdrop applied');
      }));
    }
  }
  document.getElementById('qtStockStickers').addEventListener('click', () => { stockModal.classList.add('open'); renderStockGrid(); });
  document.getElementById('btnCloseStock').addEventListener('click', () => stockModal.classList.remove('open'));
  stockModal.addEventListener('click', (e) => { if (e.target === stockModal) stockModal.classList.remove('open'); });
  document.querySelectorAll('#stockTabSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
    activeStockTab = b.dataset.st;
    document.querySelectorAll('#stockTabSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
    renderStockGrid();
  }));

  /* Wire Always-Visible Quick Tools Strip Buttons */
  document.getElementById('qtProColors').addEventListener('click', () => openProColorStudio(null));
  document.getElementById('qtRemoveBg').addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (sel && sel.type === 'image') {
      state.photoSubTab = 'tools'; switchStudio('pixel', false); runRealAiBackgroundRemoval(sel);
    } else {
      const anyImg = [...state.layers].reverse().find(l => l.type === 'image');
      if (anyImg) { state.selectedId = anyImg.id; state.photoSubTab = 'tools'; switchStudio('pixel', false); renderAll(); runRealAiBackgroundRemoval(anyImg); }
      else { switchStudio('pixel', window.innerWidth <= 900); showToast(state.lang === 'ar' ? 'ارفع صورة أو اضغط «صورة تجريبية» لإزالة الخلفية فوراً' : 'Upload a photo or tap Demo Photo to remove BG'); }
    }
  });
  document.getElementById('qtMagicWand').addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (sel && sel.type === 'image') { setToolMode('wand'); showToast(state.lang === 'ar' ? 'اضغط على أي لون في الصورة لقصه بالعصا السحرية' : 'Tap any area on photo with Magic Wand'); }
    else loadDemoStudioPhoto('tools', 'wand');
  });
  document.getElementById('qtLiquify').addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (sel && sel.type === 'image') { setToolMode('liquify'); showToast(state.lang === 'ar' ? 'اسحب بإصبعك أو الماوس على الصورة للتشكيل (Liquify)' : 'Drag across photo to Liquify warp'); }
    else loadDemoStudioPhoto('tools', 'liquify');
  });

  /* NUMOTIX Studio Keyboard Shortcuts */
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const k = e.key.toLowerCase();
    if (e.key === '/') { e.preventDefault(); document.getElementById('aiCommandInput').focus(); return; }
    if (e.key === 'Tab') { e.preventDefault(); toggleCleanPreview(); return; }
    if ((e.metaKey || e.ctrlKey) && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
    if ((e.metaKey || e.ctrlKey) && k === '0') { e.preventDefault(); fitCanvasToViewport(); renderCanvas(); return; }
    if ((e.metaKey || e.ctrlKey) && (k === 'j' || k === 'd')) { e.preventDefault(); const s = getSelectedLayer(); if (s) duplicateLayer(s.id); return; }
    if (k === 'v') { setToolMode('select'); return; }
    if (k === 't') { addTextLayer('heading'); setActiveTab('text', false); return; }
    if (k === 'p') { setActiveTab('draw', false); setToolMode('pen'); return; }
    if (k === 'b') { setActiveTab('draw', false); setToolMode('brush'); return; }
    if ((e.metaKey || e.ctrlKey) && k === 'g') { e.preventDefault(); toggleGroupSelected(); return; }
    if (k === 'i') { startEyedropper(null); return; }
    if (k === 'e') { const s = getSelectedLayer(); if (s && s.type === 'image') { setActiveTab('photo', false); state.photoSubTab = 'tools'; setToolMode('eraser'); } return; }
    if (k === 'w') { ensurePhotoForTool('wand'); return; }
    if (k === 'm') { setToolMode(state.toolMode === 'marquee-rect' ? 'marquee-ellipse' : 'marquee-rect'); return; }
    if (k === 'l') { setToolMode('lasso'); return; }
    if (k === 'c') { setToolMode('crop'); return; }
    if (k === 's') { ensurePhotoForTool('clone'); return; }
    if (k === 'o') { ensurePhotoForTool(state.toolMode === 'dodge' ? 'burn' : (state.toolMode === 'burn' ? 'sponge' : 'dodge')); return; }
    if (k === 'g') { setToolMode(state.toolMode === 'bucket' ? 'gradient' : 'bucket'); return; }
    if (k === 'u') { setActiveTab('shapes', true); return; }
    if (k === 'h') { setToolMode('hand'); return; }
    if (k === 'z') { setToolMode('zoom'); return; }
    if (k === 'j') { ensurePhotoForTool('heal'); return; }
    if (e.key === 'Escape') { state.psSelection = null; state.psCrop = null; setToolMode('select'); return; }
    if (e.key === 'Enter' && state.toolMode === 'pen') { finishPenPath(); return; }

    const sel = getSelectedLayer();
    if (!sel || sel.locked) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteLayer(sel.id); }
    else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault(); const step = e.shiftKey ? 10 : 1;
      if (e.key === 'ArrowUp') sel.y -= step; if (e.key === 'ArrowDown') sel.y += step;
      if (e.key === 'ArrowLeft') sel.x -= step; if (e.key === 'ArrowRight') sel.x += step;
      renderCanvas();
    }
  });

  window.addEventListener('resize', () => { fitCanvasToViewport(); renderCanvas(); });

  async function init() {
    state.lang = safeGet('numotix_studio_lang', 'en');
    state.theme = safeGet('numotix_studio_theme', 'dark');
    state.ai.key = safeGet('numotix_studio_gemini_key', '');
    state.ai.model = safeGet('numotix_studio_gemini_model', 'gemini-2.5-flash');
    try { const b = JSON.parse(safeGet('numotix_studio_brand', '')); if (b && b.primary) state.brand = b; } catch { /* default */ }
    applyTheme(); updateAiBadge(); applyLanguage();

    // Restore saved session from IndexedDB (or localStorage fallback) so refresh never loses work
    const savedDb = await loadAutosaveFromDb();
    if (savedDb && savedDb.snap) {
      restoreSnapshot(savedDb.snap, savedDb.assets || null);
      state.history = [serializeState(false)]; state.historyIndex = 0; updateHistoryButtons();
      showToast(state.lang === 'ar' ? 'تم استعادة آخر جلسة عمل تلقائياً' : 'Restored your last session');
      return;
    }
    const savedLs = safeGet('numotix_studio_autosave', '');
    if (savedLs) {
      restoreSnapshot(savedLs);
      state.history = [serializeState(false)]; state.historyIndex = 0; updateHistoryButtons();
      showToast(state.lang === 'ar' ? 'تم استعادة آخر جلسة عمل تلقائياً' : 'Restored your last session');
      return;
    }
    loadTemplate('numotix-launch', true);
  }


  /* =========================================================================
     V0.6 PHOTOSHOP TOOLS SUITE ENGINE (Units/DPI, Marquee, Lasso, Crop,
     Clone Stamp, Dodge/Burn/Sponge, Blur/Sharpen, Paint Bucket, Gradient, Hand, Zoom)
     ========================================================================= */
  state.docUnit = 'px';
  state.docDpi = 72;
  state.psSelection = null; // { type:'rect'|'ellipse'|'lasso', x, y, w, h, points? }
  state.psCrop = null;      // { x, y, w, h }
  state.cloneSource = null; // { x, y } in canvas coords
  state.clonePicking = false;
  state.gradDrag = null;    // { x1, y1, x2, y2 }

  function formatUnitVal(px) {
    const dpi = state.docDpi || 72;
    if (state.docUnit === 'in') return +(px / dpi).toFixed(2);
    if (state.docUnit === 'cm') return +((px / dpi) * 2.54).toFixed(1);
    if (state.docUnit === 'mm') return +((px / dpi) * 25.4).toFixed(0);
    return Math.round(px);
  }
  function unitToPx(val) {
    const dpi = state.docDpi || 72;
    if (state.docUnit === 'in') return Math.round(val * dpi);
    if (state.docUnit === 'cm') return Math.round((val / 2.54) * dpi);
    if (state.docUnit === 'mm') return Math.round((val / 25.4) * dpi);
    return Math.round(val);
  }

  function ensurePhotoForTool(tool) {
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') {
      const firstImg = state.layers.find(l => l.type === 'image');
      if (firstImg) state.selectedId = firstImg.id;
      else loadDemoStudioPhoto();
    }
    setToolMode(tool);
  }

  const PS_TOOL_NAMES = {
    'select': 'Move (V)', 'marquee-rect': 'Rect Marquee (M)', 'marquee-ellipse': 'Ellipse Marquee (M)',
    'lasso': 'Lasso (L)', 'wand': 'Magic Wand (W)', 'crop': 'Crop (C)', 'eyedropper': 'Eyedropper (I)',
    'heal': 'Spot Heal (J)', 'clone': 'Clone Stamp (S)', 'dodge': 'Dodge (O)', 'burn': 'Burn (O)',
    'sponge': 'Sponge (O)', 'blur': 'Blur Brush', 'sharpen': 'Sharpen Brush', 'liquify': 'Liquify',
    'brush': 'Brush (B)', 'eraser': 'Eraser (E)', 'bucket': 'Paint Bucket (G)', 'gradient': 'Gradient (G)',
    'pen': 'Pen (P)', 'hand': 'Hand / Pan (H)', 'zoom': 'Zoom (Z)'
  };

  function updatePsToolUi() {
    const pill = document.getElementById('psActivePill');
    const lbl = document.getElementById('psActiveLabel');
    if (pill && lbl) {
      const showPill = state.toolMode && state.toolMode !== 'select';
      pill.classList.toggle('show', showPill);
      lbl.textContent = PS_TOOL_NAMES[state.toolMode] || state.toolMode;
    }
    const bar = document.getElementById('psFloatBar');
    if (!bar) return;
    const hasSel = !!state.psSelection;
    const hasCrop = !!state.psCrop;
    const isClone = state.toolMode === 'clone';
    bar.classList.toggle('show', hasSel || hasCrop || isClone);
    document.getElementById('btnSelCutout').style.display = hasSel ? '' : 'none';
    document.getElementById('btnSelMask').style.display = hasSel ? '' : 'none';
    document.getElementById('btnSelFill').style.display = hasSel ? '' : 'none';
    document.getElementById('btnSelCrop').style.display = hasSel ? '' : 'none';
    document.getElementById('btnApplyCrop').style.display = hasCrop ? '' : 'none';
    document.getElementById('btnClonePick').style.display = isClone ? '' : 'none';
    document.getElementById('btnClonePick').classList.toggle('active', state.clonePicking);
    const hint = document.getElementById('psFloatHint');
    if (hasCrop) hint.textContent = `${Math.round(state.psCrop.w)}×${Math.round(state.psCrop.h)} px`;
    else if (hasSel) hint.textContent = state.lang === 'ar' ? 'منطقة محددة' : 'Selection Active';
    else if (isClone) hint.textContent = state.cloneSource ? (state.lang === 'ar' ? 'مصدر النسخ جاهز — ارسم الآن' : 'Source Set — Drag to Clone') : (state.lang === 'ar' ? 'اضغط لتحديد مصدر النسخ' : 'Alt+Click or Pick Source');
    document.querySelectorAll('#psToolsModal .ps-tool-btn').forEach(b => b.classList.toggle('active', b.dataset.pstool === state.toolMode));
  }

  function drawPsToolOverlays(c, w, h) {
    const inv = 1 / Math.max(0.2, state.fitScale * state.zoom);
    if (state.psSelection) {
      const s = state.psSelection;
      c.save();
      c.lineWidth = 2 * inv;
      c.strokeStyle = '#FFFFFF';
      c.setLineDash([6 * inv, 6 * inv]);
      c.beginPath();
      if (s.type === 'rect') c.rect(s.x, s.y, s.w, s.h);
      else if (s.type === 'ellipse') c.ellipse(s.x + s.w / 2, s.y + s.h / 2, Math.abs(s.w / 2), Math.abs(s.h / 2), 0, 0, Math.PI * 2);
      else if (s.type === 'lasso' && s.points?.length > 1) {
        s.points.forEach((p, idx) => idx === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y));
        c.closePath();
      }
      c.stroke();
      c.strokeStyle = '#0A84FF';
      c.lineDashOffset = 6 * inv;
      c.stroke();
      c.restore();
    }
    if (state.psCrop) {
      const cr = state.psCrop;
      c.save();
      c.fillStyle = 'rgba(0,0,0,0.58)';
      c.fillRect(0, 0, w, cr.y);
      c.fillRect(0, cr.y + cr.h, w, h - (cr.y + cr.h));
      c.fillRect(0, cr.y, cr.x, cr.h);
      c.fillRect(cr.x + cr.w, cr.y, w - (cr.x + cr.w), cr.h);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 2 * inv;
      c.strokeRect(cr.x, cr.y, cr.w, cr.h);
      // Rule of thirds inside crop
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1 * inv;
      c.beginPath();
      c.moveTo(cr.x + cr.w / 3, cr.y); c.lineTo(cr.x + cr.w / 3, cr.y + cr.h);
      c.moveTo(cr.x + (2 * cr.w) / 3, cr.y); c.lineTo(cr.x + (2 * cr.w) / 3, cr.y + cr.h);
      c.moveTo(cr.x, cr.y + cr.h / 3); c.lineTo(cr.x + cr.w, cr.y + cr.h / 3);
      c.moveTo(cr.x, cr.y + (2 * cr.h) / 3); c.lineTo(cr.x + cr.w, cr.y + (2 * cr.h) / 3);
      c.stroke();
      c.restore();
    }
    if (state.toolMode === 'clone' && state.cloneSource) {
      const cs = state.cloneSource;
      c.save();
      c.strokeStyle = '#00D4FF'; c.lineWidth = 2 * inv;
      c.beginPath(); c.arc(cs.x, cs.y, 12 * inv, 0, Math.PI * 2);
      c.moveTo(cs.x - 16 * inv, cs.y); c.lineTo(cs.x + 16 * inv, cs.y);
      c.moveTo(cs.x, cs.y - 16 * inv); c.lineTo(cs.x, cs.y + 16 * inv);
      c.stroke(); c.restore();
    }
    if (state.gradDrag) {
      const g = state.gradDrag;
      c.save();
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 2.5 * inv;
      c.beginPath(); c.moveTo(g.x1, g.y1); c.lineTo(g.x2, g.y2); c.stroke();
      c.fillStyle = state.brushColor; c.beginPath(); c.arc(g.x1, g.y1, 7 * inv, 0, Math.PI * 2); c.fill();
      c.fillStyle = state.brand.accent || '#D4AF37'; c.beginPath(); c.arc(g.x2, g.y2, 7 * inv, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }

  /* Pixel Retouch Brushes: Dodge, Burn, Sponge, Blur, Sharpen, Clone Stamp */
  function applyPsPixelBrush(layer, canvasPt, mode, srcOffset) {
    const src = resolveLayerSrc(layer), img = imageCache.get(src);
    if (!img) return;
    const local = toLocalCoords(canvasPt, layer);
    if (Math.abs(local.x) > layer.w / 2 || Math.abs(local.y) > layer.h / 2) return;
    const ow = Math.min(800, img.naturalWidth || img.width), oh = Math.min(800, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    const copy = (mode === 'blur' || mode === 'sharpen' || mode === 'clone') ? new Uint8ClampedArray(d) : null;
    const cx = ((local.x + layer.w / 2) / layer.w) * ow, cy = ((local.y + layer.h / 2) / layer.h) * oh;
    const rad = Math.max(16, (state.brushSize * 2.4 / Math.max(1, layer.w)) * ow);
    const x0 = Math.max(1, Math.floor(cx - rad)), x1 = Math.min(ow - 2, Math.ceil(cx + rad));
    const y0 = Math.max(1, Math.floor(cy - rad)), y1 = Math.min(oh - 2, Math.ceil(cy + rad));
    const dxPx = srcOffset ? (srcOffset.dx / Math.max(1, layer.w)) * ow : 0;
    const dyPx = srcOffset ? (srcOffset.dy / Math.max(1, layer.h)) * oh : 0;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dist = Math.hypot(x - cx, y - cy);
        if (dist >= rad) continue;
        const f = Math.pow(1 - dist / rad, 1.5);
        const i = (y * ow + x) * 4;
        if (d[i + 3] === 0) continue;
        if (mode === 'dodge') {
          d[i] = Math.min(255, d[i] + 38 * f); d[i + 1] = Math.min(255, d[i + 1] + 38 * f); d[i + 2] = Math.min(255, d[i + 2] + 38 * f);
        } else if (mode === 'burn') {
          const mul = 1 - 0.28 * f;
          d[i] = Math.max(0, d[i] * mul); d[i + 1] = Math.max(0, d[i + 1] * mul); d[i + 2] = Math.max(0, d[i + 2] * mul);
        } else if (mode === 'sponge') {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          const boost = 1 + 0.55 * f;
          d[i] = Math.max(0, Math.min(255, lum + (d[i] - lum) * boost));
          d[i + 1] = Math.max(0, Math.min(255, lum + (d[i + 1] - lum) * boost));
          d[i + 2] = Math.max(0, Math.min(255, lum + (d[i + 2] - lum) * boost));
        } else if (mode === 'blur') {
          let r = 0, g = 0, b = 0;
          for (let ky = -1; ky <= 1; ky++) for (let kx = -1; kx <= 1; kx++) {
            const k = ((y + ky) * ow + (x + kx)) * 4;
            r += copy[k]; g += copy[k + 1]; b += copy[k + 2];
          }
          d[i] = copy[i] * (1 - f) + (r / 9) * f;
          d[i + 1] = copy[i + 1] * (1 - f) + (g / 9) * f;
          d[i + 2] = copy[i + 2] * (1 - f) + (b / 9) * f;
        } else if (mode === 'sharpen') {
          const up = ((y - 1) * ow + x) * 4, dn = ((y + 1) * ow + x) * 4, lt = (y * ow + (x - 1)) * 4, rt = (y * ow + (x + 1)) * 4;
          for (let ch = 0; ch < 3; ch++) {
            const sharp = 5 * copy[i + ch] - copy[up + ch] - copy[dn + ch] - copy[lt + ch] - copy[rt + ch];
            d[i + ch] = Math.max(0, Math.min(255, copy[i + ch] * (1 - 0.5 * f) + sharp * 0.5 * f));
          }
        } else if (mode === 'clone') {
          const sx = Math.round(x + dxPx), sy = Math.round(y + dyPx);
          if (sx >= 0 && sx < ow && sy >= 0 && sy < oh) {
            const si = (sy * ow + sx) * 4;
            d[i] = copy[i] * (1 - f) + copy[si] * f;
            d[i + 1] = copy[i + 1] * (1 - f) + copy[si + 1] * f;
            d[i + 2] = copy[i + 2] * (1 - f) + copy[si + 2] * f;
          }
        }
      }
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer.assetId = registerImageAsset(outUrl);
    const nImg = new Image();
    nImg.onload = () => { imageCache.set(outUrl, nImg); renderCanvas(); };
    nImg.src = outUrl;
  }

  /* Paint Bucket Flood-Fill (G) */
  function applyPaintBucket(pt) {
    const hex = state.brushColor || '#0A84FF';
    const sel = getSelectedLayer();
    if (sel && sel.type === 'image') {
      const local = toLocalCoords(pt, sel);
      if (Math.abs(local.x) <= sel.w / 2 && Math.abs(local.y) <= sel.h / 2) {
        const src = resolveLayerSrc(sel), img = imageCache.get(src);
        if (!img) return;
        const ow = Math.min(800, img.naturalWidth || img.width), oh = Math.min(800, img.naturalHeight || img.height);
        const off = document.createElement('canvas'); off.width = ow; off.height = oh;
        const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
        const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
        const sx = Math.max(0, Math.min(ow - 1, Math.round(((local.x + sel.w / 2) / sel.w) * ow)));
        const sy = Math.max(0, Math.min(oh - 1, Math.round(((local.y + sel.h / 2) / sel.h) * oh)));
        const si = (sy * ow + sx) * 4;
        const tr = d[si], tg = d[si + 1], tb = d[si + 2], ta = d[si + 3];
        const fr = parseInt(hex.slice(1, 3), 16) || 10, fg = parseInt(hex.slice(3, 5), 16) || 132, fb = parseInt(hex.slice(5, 7), 16) || 255;
        const vis = new Uint8Array(ow * oh), stack = [sx, sy];
        while (stack.length) {
          const y = stack.pop(), x = stack.pop(), idx = y * ow + x;
          if (x < 0 || x >= ow || y < 0 || y >= oh || vis[idx]) continue;
          const p = idx * 4;
          if (Math.hypot(d[p] - tr, d[p + 1] - tg, d[p + 2] - tb, d[p + 3] - ta) > 48) continue;
          vis[idx] = 1; d[p] = fr; d[p + 1] = fg; d[p + 2] = fb; d[p + 3] = 255;
          stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
        }
        c.putImageData(idata, 0, 0);
        const outUrl = off.toDataURL('image/png');
        if (!sel.origAssetId) sel.origAssetId = sel.assetId;
        sel.assetId = registerImageAsset(outUrl);
        preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم التلوين بدلو الطلاء!' : 'Paint Bucket filled!'); });
        return;
      }
    }
    state.canvas.bgType = 'solid'; state.canvas.bgColor = hex;
    pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تلوين الخلفية' : 'Background filled');
  }

  /* Selection Operations (Cutout Inside / Keep Inside / Fill / Crop) */
  function applySelectionToPhoto(keepInside) {
    const selL = getSelectedLayer();
    if (!state.psSelection || !selL || selL.type !== 'image') {
      showToast(state.lang === 'ar' ? 'اختر طبقة صورة أولاً' : 'Select a photo layer first');
      return;
    }
    const src = resolveLayerSrc(selL), img = imageCache.get(src);
    if (!img) return;
    const ow = Math.min(900, img.naturalWidth || img.width), oh = Math.min(900, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const s = state.psSelection;
    const mapPt = (px, py) => {
      const loc = toLocalCoords({ x: px, y: py }, selL);
      return { x: ((loc.x + selL.w / 2) / selL.w) * ow, y: ((loc.y + selL.h / 2) / selL.h) * oh };
    };
    const traceSel = (ctx2) => {
      ctx2.beginPath();
      if (s.type === 'rect') {
        const p1 = mapPt(s.x, s.y), p2 = mapPt(s.x + s.w, s.y + s.h);
        ctx2.rect(Math.min(p1.x, p2.x), Math.min(p1.y, p2.y), Math.abs(p2.x - p1.x), Math.abs(p2.y - p1.y));
      } else if (s.type === 'ellipse') {
        const p1 = mapPt(s.x, s.y), p2 = mapPt(s.x + s.w, s.y + s.h);
        ctx2.ellipse((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, Math.abs(p2.x - p1.x) / 2, Math.abs(p2.y - p1.y) / 2, 0, 0, Math.PI * 2);
      } else if (s.type === 'lasso' && s.points?.length > 2) {
        s.points.forEach((p, idx) => { const mp = mapPt(p.x, p.y); if (idx === 0) ctx2.moveTo(mp.x, mp.y); else ctx2.lineTo(mp.x, mp.y); });
        ctx2.closePath();
      }
    };
    c.save();
    c.globalCompositeOperation = keepInside ? 'destination-in' : 'destination-out';
    traceSel(c); c.fillStyle = '#000'; c.fill();
    c.restore();
    const outUrl = off.toDataURL('image/png');
    if (!selL.origAssetId) selL.origAssetId = selL.assetId;
    selL.assetId = registerImageAsset(outUrl);
    state.psSelection = null; updatePsToolUi();
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(keepInside ? (state.lang === 'ar' ? 'تم قص الصورة داخل التحديد' : 'Masked to selection') : (state.lang === 'ar' ? 'تم حذف المنطقة المحددة' : 'Cutout applied')); });
  }

  function applyCanvasCropRect(cr) {
    if (!cr || cr.w < 40 || cr.h < 40) return;
    const dx = -Math.round(cr.x), dy = -Math.round(cr.y);
    state.layers.forEach(l => { l.x += dx; l.y += dy; });
    state.canvas.width = Math.max(200, Math.min(4096, Math.round(cr.w)));
    state.canvas.height = Math.max(200, Math.min(4096, Math.round(cr.h)));
    state.psCrop = null; state.psSelection = null;
    fitCanvasToViewport(); pushHistory(); setToolMode('select');
    showToast(state.lang === 'ar' ? 'تم قص الكانفاس بنجاح!' : 'Canvas cropped!');
  }

  function handlePsPointerDown(e, pt) {
    const tm = state.toolMode;
    if (tm === 'hand') {
      const vp = document.getElementById('canvasViewport');
      pointerState.mode = 'ps-hand';
      pointerState.handStart = { x: e.clientX, y: e.clientY, sl: vp.scrollLeft, st: vp.scrollTop };
      return true;
    }
    if (tm === 'zoom') {
      state.zoom = e.altKey ? Math.max(0.3, state.zoom - 0.25) : Math.min(3, state.zoom + 0.25);
      fitCanvasToViewport(); renderCanvas();
      showToast(`${Math.round(state.zoom * 100)}%`);
      return true;
    }
    if (tm === 'marquee-rect' || tm === 'marquee-ellipse') {
      pointerState.mode = 'ps-marquee';
      pointerState.startPt = pt;
      state.psSelection = { type: tm === 'marquee-ellipse' ? 'ellipse' : 'rect', x: pt.x, y: pt.y, w: 1, h: 1 };
      renderCanvas(); return true;
    }
    if (tm === 'lasso') {
      pointerState.mode = 'ps-lasso';
      state.psSelection = { type: 'lasso', points: [{ x: pt.x, y: pt.y }] };
      renderCanvas(); return true;
    }
    if (tm === 'crop') {
      pointerState.mode = 'ps-crop';
      pointerState.startPt = pt;
      state.psCrop = { x: pt.x, y: pt.y, w: 1, h: 1 };
      renderCanvas(); return true;
    }
    if (tm === 'bucket') { applyPaintBucket(pt); return true; }
    if (tm === 'gradient') {
      pointerState.mode = 'ps-grad';
      state.gradDrag = { x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
      renderCanvas(); return true;
    }
    if (tm === 'clone') {
      if (e.altKey || state.clonePicking || !state.cloneSource) {
        state.cloneSource = { x: pt.x, y: pt.y };
        state.clonePicking = false;
        updatePsToolUi(); renderCanvas();
        showToast(state.lang === 'ar' ? 'تم تحديد مصدر النسخ — اسحب الآن للنسخ' : 'Clone source set — drag to stamp');
        return true;
      }
      let sel = getSelectedLayer();
      if (!sel || sel.type !== 'image') {
        sel = [...state.layers].reverse().find(l => l.visible && !l.locked && l.type === 'image');
        if (sel) state.selectedId = sel.id;
      }
      if (sel && sel.type === 'image') {
        pointerState.mode = 'ps-clone';
        pointerState.cloneOffset = { dx: state.cloneSource.x - pt.x, dy: state.cloneSource.y - pt.y };
        applyPsPixelBrush(sel, pt, 'clone', pointerState.cloneOffset);
      } else {
        showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لاستخدام أداة النسخ' : 'Upload a photo first to use Clone Stamp');
      }
      return true;
    }
    if (['dodge', 'burn', 'sponge', 'blur', 'sharpen'].includes(tm)) {
      let sel = getSelectedLayer();
      if (!sel || sel.type !== 'image') {
        sel = [...state.layers].reverse().find(l => l.visible && !l.locked && l.type === 'image');
        if (sel) state.selectedId = sel.id;
      }
      if (sel && sel.type === 'image') {
        pointerState.mode = 'ps-retouch';
        pointerState.lastRetPt = pt;
        applyPsPixelBrush(sel, pt, tm, null);
      } else {
        showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لاستخدام أدوات التنقيح' : 'Upload a photo first to use retouch tools');
      }
      return true;
    }
    return false;
  }

  function handlePsPointerMove(e, pt) {
    if (pointerState.mode === 'ps-hand' && pointerState.handStart) {
      const vp = document.getElementById('canvasViewport');
      vp.scrollLeft = pointerState.handStart.sl - (e.clientX - pointerState.handStart.x);
      vp.scrollTop = pointerState.handStart.st - (e.clientY - pointerState.handStart.y);
      return true;
    }
    if (pointerState.mode === 'ps-marquee' && state.psSelection) {
      const sp = pointerState.startPt;
      state.psSelection.x = Math.min(sp.x, pt.x); state.psSelection.y = Math.min(sp.y, pt.y);
      state.psSelection.w = Math.abs(pt.x - sp.x); state.psSelection.h = Math.abs(pt.y - sp.y);
      renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-lasso' && state.psSelection) {
      state.psSelection.points.push({ x: pt.x, y: pt.y });
      renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-crop' && state.psCrop) {
      const sp = pointerState.startPt;
      state.psCrop.x = Math.max(0, Math.min(sp.x, pt.x)); state.psCrop.y = Math.max(0, Math.min(sp.y, pt.y));
      state.psCrop.w = Math.min(state.canvas.width - state.psCrop.x, Math.abs(pt.x - sp.x));
      state.psCrop.h = Math.min(state.canvas.height - state.psCrop.y, Math.abs(pt.y - sp.y));
      updatePsToolUi(); renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-grad' && state.gradDrag) {
      state.gradDrag.x2 = pt.x; state.gradDrag.y2 = pt.y;
      renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-clone') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image') applyPsPixelBrush(sel, pt, 'clone', pointerState.cloneOffset);
      return true;
    }
    if (pointerState.mode === 'ps-retouch') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image' && (!pointerState.lastRetPt || Math.hypot(pt.x - pointerState.lastRetPt.x, pt.y - pointerState.lastRetPt.y) > 10)) {
        applyPsPixelBrush(sel, pt, state.toolMode, null);
        pointerState.lastRetPt = pt;
      }
      return true;
    }
    return false;
  }

  function handlePsPointerUp() {
    if (pointerState.mode === 'ps-hand') { pointerState.mode = null; return true; }
    if (pointerState.mode === 'ps-marquee' || pointerState.mode === 'ps-lasso') {
      pointerState.mode = null;
      if (state.psSelection && state.psSelection.type !== 'lasso' && (state.psSelection.w < 10 || state.psSelection.h < 10)) state.psSelection = null;
      updatePsToolUi(); renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-crop') {
      pointerState.mode = null;
      if (state.psCrop && (state.psCrop.w < 30 || state.psCrop.h < 30)) state.psCrop = null;
      updatePsToolUi(); renderCanvas(); return true;
    }
    if (pointerState.mode === 'ps-retouch' || pointerState.mode === 'ps-clone') {
      pointerState.mode = null; pointerState.lastRetPt = null;
      pushHistory(); return true;
    }
    if (pointerState.mode === 'ps-grad' && state.gradDrag) {
      const g = state.gradDrag;
      const deg = Math.round((Math.atan2(g.y2 - g.y1, g.x2 - g.x1) * 180) / Math.PI + 90);
      state.canvas.bgType = 'gradient';
      state.canvas.bgColor = state.brushColor || '#0A84FF';
      state.canvas.bgColor2 = state.brand.accent || '#D4AF37';
      state.canvas.bgAngle = ((deg % 360) + 360) % 360;
      state.gradDrag = null; pointerState.mode = null;
      pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق التدرج اللوني!' : 'Gradient applied!');
      return true;
    }
    if (pointerState.mode === 'ps-clone' || pointerState.mode === 'ps-retouch') {
      pointerState.mode = null; pushHistory(); renderAll(); return true;
    }
    return false;
  }

  /* Wire V0.6 PS Tools Modal & Floating Selection Bar */
  const psToolsModal = document.getElementById('psToolsModal');
  document.getElementById('qtPsTools').addEventListener('click', () => { updatePsToolUi(); psToolsModal.classList.add('open'); });
  document.getElementById('btnClosePsTools').addEventListener('click', () => psToolsModal.classList.remove('open'));
  psToolsModal.addEventListener('click', (e) => { if (e.target === psToolsModal) psToolsModal.classList.remove('open'); });
  document.getElementById('btnPsToolDone').addEventListener('click', () => { state.psSelection = null; state.psCrop = null; setToolMode('select'); });

  document.querySelectorAll('#psToolsModal .ps-tool-btn').forEach(btn => btn.addEventListener('click', () => {
    const tool = btn.dataset.pstool;
    psToolsModal.classList.remove('open');
    if (tool === 'fit') { fitCanvasToViewport(); renderCanvas(); return; }
    if (tool === 'shapes') { setActiveTab('shapes', true); return; }
    if (tool === 'type-h') { addTextLayer('heading'); setActiveTab('text', true); return; }
    if (tool === 'type-v') { addTextLayer('heading'); const s = getSelectedLayer(); if (s) s.vertical = true; setActiveTab('text', true); renderAll(); return; }
    if (tool === 'eyedropper') { startEyedropper(null); return; }
    if (['wand', 'heal', 'clone', 'dodge', 'burn', 'sponge', 'blur', 'sharpen', 'liquify', 'eraser'].includes(tool)) { ensurePhotoForTool(tool); return; }
    setToolMode(tool);
  }));

  document.getElementById('btnSelCutout').addEventListener('click', () => applySelectionToPhoto(false));
  document.getElementById('btnSelMask').addEventListener('click', () => applySelectionToPhoto(true));
  document.getElementById('btnSelFill').addEventListener('click', () => {
    if (!state.psSelection) return;
    const s = state.psSelection;
    const shapeType = s.type === 'ellipse' ? 'circle' : 'rect';
    let bx = s.x, by = s.y, bw = s.w, bh = s.h;
    if (s.type === 'lasso' && s.points?.length) {
      const xs = s.points.map(p => p.x), ys = s.points.map(p => p.y);
      bx = Math.min(...xs); by = Math.min(...ys); bw = Math.max(...xs) - bx; bh = Math.max(...ys) - by;
    }
    const layer = {
      id: uid('shape'), type: 'shape', shape: shapeType, name: 'Selection Fill',
      x: Math.round(bx + bw / 2), y: Math.round(by + bh / 2), w: Math.max(20, Math.round(bw)), h: Math.max(20, Math.round(bh)),
      fill: state.brushColor || '#0A84FF', fillType: 'solid', radius: 0, stroke: 'none', strokeWidth: 0,
      rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false
    };
    state.layers.push(layer); state.selectedId = layer.id; state.psSelection = null;
    updatePsToolUi(); pushHistory(); renderAll();
  });
  document.getElementById('btnSelCrop').addEventListener('click', () => {
    if (!state.psSelection) return;
    const s = state.psSelection;
    if (s.type === 'lasso' && s.points?.length) {
      const xs = s.points.map(p => p.x), ys = s.points.map(p => p.y);
      applyCanvasCropRect({ x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) });
    } else applyCanvasCropRect({ x: s.x, y: s.y, w: s.w, h: s.h });
  });
  document.getElementById('btnApplyCrop').addEventListener('click', () => applyCanvasCropRect(state.psCrop));
  document.getElementById('btnClonePick').addEventListener('click', () => { state.clonePicking = !state.clonePicking; updatePsToolUi(); });
  document.getElementById('btnSelClear').addEventListener('click', () => { state.psSelection = null; state.psCrop = null; updatePsToolUi(); renderCanvas(); });


  /* =========================================================================
     V0.7 ULTIMATE CLEAN EDITION ENGINE
     - Simple / Pro Mode
     - Smart Remove BG Studio (Border-Connected Flood-Fill + AI Neural)
     - PixelForge New Document Dialog
     - Full-Screen Presentation Mode + Slide Layouts + Speaker Notes
     - Layer Styles (fx), Layer Masks, Transform & Adjustment Layers
     - History Panel
     - Advanced PixelForge Filters Gallery + Remaining Tools (Polygonal Lasso,
       Smudge, History Brush, Ruler, Rotate View, Red Eye)
     ========================================================================= */
  state.simpleMode = true;
  state.viewRotation = 0;
  state.rulerLine = null;
  state.polyLassoPts = [];
  state.pageNotes = [''];

  /* 2. Non-Destructive Layer Masks & Adjustment Layers */
  function applyLayerMaskClip(c, layer) {
    const hw = layer.w / 2, hh = layer.h / 2, m = layer.layerMask;
    c.beginPath();
    if (m === 'circle') c.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
    else if (m === 'rounded') drawRoundedRectPath(c, -hw, -hh, layer.w, layer.h, Math.min(hw, hh) * 0.35);
    else if (m === 'arch') {
      c.moveTo(-hw, hh); c.lineTo(-hw, 0); c.arc(0, 0, hw, Math.PI, 0, false); c.lineTo(hw, hh); c.closePath();
    } else if (m === 'star') {
      const r1 = Math.min(hw, hh), r2 = r1 * 0.45;
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 === 0 ? r1 : r2;
        if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r); else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.closePath();
    } else if (m === 'heart') {
      c.moveTo(0, hh * 0.85);
      c.bezierCurveTo(-hw * 1.15, hh * 0.1, -hw * 0.9, -hh * 0.95, 0, -hh * 0.25);
      c.bezierCurveTo(hw * 0.9, -hh * 0.95, hw * 1.15, hh * 0.1, 0, hh * 0.85);
      c.closePath();
    }
    c.clip();
  }

  function applyAdjustmentLayerToCtx(c, w, h, layer) {
    try {
      const idata = c.getImageData(0, 0, w, h), d = idata.data, t = layer.adjType;
      for (let i = 0; i < d.length; i += 4) {
        let r = d[i], g = d[i + 1], b = d[i + 2];
        if (t === 'bw') { const y = 0.299 * r + 0.587 * g + 0.114 * b; d[i] = d[i + 1] = d[i + 2] = y; }
        else if (t === 'invert') { d[i] = 255 - r; d[i + 1] = 255 - g; d[i + 2] = 255 - b; }
        else if (t === 'contrast') { d[i] = Math.max(0, Math.min(255, (r - 128) * 1.38 + 128)); d[i + 1] = Math.max(0, Math.min(255, (g - 128) * 1.38 + 128)); d[i + 2] = Math.max(0, Math.min(255, (b - 128) * 1.38 + 128)); }
        else if (t === 'posterize') { d[i] = Math.round(r / 64) * 64; d[i + 1] = Math.round(g / 64) * 64; d[i + 2] = Math.round(b / 64) * 64; }
        else if (t === 'threshold') { const y = (0.299 * r + 0.587 * g + 0.114 * b) > 128 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = y; }
        else if (t === 'duotone') { const y = (0.299 * r + 0.587 * g + 0.114 * b) / 255; d[i] = Math.round(16 + y * 206); d[i + 1] = Math.round(17 + y * 158); d[i + 2] = Math.round(22 + y * 38); }
        else if (t === 'warm') { d[i] = Math.min(255, r * 1.12); d[i + 1] = Math.min(255, g * 1.03); d[i + 2] = Math.max(0, b * 0.86); }
      }
      c.putImageData(idata, 0, 0);
    } catch { /* ignore tainted canvas */ }
  }

  /* 3. Layer Styles (fx), Mask & Transform Modal */
  const fxModal = document.getElementById('layerFxModal');
  function openLayerFxModal(sel) {
    if (!sel) return;
    if (!sel.fx) sel.fx = { shadowBlur: 0, shadowColor: '#000000', glowSize: 0, glowColor: '#0A84FF', strokeW: 0, strokeColor: '#FFFFFF' };
    document.getElementById('fxSkewX').value = sel.skewX || 0; document.getElementById('fxSkewXVal').textContent = sel.skewX || 0;
    document.getElementById('fxSkewY').value = sel.skewY || 0; document.getElementById('fxSkewYVal').textContent = sel.skewY || 0;
    document.getElementById('fxShadowBlur').value = sel.fx.shadowBlur || 0;
    document.getElementById('fxShadowColor').value = sel.fx.shadowColor || '#000000';
    document.getElementById('fxGlowSize').value = sel.fx.glowSize || 0;
    document.getElementById('fxGlowColor').value = sel.fx.glowColor || '#0A84FF';
    document.getElementById('fxStrokeW').value = sel.fx.strokeW || 0;
    document.getElementById('fxStrokeColor').value = sel.fx.strokeColor || '#FFFFFF';
    document.querySelectorAll('#fxMaskGrid [data-lmask]').forEach(b => b.classList.toggle('active', (sel.layerMask || 'none') === b.dataset.lmask));
    fxModal.classList.add('open');
  }
  document.getElementById('btnCloseLayerFx').addEventListener('click', () => fxModal.classList.remove('open'));
  document.getElementById('btnFxDone').addEventListener('click', () => { pushHistory(); fxModal.classList.remove('open'); });
  fxModal.addEventListener('click', (e) => { if (e.target === fxModal) fxModal.classList.remove('open'); });
  document.getElementById('btnFxFlipH').addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.flipH = !s.flipH; renderCanvas(); } });
  document.getElementById('btnFxFlipV').addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.flipV = !s.flipV; renderCanvas(); } });
  document.getElementById('fxSkewX').addEventListener('input', (e) => { const s = getSelectedLayer(); if (s) { s.skewX = Number(e.target.value); document.getElementById('fxSkewXVal').textContent = s.skewX; renderCanvas(); } });
  document.getElementById('fxSkewY').addEventListener('input', (e) => { const s = getSelectedLayer(); if (s) { s.skewY = Number(e.target.value); document.getElementById('fxSkewYVal').textContent = s.skewY; renderCanvas(); } });
  document.querySelectorAll('#fxMaskGrid [data-lmask]').forEach(b => b.addEventListener('click', () => {
    const s = getSelectedLayer(); if (!s) return;
    s.layerMask = b.dataset.lmask;
    document.querySelectorAll('#fxMaskGrid [data-lmask]').forEach(x => x.classList.toggle('active', x === b));
    renderCanvas();
  }));
  ['fxShadowBlur', 'fxShadowColor', 'fxGlowSize', 'fxGlowColor', 'fxStrokeW', 'fxStrokeColor'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      const s = getSelectedLayer(); if (!s) return;
      if (!s.fx) s.fx = {};
      s.fx.shadowBlur = Number(document.getElementById('fxShadowBlur').value);
      s.fx.shadowColor = document.getElementById('fxShadowColor').value;
      s.fx.glowSize = Number(document.getElementById('fxGlowSize').value);
      s.fx.glowColor = document.getElementById('fxGlowColor').value;
      s.fx.strokeW = Number(document.getElementById('fxStrokeW').value);
      s.fx.strokeColor = document.getElementById('fxStrokeColor').value;
      renderCanvas();
    });
  });

  /* 4. Smart Remove BG Studio (True Border-Connected Flood-Fill + Smooth Alpha Feather + AI Neural) */
  const rmbgModal = document.getElementById('removeBgModal');
  let rmbgWorkingUrl = null, rmbgTargetLayerId = null;

  function computeSmartBorderCutout(img, tol, feather) {
    const maxS = 960;
    const sc = Math.min(1, maxS / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
    const w = Math.max(1, Math.round((img.naturalWidth || img.width) * sc));
    const h = Math.max(1, Math.round((img.naturalHeight || img.height) * sc));
    const off = document.createElement('canvas'); off.width = w; off.height = h;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, w, h);
    const idata = c.getImageData(0, 0, w, h), d = idata.data;
    const vis = new Uint8Array(w * h);
    const seedRef = new Int32Array(w * h); // tracks original border seed pixel index to stop gradient drift!
    const q = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const pushSeed = (x, y) => {
      const idx = y * w + x;
      if (!vis[idx]) { vis[idx] = 1; seedRef[idx] = idx; q[qt++] = idx; }
    };
    for (let x = 0; x < w; x++) { pushSeed(x, 0); pushSeed(x, h - 1); }
    for (let y = 0; y < h; y++) { pushSeed(0, y); pushSeed(w - 1, y); }
    const distRgb = (p1, p2) => {
      const dr = d[p1] - d[p2], dg = d[p1 + 1] - d[p2 + 1], db = d[p1 + 2] - d[p2 + 2];
      return Math.sqrt(dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11) * 1.73;
    };
    const isBg = new Uint8Array(w * h);
    const stepTol = Math.max(12, tol * 0.75);
    const anchorTol = tol * 1.45;
    while (qh < qt) {
      const idx = q[qh++], x = idx % w, y = (idx - x) / w, p = idx * 4, sRef = seedRef[idx], sp = sRef * 4;
      isBg[idx] = 1;
      const nb = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
      for (let k = 0; k < 4; k++) {
        const nx = nb[k][0], ny = nb[k][1];
        if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
        const nidx = ny * w + nx;
        if (vis[nidx]) continue;
        const np = nidx * 4;
        // Dual-threshold check: must match BOTH neighbor AND original border seed (prevents eating subject!)
        if (distRgb(p, np) <= stepTol && distRgb(sp, np) <= anchorTol) {
          vis[nidx] = 1; seedRef[nidx] = sRef; q[qt++] = nidx;
        }
      }
    }
    for (let i = 0; i < w * h; i++) if (isBg[i]) d[i * 4 + 3] = 0;
    // 2-pass smooth alpha feathering on edges
    if (feather > 0) {
      const passes = feather > 30 ? 2 : 1;
      const fStrength = Math.min(0.95, feather / 45);
      for (let pass = 0; pass < passes; pass++) {
        const aCopy = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) aCopy[i] = d[i * 4 + 3];
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const i = y * w + x;
            if (aCopy[i] === 0) continue;
            const sum = aCopy[i - 1] + aCopy[i + 1] + aCopy[i - w] + aCopy[i + w];
            if (sum < 1020) d[i * 4 + 3] = Math.round(aCopy[i] * (1 - fStrength) + (sum / 4) * fStrength);
          }
        }
      }
    }
    c.putImageData(idata, 0, 0);
    return off.toDataURL('image/png');
  }

  function renderRmbgPreview() {
    const layer = state.layers.find(l => l.id === rmbgTargetLayerId);
    if (!layer) return;
    const origSrc = resolveLayerSrc({ assetId: layer.origAssetId || layer.assetId });
    if (!origSrc) return;
    const runWithImg = (img) => {
      const tol = Number(document.getElementById('rmbgTolRange').value);
      const feath = Number(document.getElementById('rmbgFeathRange').value);
      document.getElementById('rmbgTolVal').textContent = tol;
      document.getElementById('rmbgFeathVal').textContent = feath;
      rmbgWorkingUrl = computeSmartBorderCutout(img, tol, feath);
      const pImg = new Image();
      pImg.onload = () => {
        const cv = document.getElementById('rmbgPreviewCanvas'), c = cv.getContext('2d');
        c.clearRect(0, 0, cv.width, cv.height);
        const sc = Math.min(cv.width / pImg.width, cv.height / pImg.height);
        const dw = pImg.width * sc, dh = pImg.height * sc;
        c.drawImage(pImg, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
      };
      pImg.src = rmbgWorkingUrl;
    };
    const cached = imageCache.get(origSrc);
    if (cached && cached.complete && (cached.naturalWidth || cached.width)) {
      runWithImg(cached);
    } else {
      const fresh = new Image();
      fresh.crossOrigin = 'anonymous';
      fresh.onload = () => { imageCache.set(origSrc, fresh); runWithImg(fresh); };
      fresh.src = origSrc;
    }
  }

  function openRemoveBgStudio() {
    let sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') {
      const firstImg = state.layers.find(l => l.type === 'image');
      if (firstImg) { state.selectedId = firstImg.id; sel = firstImg; }
      else { loadDemoStudioPhoto(); sel = getSelectedLayer(); }
    }
    if (!sel) return;
    rmbgTargetLayerId = sel.id;
    rmbgModal.classList.add('open');
    renderRmbgPreview();
  }
  const qtRmBtn = document.getElementById('qtRemoveBg');
  const qtRmClone = qtRmBtn.cloneNode(true);
  qtRmBtn.parentNode.replaceChild(qtRmClone, qtRmBtn);
  qtRmClone.addEventListener('click', openRemoveBgStudio);

  document.getElementById('btnCloseRemoveBg').addEventListener('click', () => rmbgModal.classList.remove('open'));
  rmbgModal.addEventListener('click', (e) => { if (e.target === rmbgModal) rmbgModal.classList.remove('open'); });
  document.getElementById('rmbgTolRange').addEventListener('input', renderRmbgPreview);
  document.getElementById('rmbgFeathRange').addEventListener('input', renderRmbgPreview);
  document.getElementById('btnRmbgApply').addEventListener('click', () => {
    const layer = state.layers.find(l => l.id === rmbgTargetLayerId);
    if (!layer || !rmbgWorkingUrl) return;
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer.assetId = registerImageAsset(rmbgWorkingUrl);
    rmbgModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إزالة الخلفية بدقة!' : 'Smart cutout applied!'); });
  });
  document.getElementById('btnRmbgRestore').addEventListener('click', () => {
    const layer = state.layers.find(l => l.id === rmbgTargetLayerId);
    if (layer && layer.origAssetId) { layer.assetId = layer.origAssetId; preloadAllImages(() => { pushHistory(); renderAll(); renderRmbgPreview(); showToast(state.lang === 'ar' ? 'تم استرجاع الصورة الأصلية' : 'Original restored'); }); }
  });
  document.getElementById('btnRmbgRunAi').addEventListener('click', async () => {
    const layer = state.layers.find(l => l.id === rmbgTargetLayerId);
    if (!layer) return;
    const st = document.getElementById('rmbgStatus');
    st.style.display = 'block'; st.textContent = state.lang === 'ar' ? 'جاري تشغيل محرك الذكاء الاصطناعي داخل المتصفح...' : 'Running in-browser AI neural segmentation...';
    await runRealAiBackgroundRemoval(layer);
    st.style.display = 'none';
    rmbgModal.classList.remove('open');
  });
  document.querySelectorAll('[data-rmbg-fill]').forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.rmbgFill;
    if (f === 'transparent') state.canvas.bgType = 'transparent';
    else if (f === 'gold') { state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#141417'; state.canvas.bgColor2 = '#4A3912'; state.canvas.bgAngle = 135; }
    else { state.canvas.bgType = 'solid'; state.canvas.bgColor = f; }
    pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تبديل الخلفية' : 'Backdrop updated');
  }));

  /* 5. PixelForge New Document Dialog */
  const NEW_DOC_PRESETS = {
    photo: [
      { name: 'Portrait 4×5', w: 1080, h: 1350, unit: 'px', dpi: 72 },
      { name: 'Square 1:1', w: 1080, h: 1080, unit: 'px', dpi: 72 },
      { name: 'Photo 10×15 cm', w: 15, h: 10, unit: 'cm', dpi: 300 },
      { name: 'Photo 20×30 cm', w: 20, h: 30, unit: 'cm', dpi: 300 }
    ],
    print: [
      { name: 'A4 Print', w: 21, h: 29.7, unit: 'cm', dpi: 150 },
      { name: 'Business Card', w: 9, h: 5, unit: 'cm', dpi: 300 },
      { name: 'Roll-Up Banner', w: 85, h: 200, unit: 'cm', dpi: 72 },
      { name: 'Flyer A5', w: 14.8, h: 21, unit: 'cm', dpi: 150 }
    ],
    web: [
      { name: 'Web Hero 1920', w: 1920, h: 1080, unit: 'px', dpi: 72 },
      { name: 'Social Banner', w: 1200, h: 628, unit: 'px', dpi: 72 },
      { name: 'YouTube Cover', w: 1280, h: 720, unit: 'px', dpi: 72 }
    ],
    mobile: [
      { name: 'Story / Reels', w: 1080, h: 1920, unit: 'px', dpi: 72 },
      { name: 'iPhone 16 Pro', w: 1179, h: 2556, unit: 'px', dpi: 72 },
      { name: 'Android UI', w: 1080, h: 2400, unit: 'px', dpi: 72 }
    ],
    film: [
      { name: 'HD 1080p', w: 1920, h: 1080, unit: 'px', dpi: 72 },
      { name: '4K UHD', w: 3840, h: 2160, unit: 'px', dpi: 72 },
      { name: 'Cinema 21:9', w: 2560, h: 1080, unit: 'px', dpi: 72 }
    ],
    slides: [
      { name: 'Widescreen 16:9', w: 1920, h: 1080, unit: 'px', dpi: 72 },
      { name: 'Standard 4:3', w: 1600, h: 1200, unit: 'px', dpi: 72 }
    ]
  };
  const newDocModal = document.getElementById('newDocModal');
  function renderNewDocPresets(cat) {
    const grid = document.getElementById('newDocPresetsGrid');
    grid.innerHTML = (NEW_DOC_PRESETS[cat] || NEW_DOC_PRESETS.photo).map((p, idx) => `
      <button class="newdoc-card ${idx === 0 ? 'active' : ''}" data-nd-idx="${idx}">
        <span style="font-weight:700;font-size:12px">${p.name}</span>
        <span style="font-size:10.5px;color:var(--text-muted)">${p.w} × ${p.h} ${p.unit} · ${p.dpi}ppi</span>
      </button>
    `).join('');
    grid.querySelectorAll('.newdoc-card').forEach(card => card.addEventListener('click', () => {
      const p = NEW_DOC_PRESETS[cat][Number(card.dataset.ndIdx)];
      grid.querySelectorAll('.newdoc-card').forEach(x => x.classList.toggle('active', x === card));
      document.getElementById('ndName').value = p.name;
      document.getElementById('ndW').value = p.w;
      document.getElementById('ndH').value = p.h;
      document.getElementById('ndUnit').value = p.unit;
      document.getElementById('ndDpi').value = String(p.dpi);
    }));
  }
  document.getElementById('btnNewDocOpen').addEventListener('click', () => { renderNewDocPresets('photo'); newDocModal.classList.add('open'); });
  document.getElementById('btnCloseNewDoc').addEventListener('click', () => newDocModal.classList.remove('open'));
  newDocModal.addEventListener('click', (e) => { if (e.target === newDocModal) newDocModal.classList.remove('open'); });
  document.querySelectorAll('#newDocCatSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#newDocCatSeg .seg-btn').forEach(x => x.classList.toggle('active', x === b));
    renderNewDocPresets(b.dataset.ndcat);
  }));
  document.getElementById('btnNdFlip').addEventListener('click', () => {
    const wEl = document.getElementById('ndW'), hEl = document.getElementById('ndH');
    const tmp = wEl.value; wEl.value = hEl.value; hEl.value = tmp;
  });
  document.getElementById('btnNdCreate').addEventListener('click', () => {
    state.docUnit = document.getElementById('ndUnit').value;
    state.docDpi = Number(document.getElementById('ndDpi').value) || 72;
    const wPx = Math.max(200, Math.min(4096, unitToPx(parseFloat(document.getElementById('ndW').value) || 1080)));
    const hPx = Math.max(200, Math.min(4096, unitToPx(parseFloat(document.getElementById('ndH').value) || 1080)));
    const bg = document.getElementById('ndBg').value;
    state.canvas.width = wPx; state.canvas.height = hPx;
    state.canvas.colorMode = document.getElementById('ndColorMode').value || 'rgb';
    const cmykBadge = document.getElementById('btnCmykProofBadge');
    if (cmykBadge) cmykBadge.style.display = state.canvas.colorMode === 'cmyk' ? '' : 'none';
    if (bg === 'transparent') state.canvas.bgType = 'transparent';
    else { state.canvas.bgType = 'solid'; state.canvas.bgColor = bg; }
    state.layers = []; state.selectedId = null;
    newDocModal.classList.remove('open');
    fitCanvasToViewport(); pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? `تم إنشاء ملف جديد (${wPx}×${hPx}px)` : `Created ${document.getElementById('ndName').value} (${wPx}×${hPx}px)`);
  });

  /* 6. Clickable History Panel */
  const historyModal = document.getElementById('historyModal');
  function openHistoryModal() {
    const body = document.getElementById('historyListBody');
    body.innerHTML = state.history.map((_, idx) => `
      <button class="history-item ${idx === state.historyIndex ? 'active' : ''}" data-hidx="${idx}">
        <span>${idx === 0 ? 'Initial Document' : `Edit Step #${idx}`}</span>
        <span style="font-size:10.5px;color:var(--text-muted)">${idx === state.historyIndex ? 'Current' : 'Jump'}</span>
      </button>
    `).join('');
    body.querySelectorAll('[data-hidx]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.hidx);
      state.historyIndex = idx;
      restoreSnapshot(state.history[idx]);
      updateHistoryButtons();
      historyModal.classList.remove('open');
      showToast(state.lang === 'ar' ? `تم الرجوع للخطوة #${idx}` : `Jumped to Step #${idx}`);
    }));
    historyModal.classList.add('open');
  }
  document.getElementById('btnHistoryOpen').addEventListener('click', openHistoryModal);
  document.getElementById('btnCloseHistory').addEventListener('click', () => historyModal.classList.remove('open'));
  historyModal.addEventListener('click', (e) => { if (e.target === historyModal) historyModal.classList.remove('open'); });

  /* 8. Advanced PixelForge Filters Gallery + Remaining Tools (Smudge, History Brush, Red Eye, Ruler, Rotate View, Polygonal Lasso) */
  function applyPsFilterToPhoto(filterName) {
    ensurePhotoForTool('select');
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') return;
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const ow = Math.min(840, img.naturalWidth || img.width), oh = Math.min(840, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data, cp = new Uint8ClampedArray(d);
    if (filterName === 'gaussian' || filterName === 'motion') {
      const rx = filterName === 'motion' ? 8 : 3, ry = filterName === 'motion' ? 0 : 3;
      for (let y = ry; y < oh - ry; y++) for (let x = rx; x < ow - rx; x++) {
        let r = 0, g = 0, b = 0, cnt = 0;
        for (let ky = -ry; ky <= ry; ky++) for (let kx = -rx; kx <= rx; kx++) {
          const k = ((y + ky) * ow + (x + kx)) * 4; r += cp[k]; g += cp[k + 1]; b += cp[k + 2]; cnt++;
        }
        const i = (y * ow + x) * 4; d[i] = r / cnt; d[i + 1] = g / cnt; d[i + 2] = b / cnt;
      }
    } else if (filterName === 'duotone') {
      for (let i = 0; i < d.length; i += 4) {
        const y = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
        d[i] = Math.round(14 + y * 214); d[i + 1] = Math.round(16 + y * 165); d[i + 2] = Math.round(24 + y * 44);
      }
    } else if (filterName === 'glitch') {
      const shift = Math.max(8, Math.round(ow * 0.018));
      for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
        const i = (y * ow + x) * 4;
        const xr = Math.min(ow - 1, x + shift), xb = Math.max(0, x - shift);
        d[i] = cp[(y * ow + xr) * 4];
        d[i + 2] = cp[(y * ow + xb) * 4 + 2];
      }
    } else if (filterName === 'pixelate') {
      const bs = Math.max(8, Math.round(ow / 48));
      for (let y = 0; y < oh; y += bs) for (let x = 0; x < ow; x += bs) {
        const bi = (y * ow + x) * 4;
        for (let dy = 0; dy < bs && y + dy < oh; dy++) for (let dx = 0; dx < bs && x + dx < ow; dx++) {
          const i = ((y + dy) * ow + (x + dx)) * 4;
          d[i] = cp[bi]; d[i + 1] = cp[bi + 1]; d[i + 2] = cp[bi + 2];
        }
      }
    } else if (filterName === 'emboss') {
      for (let y = 1; y < oh - 1; y++) for (let x = 1; x < ow - 1; x++) {
        const i = (y * ow + x) * 4, p1 = ((y - 1) * ow + (x - 1)) * 4, p2 = ((y + 1) * ow + (x + 1)) * 4;
        for (let ch = 0; ch < 3; ch++) d[i + ch] = Math.max(0, Math.min(255, 128 + cp[p2 + ch] - cp[p1 + ch]));
      }
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(`Applied ${filterName} filter!`); });
  }

  document.querySelectorAll('#psToolsModal [data-psfilter]').forEach(b => b.addEventListener('click', () => {
    psToolsModal.classList.remove('open');
    applyPsFilterToPhoto(b.dataset.psfilter);
  }));

  /* Extend PS Tools Modal click for Polygonal Lasso, Ruler, Rotate View, Red Eye, Smudge, History Brush */
  document.querySelectorAll('#psToolsModal [data-pstool]').forEach(btn => btn.addEventListener('click', () => {
    const tool = btn.dataset.pstool;
    if (tool === 'rotate-view') {
      state.viewRotation = (state.viewRotation + 15) % 360;
      document.getElementById('canvasFrame').style.transform = `rotate(${state.viewRotation}deg)`;
      const rb = document.getElementById('btnRotateViewReset');
      if (rb) { rb.style.display = state.viewRotation ? '' : 'none'; rb.textContent = `${state.viewRotation}° ↺`; }
      setToolMode('select');
      showToast(`View Rotated ${state.viewRotation}°`);
    }
  }));
  const cmykBtn = document.getElementById('btnCmykProofBadge');
  if (cmykBtn) cmykBtn.addEventListener('click', () => {
    state.canvas.colorMode = state.canvas.colorMode === 'cmyk' ? 'rgb' : 'cmyk';
    cmykBtn.style.display = state.canvas.colorMode === 'cmyk' ? '' : 'none';
    pushHistory(); renderAll();
    showToast(state.canvas.colorMode === 'cmyk' ? 'CMYK Print Soft-Proof ON' : 'Switched back to RGB');
  });
  const rbReset = document.getElementById('btnRotateViewReset');
  if (rbReset) rbReset.addEventListener('click', () => { state.viewRotation = 0; document.getElementById('canvasFrame').style.transform = ''; rbReset.style.display = 'none'; });

  /* Hook Red Eye, History Brush, Smudge, Ruler, Polygonal Lasso via canvasEl capture listeners */
  canvasEl.addEventListener('pointerdown', (e) => {
    const pt = clientToCanvas(e.clientX, e.clientY);
    if (state.toolMode === 'ruler') {
      state.rulerLine = { x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
      pointerState.mode = 'v07-ruler';
    } else if (state.toolMode === 'poly-lasso') {
      state.polyLassoPts.push({ x: pt.x, y: pt.y });
      state.psSelection = { type: 'lasso', points: [...state.polyLassoPts] };
      updatePsToolUi(); renderCanvas();
    } else if (state.toolMode === 'redeye' || state.toolMode === 'history-brush' || state.toolMode === 'smudge') {
      let sel = getSelectedLayer();
      if (!sel || sel.type !== 'image') {
        sel = [...state.layers].reverse().find(l => l.visible && !l.locked && l.type === 'image');
        if (sel) state.selectedId = sel.id;
      }
      if (sel && sel.type === 'image') applyV07SpecialBrush(sel, pt, state.toolMode);
      else showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لاستخدام هذه الأداة' : 'Upload a photo first to use this tool');
    }
  });
  canvasEl.addEventListener('pointermove', (e) => {
    if (pointerState.mode === 'v07-ruler' && state.rulerLine) {
      const pt = clientToCanvas(e.clientX, e.clientY);
      state.rulerLine.x2 = pt.x; state.rulerLine.y2 = pt.y;
      const dx = pt.x - state.rulerLine.x1, dy = pt.y - state.rulerLine.y1;
      const distPx = Math.round(Math.hypot(dx, dy));
      const distCm = ((distPx / (state.docDpi || 72)) * 2.54).toFixed(1);
      const ang = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
      renderCanvas();
      ctx.save(); ctx.strokeStyle = '#00D4FF'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(state.rulerLine.x1, state.rulerLine.y1); ctx.lineTo(state.rulerLine.x2, state.rulerLine.y2); ctx.stroke();
      ctx.fillStyle = '#0A0A0C'; ctx.fillRect(pt.x + 10, pt.y - 28, 175, 24);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText(`${distPx}px · ${distCm}cm · ${ang}°`, pt.x + 16, pt.y - 12);
      ctx.restore();
    }
  });
  canvasEl.addEventListener('pointerup', () => {
    if (pointerState.mode === 'v07-ruler') { pointerState.mode = null; }
  });

  function applyV07SpecialBrush(layer, pt, mode) {
    const src = resolveLayerSrc(layer), img = imageCache.get(src);
    if (!img) return;
    const local = toLocalCoords(pt, layer);
    if (Math.abs(local.x) > layer.w / 2 || Math.abs(local.y) > layer.h / 2) return;
    const ow = Math.min(800, img.naturalWidth || img.width), oh = Math.min(800, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    const cx = ((local.x + layer.w / 2) / layer.w) * ow, cy = ((local.y + layer.h / 2) / layer.h) * oh;
    const rad = Math.max(18, (state.brushSize * 2.2 / Math.max(1, layer.w)) * ow);
    let origData = null;
    if (mode === 'history-brush' && layer.origAssetId) {
      const oImg = imageCache.get(resolveLayerSrc({ assetId: layer.origAssetId }));
      if (oImg) { const oc = document.createElement('canvas'); oc.width = ow; oc.height = oh; oc.getContext('2d').drawImage(oImg, 0, 0, ow, oh); origData = oc.getContext('2d').getImageData(0, 0, ow, oh).data; }
    }
    const x0 = Math.max(1, Math.floor(cx - rad)), x1 = Math.min(ow - 2, Math.ceil(cx + rad));
    const y0 = Math.max(1, Math.floor(cy - rad)), y1 = Math.min(oh - 2, Math.ceil(cy + rad));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dist = Math.hypot(x - cx, y - cy); if (dist >= rad) continue;
      const i = (y * ow + x) * 4;
      if (mode === 'redeye') {
        if (d[i] > d[i + 1] * 1.45 && d[i] > d[i + 2] * 1.45 && d[i] > 80) d[i] = Math.round((d[i + 1] + d[i + 2]) / 2);
      } else if (mode === 'history-brush' && origData) {
        d[i] = origData[i]; d[i + 1] = origData[i + 1]; d[i + 2] = origData[i + 2]; d[i + 3] = origData[i + 3];
      } else if (mode === 'smudge') {
        const si = (Math.max(0, y - 2) * ow + Math.max(0, x - 2)) * 4;
        d[i] = (d[i] + d[si]) / 2; d[i + 1] = (d[i + 1] + d[si + 1]) / 2; d[i + 2] = (d[i + 2] + d[si + 2]) / 2;
      }
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer.assetId = registerImageAsset(outUrl);
    preloadAllImages(() => { pushHistory(); renderAll(); });
  }

  /* 9. Expanded NUMOTIX Templates & Photo Collage Frames */
  function loadTemplateV07(id) {
    if (['pitch-cover', 'modern-cv', 'fashion-story'].includes(id)) {
      state.layers = [];
      if (id === 'pitch-cover') {
        state.canvas.width = 1920; state.canvas.height = 1080; state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#0A0A0C'; state.canvas.bgColor2 = '#1E1B12'; state.canvas.bgAngle = 135;
        state.layers.push({ id: uid('txt'), type: 'text', name: 'Cover Title', text: 'PITCH DECK 2026', x: 960, y: 460, w: 1500, h: 150, fontSize: 120, fontWeight: '900', fontFamily: FONT_FAMILIES[0].value, color: '#FFFFFF', align: 'center', visible: true, locked: false, opacity: 1, rotation: 0 });
        state.layers.push({ id: uid('txt'), type: 'text', name: 'Tagline', text: 'ENGINEER THE FUTURE · NUMOTIX', x: 960, y: 610, w: 1100, h: 70, fontSize: 42, fontWeight: '700', fontFamily: FONT_FAMILIES[0].value, color: '#D4AF37', align: 'center', visible: true, locked: false, opacity: 1, rotation: 0 });

      } else if (id === 'modern-cv') {
        state.canvas.width = 1240; state.canvas.height = 1754; state.canvas.bgType = 'solid'; state.canvas.bgColor = '#FFFFFF';
        state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Sidebar', x: 200, y: 877, w: 400, h: 1754, fill: '#101114', radius: 0, visible: true, locked: false, opacity: 1, rotation: 0 });
        state.layers.push({ id: uid('txt'), type: 'text', name: 'Name', text: 'YOUR FULL NAME\nSENIOR DESIGNER', x: 800, y: 220, w: 720, h: 180, fontSize: 58, fontWeight: '900', fontFamily: FONT_FAMILIES[0].value, color: '#101114', align: 'left', visible: true, locked: false, opacity: 1, rotation: 0 });
        state.layers.push({ id: uid('txt'), type: 'text', name: 'Experience', text: 'EXPERIENCE\n• Lead Product Designer (2023–2026)\n• Brand & UI Specialist (2020–2023)', x: 800, y: 560, w: 720, h: 280, fontSize: 30, fontWeight: '600', fontFamily: FONT_FAMILIES[0].value, color: '#27272A', align: 'left', visible: true, locked: false, opacity: 1, rotation: 0 });
      } else if (id === 'fashion-story') {
        state.canvas.width = 1080; state.canvas.height = 1920; state.canvas.bgType = 'gradient'; state.canvas.bgColor = '#1C1412'; state.canvas.bgColor2 = '#3D271E'; state.canvas.bgAngle = 160;
        state.layers.push({ id: uid('txt'), type: 'text', name: 'Collection', text: 'NEW SEASON\nCOLLECTION', x: 540, y: 420, w: 920, h: 260, fontSize: 108, fontWeight: '900', fontFamily: FONT_FAMILIES[2].value, color: '#F5E6D3', align: 'center', visible: true, locked: false, opacity: 1, rotation: 0 });
        state.layers.push({ id: uid('txt'), type: 'text', name: 'CTA', text: 'SHOP NOW · 40% OFF', x: 540, y: 1580, w: 620, h: 90, fontSize: 38, fontWeight: '800', fontFamily: FONT_FAMILIES[0].value, color: '#101114', bgPill: true, bgColor: '#F5E6D3', align: 'center', visible: true, locked: false, opacity: 1, rotation: 0 });
      }
      fitCanvasToViewport(); pushHistory(); renderAll();
      return;
    }
    loadTemplate(id);
  }

  function addPhotoCollageFrame(kind) {
    const cx = Math.round(state.canvas.width / 2), cy = Math.round(state.canvas.height / 2);
    if (kind === 'polaroid') {
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Polaroid Base', x: cx, y: cy, w: 540, h: 660, fill: '#FFFFFF', radius: 10, shadow: true, visible: true, locked: false, opacity: 1, rotation: -3 });
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Photo Slot', x: cx, y: cy - 55, w: 480, h: 480, fill: '#1C1C22', radius: 4, visible: true, locked: false, opacity: 1, rotation: -3 });
    } else if (kind === 'grid2') {
      const hw = Math.round(state.canvas.width * 0.44), hh = Math.round(state.canvas.height * 0.84);
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Left Photo Slot', x: Math.round(state.canvas.width * 0.27), y: cy, w: hw, h: hh, fill: '#1C1C22', radius: 22, stroke: '#FFFFFF', strokeWidth: 4, visible: true, locked: false, opacity: 1, rotation: 0 });
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Right Photo Slot', x: Math.round(state.canvas.width * 0.73), y: cy, w: hw, h: hh, fill: '#26262E', radius: 22, stroke: '#FFFFFF', strokeWidth: 4, visible: true, locked: false, opacity: 1, rotation: 0 });
    } else if (kind === 'grid3') {
      const w1 = Math.round(state.canvas.width * 0.45), h1 = Math.round(state.canvas.height * 0.84);
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Main Photo Slot', x: Math.round(state.canvas.width * 0.27), y: cy, w: w1, h: h1, fill: '#1C1C22', radius: 22, stroke: '#FFFFFF', strokeWidth: 4, visible: true, locked: false, opacity: 1, rotation: 0 });
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Top-Right Slot', x: Math.round(state.canvas.width * 0.73), y: Math.round(state.canvas.height * 0.29), w: w1, h: Math.round(h1 * 0.47), fill: '#26262E', radius: 22, stroke: '#FFFFFF', strokeWidth: 4, visible: true, locked: false, opacity: 1, rotation: 0 });
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Bottom-Right Slot', x: Math.round(state.canvas.width * 0.73), y: Math.round(state.canvas.height * 0.71), w: w1, h: Math.round(h1 * 0.47), fill: '#26262E', radius: 22, stroke: '#FFFFFF', strokeWidth: 4, visible: true, locked: false, opacity: 1, rotation: 0 });
    } else if (kind === 'phone') {
      state.layers.push({ id: uid('shape'), type: 'shape', shape: 'rect', name: 'Phone Frame', x: cx, y: cy, w: 420, h: 820, fill: '#101114', radius: 54, stroke: '#71717A', strokeWidth: 8, shadow: true, visible: true, locked: false, opacity: 1, rotation: 0 });
    }
    pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة إطار الصور للكانفاس' : 'Photo frame added!');
  }


  /* =========================================================================
     V0.8 ADOBE CREATIVE SUITE ENGINE (Ps / Ai / Lr + Vertical Tool Strip + FG/BG)
     ========================================================================= */
  state.bgSwatchColor = '#FFFFFF';

  function syncNUMOTIXToolbarUi() {
    document.querySelectorAll('#adobeToolbar .at-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.atool === state.toolMode);
    });
    const fg = document.getElementById('adobeFgSwatch'), bg = document.getElementById('adobeBgSwatch');
    if (fg) fg.style.background = state.brushColor || '#0A84FF';
    if (bg) bg.style.background = state.bgSwatchColor || '#FFFFFF';
  }

  // Hook NUMOTIX Suite Switcher (PixelForge / VectorCore / LuminaLab) — Unified Clean Switcher
  document.querySelectorAll('#studioSwitcher .studio-pill').forEach(btn => {
    const clone = btn.cloneNode(true);
    btn.parentNode.replaceChild(clone, btn);
    clone.addEventListener('click', () => {
      const mode = clone.dataset.studio;
      switchStudio(mode, true);
      const msgs = {
        pixel: state.lang === 'ar' ? 'مساحة عمل PixelForge (القص والتعديل والطبقات)' : 'Nx PixelForge Active',
        vector: state.lang === 'ar' ? 'مساحة عمل VectorCore (الأشكال والفيكتور)' : 'Vx VectorCore Active',
        lightroom: state.lang === 'ar' ? 'مساحة عمل LuminaLab (الألوان والإضاءة والمنحنيات)' : 'Lx LuminaLab Active'
      };
      showToast(msgs[mode] || 'Workspace switched');
    });
  });

  // Wire NUMOTIX Left Vertical Toolbar
  document.querySelectorAll('#adobeToolbar .at-btn').forEach(btn => btn.addEventListener('click', () => {
    const tool = btn.dataset.atool;
    if (tool === 'shapes') { setActiveTab('shapes', true); syncNUMOTIXToolbarUi(); return; }
    if (tool === 'type-h') { addTextLayer('heading'); setActiveTab('text', true); syncNUMOTIXToolbarUi(); return; }
    if (tool === 'eyedropper') { startEyedropper(null); syncNUMOTIXToolbarUi(); return; }
    if (['wand', 'heal', 'clone', 'dodge', 'eraser'].includes(tool)) { ensurePhotoForTool(tool); syncNUMOTIXToolbarUi(); return; }
    setToolMode(tool);
    syncNUMOTIXToolbarUi();
  }));

  // Wire NUMOTIX FG/BG Color Swatches (Click -> Pro Color Studio; X -> Swap; D -> Default B/W)
  const fgBgEl = document.getElementById('adobeFgBg');
  if (fgBgEl) fgBgEl.addEventListener('click', () => {
    openProColorStudio(state.brushColor || '#0A84FF', (hex) => {
      state.brushColor = hex;
      syncNUMOTIXToolbarUi();
      const sel = getSelectedLayer();
      if (sel) {
        if (sel.type === 'text') sel.color = hex;
        else if (sel.type === 'shape' || sel.type === 'polygon' || sel.type === 'icon' || sel.type === 'qr') sel.fill = hex;
        pushHistory(); renderAll();
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 'x') {
      const tmp = state.brushColor || '#0A84FF';
      state.brushColor = state.bgSwatchColor || '#FFFFFF';
      state.bgSwatchColor = tmp;
      syncNUMOTIXToolbarUi();
      showToast(state.lang === 'ar' ? 'تم تبديل اللون الأمامي والخلفي (X)' : 'Swapped FG/BG Colors (X)');
    } else if (k === 'd') {
      state.brushColor = '#000000'; state.bgSwatchColor = '#FFFFFF';
      syncNUMOTIXToolbarUi();
      showToast(state.lang === 'ar' ? 'تم إرجاع الألوان الافتراضية أبيض وأسود (D)' : 'Reset Default B/W Colors (D)');
    }
    setTimeout(syncNUMOTIXToolbarUi, 10);
  });

  syncNUMOTIXToolbarUi();


  /* =========================================================================
     V0.9 ADOBE CREATIVE CLOUD ENGINE
     - Top Menu Bar (File / Edit / Image / Layer / Filter / View)
     - Real PixelForge Levels (Ctrl+L) + Live 256-bin RGB Histogram
     - Flatten Image (Merge all layers to 1 raster layer)
     - Dynamic Brush Size Options Bar + Live Cursor X/Y Info Readout
     ========================================================================= */
  function flattenAllLayers() {
    if (!state.layers.length) return;
    const off = document.createElement('canvas'); off.width = state.canvas.width; off.height = state.canvas.height;
    drawSceneToContext(off.getContext('2d'), off.width, off.height, false);
    const dataUrl = off.toDataURL('image/png');
    const aid = registerImageAsset(dataUrl);
    const flatLayer = {
      id: uid('img'), type: 'image', name: 'Flattened Image', assetId: aid, origAssetId: aid,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1,
      blendMode: 'source-over', visible: true, locked: false,
      brightness: 100, contrast: 100, saturation: 100, exposure: 0, warmth: 0, filterId: 'none'
    };
    state.layers = [flatLayer]; state.selectedId = flatLayer.id;
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم دمج كل الطبقات في طبقة واحدة' : 'Image Flattened to 1 Layer'); });
  }

  /* Live PixelForge Levels (Ctrl+L) & 256-bin RGB Histogram */
  const levelsModal = document.getElementById('levelsModal');
  function drawLevelsHistogram(img) {
    const cv = document.getElementById('levelsHistCanvas'), c = cv.getContext('2d');
    const off = document.createElement('canvas'); off.width = 240; off.height = 160;
    const oc = off.getContext('2d');
    if (img) oc.drawImage(img, 0, 0, 240, 160);
    else drawSceneToContext(oc, 240, 160, false);
    const d = oc.getImageData(0, 0, 240, 160).data;
    const rB = new Uint32Array(256), gB = new Uint32Array(256), bB = new Uint32Array(256), lB = new Uint32Array(256);
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      rB[d[i]]++; gB[d[i + 1]]++; bB[d[i + 2]]++;
      lB[Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2])]++;
    }
    const maxV = Math.max(1, ...lB);
    c.clearRect(0, 0, cv.width, cv.height);
    const drawCh = (bins, color) => {
      c.fillStyle = color;
      for (let x = 0; x < 256; x++) {
        const h = (bins[x] / maxV) * (cv.height - 6);
        c.fillRect((x / 256) * cv.width, cv.height - h, (cv.width / 256) + 0.8, h);
      }
    };
    drawCh(rB, 'rgba(255,69,58,0.35)');
    drawCh(gB, 'rgba(48,209,88,0.35)');
    drawCh(bB, 'rgba(10,132,255,0.35)');
    drawCh(lB, 'rgba(255,255,255,0.55)');
  }

  function openLevelsModal() {
    ensurePhotoForTool('select');
    const sel = getSelectedLayer();
    const img = sel && sel.type === 'image' ? imageCache.get(resolveLayerSrc(sel)) : null;
    document.getElementById('lvlBlack').value = 0; document.getElementById('lvlBlackVal').textContent = '0';
    document.getElementById('lvlGamma').value = 100; document.getElementById('lvlGammaVal').textContent = '1.00';
    document.getElementById('lvlWhite').value = 255; document.getElementById('lvlWhiteVal').textContent = '255';
    levelsModal.classList.add('open');
    setTimeout(() => drawLevelsHistogram(img), 40);
  }
  document.getElementById('btnCloseLevels').addEventListener('click', () => levelsModal.classList.remove('open'));
  levelsModal.addEventListener('click', (e) => { if (e.target === levelsModal) levelsModal.classList.remove('open'); });
  document.getElementById('lvlBlack').addEventListener('input', (e) => document.getElementById('lvlBlackVal').textContent = e.target.value);
  document.getElementById('lvlGamma').addEventListener('input', (e) => document.getElementById('lvlGammaVal').textContent = (Number(e.target.value) / 100).toFixed(2));
  document.getElementById('lvlWhite').addEventListener('input', (e) => document.getElementById('lvlWhiteVal').textContent = e.target.value);
  document.getElementById('btnLevelsAuto').addEventListener('click', () => {
    document.getElementById('lvlBlack').value = 18; document.getElementById('lvlBlackVal').textContent = '18';
    document.getElementById('lvlGamma').value = 108; document.getElementById('lvlGammaVal').textContent = '1.08';
    document.getElementById('lvlWhite').value = 238; document.getElementById('lvlWhiteVal').textContent = '238';
  });
  document.getElementById('btnLevelsApply').addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') { levelsModal.classList.remove('open'); return; }
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const inB = Number(document.getElementById('lvlBlack').value);
    const inW = Math.max(inB + 10, Number(document.getElementById('lvlWhite').value));
    const gamma = Math.max(0.2, Number(document.getElementById('lvlGamma').value) / 100);
    const ow = Math.min(960, img.naturalWidth || img.width), oh = Math.min(960, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    const lut = new Uint8Array(256);
    for (let i = 0; i < 256; i++) {
      let v = Math.max(0, Math.min(1, (i - inB) / (inW - inB)));
      v = Math.pow(v, 1 / gamma);
      lut[i] = Math.round(v * 255);
    }
    for (let i = 0; i < d.length; i += 4) { d[i] = lut[d[i]]; d[i + 1] = lut[d[i + 1]]; d[i + 2] = lut[d[i + 2]]; }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    levelsModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق مستويات الإضاءة (Levels)' : 'Levels applied!'); });
  });

  /* Extra Filters: Sharpen & Film Noise */
  function applyExtraPsFilter(kind) {
    ensurePhotoForTool('select');
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') return;
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const ow = Math.min(840, img.naturalWidth || img.width), oh = Math.min(840, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data, cp = new Uint8ClampedArray(d);
    if (kind === 'noise') {
      for (let i = 0; i < d.length; i += 4) {
        const n = (Math.random() - 0.5) * 46;
        d[i] = Math.max(0, Math.min(255, d[i] + n)); d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n)); d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
      }
    } else if (kind === 'sharpen') {
      for (let y = 1; y < oh - 1; y++) for (let x = 1; x < ow - 1; x++) {
        const i = (y * ow + x) * 4, u = ((y - 1) * ow + x) * 4, dn = ((y + 1) * ow + x) * 4, l = (y * ow + x - 1) * 4, r = (y * ow + x + 1) * 4;
        for (let ch = 0; ch < 3; ch++) d[i + ch] = Math.max(0, Math.min(255, 5 * cp[i + ch] - cp[u + ch] - cp[dn + ch] - cp[l + ch] - cp[r + ch]));
      }
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(`Applied ${kind} filter!`); });
  }

  /* Wire Authentic NUMOTIX Top Menu Bar */
  function closeNUMOTIXMenus() { document.querySelectorAll('#adobeMenuBar .am-wrap.open').forEach(w => w.classList.remove('open')); }
  document.querySelectorAll('#adobeMenuBar .am-wrap').forEach(wrap => {
    const trig = wrap.querySelector('.am-trigger'), menu = wrap.querySelector('.am-menu');
    trig.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = wrap.classList.contains('open');
      closeNUMOTIXMenus();
      if (!wasOpen) {
        const r = trig.getBoundingClientRect();
        menu.style.top = `${r.bottom + 4}px`;
        menu.style.left = `${Math.min(window.innerWidth - 225, Math.max(6, r.left))}px`;
        wrap.classList.add('open');
      }
    });
  });
  document.addEventListener('click', closeNUMOTIXMenus);

  document.querySelectorAll('#adobeMenuBar [data-cmd]').forEach(btn => btn.addEventListener('click', () => {
    const cmd = btn.dataset.cmd; closeNUMOTIXMenus();
    const sel = getSelectedLayer();
    if (cmd === 'new-doc') document.getElementById('btnNewDocOpen').click();
    else if (cmd === 'place-photo') document.getElementById('photoUploadInput').click();
    else if (cmd === 'open-proj') document.getElementById('projectUploadInput').click();
    else if (cmd === 'save-proj') saveProjectJson();
    else if (cmd === 'copy-svg') {
      const svg = buildVectorSvg();
      if (navigator.clipboard) navigator.clipboard.writeText(svg).then(() => showToast('Vector SVG copied to clipboard!')).catch(() => showToast('SVG generated'));
      else showToast('Vector SVG ready in Export');
    } else if (cmd === 'export') document.getElementById('btnExportOpen').click();
    else if (cmd === 'undo') undo();
    else if (cmd === 'redo') redo();
    else if (cmd === 'dup') { if (sel) duplicateLayer(sel.id); }
    else if (cmd === 'flip-h') { if (sel) { sel.flipH = !sel.flipH; pushHistory(); renderCanvas(); } }
    else if (cmd === 'flip-v') { if (sel) { sel.flipV = !sel.flipV; pushHistory(); renderCanvas(); } }
    else if (cmd === 'fill-fg') { state.canvas.bgType = 'solid'; state.canvas.bgColor = state.brushColor || '#0A84FF'; pushHistory(); renderAll(); }
    else if (cmd === 'clear-sel') { state.psSelection = null; state.psCrop = null; setToolMode('select'); }
    else if (cmd === 'levels') openLevelsModal();
    else if (cmd === 'auto-tone') { ensurePhotoForTool('select'); const s = getSelectedLayer(); if (s && s.type === 'image') { s.brightness = 106; s.contrast = 114; s.saturation = 112; s.clarity = 18; pushHistory(); renderAll(); showToast('Auto Tone applied!'); } }
    else if (cmd === 'remove-bg') openRemoveBgStudio();
    else if (cmd === 'rot-cw' || cmd === 'rot-ccw') { resizeCanvasPreservingCenter(state.canvas.height, state.canvas.width); showToast('Canvas rotated 90°'); }
    else if (cmd === 'cmyk-toggle') {
      state.canvas.colorMode = state.canvas.colorMode === 'cmyk' ? 'rgb' : 'cmyk';
      const b = document.getElementById('btnCmykProofBadge'); if (b) b.style.display = state.canvas.colorMode === 'cmyk' ? '' : 'none';
      pushHistory(); renderAll(); showToast(state.canvas.colorMode === 'cmyk' ? 'CMYK Soft-Proof ON' : 'RGB Mode');
    } else if (cmd === 'new-text') { addTextLayer('heading'); setActiveTab('text', true); }
    else if (cmd === 'new-shape') setActiveTab('shapes', true);
    else if (cmd === 'layer-fx') { if (sel) openLayerFxModal(sel); else showToast('Select a layer first'); }
    else if (cmd.startsWith('adj-')) {
      const m = cmd.replace('adj-', '');
      const l = { id: uid('adj'), type: 'adjustment', adjType: m, name: `Adj: ${m.toUpperCase()}`, x: 0, y: 0, w: state.canvas.width, h: state.canvas.height, opacity: 1, visible: true, locked: false };
      state.layers.push(l); state.selectedId = l.id; pushHistory(); renderAll();
    } else if (cmd === 'group') toggleGroupSelected();
    else if (cmd === 'flatten') flattenAllLayers();
    else if (cmd.startsWith('flt-')) {
      const f = cmd.replace('flt-', '');
      if (f === 'noise' || f === 'sharpen') applyExtraPsFilter(f);
      else applyPsFilterToPhoto(f);
    } else if (cmd === 'zoom-in') document.getElementById('btnZoomIn').click();
    else if (cmd === 'zoom-out') document.getElementById('btnZoomOut').click();
    else if (cmd === 'zoom-fit') { fitCanvasToViewport(); renderCanvas(); }
    else if (cmd === 'toggle-rulers') document.getElementById('btnRulersToggle').click();
    else if (cmd === 'toggle-grid') document.getElementById('btnGridToggle').click();
    else if (cmd === 'toggle-bleed') document.getElementById('btnBleedToggle').click();
    else if (cmd === 'toggle-preview') toggleCleanPreview();
  }));

  /* Dynamic Inline Brush Size Options Bar + Live Cursor X/Y Readout */
  const psSzRange = document.getElementById('psBrushSzRange'), psSzLbl = document.getElementById('psBrushSzLbl');
  if (psSzRange) psSzRange.addEventListener('input', (e) => { state.brushSize = Number(e.target.value); if (psSzLbl) psSzLbl.textContent = state.brushSize; });
  const _origSyncNUMOTIX = syncNUMOTIXToolbarUi;
  syncNUMOTIXToolbarUi = function () {
    _origSyncNUMOTIX();
    const opts = document.getElementById('psInlineOpts');
    if (opts) opts.classList.toggle('show', ['brush', 'eraser', 'clone', 'heal', 'dodge', 'burn', 'sponge', 'blur', 'sharpen', 'smudge', 'liquify', 'history-brush'].includes(state.toolMode));
  };
  canvasEl.addEventListener('pointermove', (e) => {
    const pt = clientToCanvas(e.clientX, e.clientY);
    const info = document.getElementById('adobeInfoReadout');
    if (info) info.textContent = `X:${Math.round(pt.x)} Y:${Math.round(pt.y)} · ${(state.canvas.colorMode || 'rgb').toUpperCase()} · ${state.docDpi || 72}ppi`;
  });
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'l') { e.preventDefault(); openLevelsModal(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') { e.preventDefault(); document.getElementById('btnNewDocOpen').click(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'r') { e.preventDefault(); document.getElementById('btnRulersToggle').click(); }
  });


  /* =========================================================================
     V1.0 NUMOTIX STUDIO FLAGSHIP ENGINE
     (Brand Logo Stamp, Color Balance Ctrl+B, Tiled Watermark, Floor Reflection,
      CSS Design Specs Export, Keyboard Shortcuts Guide)
     ========================================================================= */
  const NUMOTIX_FULL_LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfsAAAIICAYAAABpZUf4AAEAAElEQVR42uz9eZxcV3Yfhn/PufdVVe/d2AESJAGCG7gTIDkccggus2tGI8lqSZacOHZsyY7zsS0nTuzYVrMntpOf7XhREjue/BxbthZ7ME4UbR5tI2IWaTaQQw6JISkON4DYgd67qt6795z8cd+relVd1d3cQDR5v/wUu1FV/Wp5992zfc/3ABERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERbwwUv4KIiIiIiLfBhmjp3xq/mmjsIyIiIiIu+f5e2OKprvuPEbA/N87TvQz1WzfcU1McDl28XoH9Ckzr2/paEdHYR0RERLxn9/DJScbZs4Rt24LB3H9YMQ0BAaRvwYpS/hIihMdAeAwKZoUI4ccOM84+S3gIEuz4zeHJ+59VfPazAhECka6aDqD8np/7OcbjjzMWFwnDw4oj2xQ4rCUHIDoC0dhHREREvG/25+J+WfsQBxLgqGDots0YG55A5mqw3iBLh6EyBpFBGGJAhgAagjWjZLiqbASCGkwlIWMGmG1VYBJDMApSARwTDBlUIVzxonUAAoIlhVGDphIyqBAazYto1s9BXQY4RdOdgaPvA/YiZGAGy0fnANTXNuZauC3U9dVEJyAa+4iIiIjLfg8mYAqYQp5Fn15vJGuxY98EzEAVli2GN10Pke1W3RjBb7cq14B4Z6VSE6pWR6ytjhimCohrIBqwtjZGsAkxQYlBbEHWgtnk/2ZQ8ZMtlBnMBiCAiMFswczwAigRiAggAyKFEEFIoV6g4qE+g2ZNSFqHazbgsyz14i+4zF1IG/UZbi4vo7FUzxrLCxlwWolPgGvPY27+BOqL82h8/yyAZv596crvcIqAaUHkDERjHxEREXHZGPepqfCv6WlZ9an7PlbFqefHK+O1UbF2M7PdmoxOXEukuxOVawn+FpvYEWMtSTI0wtZW2TCxSUDWgEwCNhacWLC1ABsQEchU4e0wlBNlYgAkaipKNgGzbRl7BINOYIawAbEBESDK4Xhk4ERgbAK2FVDuACgBqSgMA0ykBA9SAWkGo8JwKfsshctSpGmKalrHUHMZaaOONG2gXl/E4sJso744t9ycX3A+dd9RlzytmV5Ao34KuPDU0Ig9eeOHPzDzxOc+lxVxfyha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fl6cgzjX/BomLpaPnGskqV5Fm5mLlvPVcryp6QC0dySg1Wd/zguXiPDwww+bxx777o89+dRTjx45dgRRJfYKhVcPMODFt87R/AUGnMtAAFWrVb3vvvt67rzxht8Ckbarpp7r5Tz88MM0NDTkb7z55n9+9113L5w1c6YkjZQM87R1Gzg30595Z2eHP3DgoPnvX//6gdde3f43Br7whWzwg1VbL62xP3ToUMEcarTSTe3RvQB0FrbpNDVDZkKWOZ47b57cc88n1vzwD//I7+fkDPMxn8UGCi76lzWkteAhU1pXihojinQ+XWirq02yT3FQtEdAYbErlPSSzTMIBw9NcX4K2kZ7lFd4+znpUT9KZL99eysi8OLbShs5eVGLAxQoxLGKQ9I7aV6jl8BsN8zIsox6enrwic19199116d+cWhoyJ/HZv/Q2LJliw4NDfmNa9b+zCc+8YmVPTN6JPPOBNZwSD8SU95SKO9779+vVesCOiw0ODgoRIT777//j37kR3707nXr1nkAHMcxxVGELMuanTagYHjF+2bmoUgpT49aC/+MA7FToziWKI7FRpGa0K7XdMzOlgko3qLPf5YXyUv61CQ/AYDPMhhrYaPY1God+ul777W33XbrV27etOlHh4eH3YMPPvih08gFv6Zen0gajYZmmYPzvlWSaOfttMc3UpAnp0eXrVee2UWeyYVCmh+nvEgRWH15WU8FXkOaP/T4B10L77OmYyAiTSekyQvC2UKwIoCgxkc4NX3hyou2Ewl5SmDE3HZehId5PvVP/Z3f+R0CMPbKq689NDz8GNfrdYnjWAG8bwo/OGYKE1eQJAkvX77c3X3XnT983aab/8ng4KAWUszn6BTTAw884G+66YYv3HHb7T++/KqrsiRNDeUdJ865nGSb81QwtUwb24qOjIyZb3/7W/V3333vrx89uvvI4OAFkxf/eIx90YrRyJKOwLYNNZt2IknTbTxjxXHT+wutNhGSNOOrV16rd/Xd9cWNGzf91eHhYZfXMD42G4bmQI62qL2957cpEJYTUoCmCMaFegg67d7klJrQSpKHs6p6SSVhcqGuZh1OC2MLgcJB1OUHVutwzylD/rwWaHGqaDE8RUOGo+hJhwehGfpCvGum8L3zzahPFbA2wvr167Pedav/0YIrr1y7ZcsWbYvyPw4QM+vGjbesXHHVNb983XUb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";

  function stampNumotixLogoLayer() {
    const aid = registerImageAsset(NUMOTIX_FULL_LOGO_SRC);
    const layer = {
      id: uid('img'), type: 'image', name: 'NUMOTIX Logo', assetId: aid, origAssetId: aid,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height * 0.18),
      w: 254, h: 260, rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false,
      brightness: 100, contrast: 100, saturation: 100, exposure: 0, warmth: 0, filterId: 'none'
    };
    state.layers.push(layer); state.selectedId = layer.id;
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة شعار NUMOTIX للكانفاس' : 'NUMOTIX Logo stamped!'); });
  }

  function createFloorReflection() {
    const sel = getSelectedLayer();
    if (!sel) { showToast(state.lang === 'ar' ? 'اختر عنصراً أولاً' : 'Select a layer first'); return; }
    const copy = JSON.parse(JSON.stringify(sel));
    copy.id = uid(sel.type);
    copy.name = (sel.name || sel.type) + ' (Reflection)';
    copy.flipV = !sel.flipV;
    copy.y = Math.round(sel.y + (sel.h || 120) * 0.96);
    copy.opacity = Math.min(0.32, (sel.opacity ?? 1) * 0.32);
    state.layers.splice(state.layers.indexOf(sel), 0, copy);
    state.selectedId = copy.id;
    pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تم إنشاء انعكاس أرضي احترافي' : 'Mirror floor reflection created!');
  }

  function copySelectedCssSpecs() {
    const sel = getSelectedLayer();
    const lines = sel
      ? [
          `/* NUMOTIX Studio CSS Specs — ${sel.name || sel.type} */`,
          `width: ${Math.round(sel.w || 0)}px; height: ${Math.round(sel.h || 0)}px;`,
          `opacity: ${sel.opacity ?? 1}; mix-blend-mode: ${sel.blendMode || 'normal'};`,
          sel.type === 'text' ? `font-size: ${sel.fontSize}px; font-weight: ${sel.fontWeight}; color: ${sel.color};` : `background: ${sel.fill || 'transparent'}; border-radius: ${sel.radius || 0}px;`
        ]
      : [
          `/* NUMOTIX Canvas CSS */`,
          `width: ${state.canvas.width}px; height: ${state.canvas.height}px;`,
          state.canvas.bgType === 'gradient' ? `background: linear-gradient(${state.canvas.bgAngle}deg, ${state.canvas.bgColor}, ${state.canvas.bgColor2});` : `background: ${state.canvas.bgColor};`
        ];
    const css = lines.join('\n');
    if (navigator.clipboard) navigator.clipboard.writeText(css).then(() => showToast(state.lang === 'ar' ? 'تم نسخ كود CSS للعنصر!' : 'CSS Specs copied to clipboard!')).catch(() => showToast('CSS Specs ready'));
    else showToast('CSS Specs generated');
  }

  /* Color Balance (Ctrl+B) */
  const cbModal = document.getElementById('colorBalModal');
  function openColorBalanceModal() {
    ensurePhotoForTool('select');
    ['cbCr', 'cbMg', 'cbYb'].forEach(id => { document.getElementById(id).value = 0; document.getElementById(id + 'Val').textContent = '0'; });
    cbModal.classList.add('open');
  }
  document.getElementById('btnCloseColorBal').addEventListener('click', () => cbModal.classList.remove('open'));
  cbModal.addEventListener('click', (e) => { if (e.target === cbModal) cbModal.classList.remove('open'); });
  ['cbCr', 'cbMg', 'cbYb'].forEach(id => document.getElementById(id).addEventListener('input', (e) => { document.getElementById(id + 'Val').textContent = e.target.value; }));
  document.getElementById('btnCbReset').addEventListener('click', () => { ['cbCr', 'cbMg', 'cbYb'].forEach(id => { document.getElementById(id).value = 0; document.getElementById(id + 'Val').textContent = '0'; }); });
  document.getElementById('btnCbApply').addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') { cbModal.classList.remove('open'); return; }
    const src = resolveLayerSrc(sel), img = imageCache.get(src); if (!img) return;
    const cr = Number(document.getElementById('cbCr').value) * 0.8;
    const mg = Number(document.getElementById('cbMg').value) * 0.8;
    const yb = Number(document.getElementById('cbYb').value) * 0.8;
    const ow = Math.min(900, img.naturalWidth || img.width), oh = Math.min(900, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = Math.max(0, Math.min(255, d[i] + cr));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + mg));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + yb));
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    cbModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق توازن الألوان!' : 'Color Balance applied!'); });
  });

  /* Tiled Watermark Stamp Modal */
  const wmModal = document.getElementById('watermarkModal');
  document.getElementById('btnCloseWatermark').addEventListener('click', () => wmModal.classList.remove('open'));
  wmModal.addEventListener('click', (e) => { if (e.target === wmModal) wmModal.classList.remove('open'); });
  document.getElementById('wmOpRange').addEventListener('input', (e) => { document.getElementById('wmOpVal').textContent = e.target.value + '%'; });
  document.getElementById('btnWmApply').addEventListener('click', () => {
    const txt = document.getElementById('wmTextInput').value.trim() || '© NUMOTIX';
    const op = Number(document.getElementById('wmOpRange').value) / 100;
    const off = document.createElement('canvas'); off.width = state.canvas.width; off.height = state.canvas.height;
    const c = off.getContext('2d');
    c.save(); c.fillStyle = `rgba(255,255,255,${op})`; c.font = '800 38px Inter, sans-serif'; c.textAlign = 'center';
    c.translate(off.width / 2, off.height / 2); c.rotate(-Math.PI / 6);
    for (let y = -off.height; y <= off.height; y += 220) {
      for (let x = -off.width; x <= off.width; x += 420) c.fillText(txt, x, y);
    }
    c.restore();
    const aid = registerImageAsset(off.toDataURL('image/png'));
    const layer = {
      id: uid('img'), type: 'image', name: 'Watermark Grid', assetId: aid, origAssetId: aid,
      x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
      w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false,
      brightness: 100, contrast: 100, saturation: 100, exposure: 0, warmth: 0, filterId: 'none'
    };
    state.layers.push(layer); state.selectedId = layer.id; wmModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة العلامة المائية!' : 'Watermark Grid added!'); });
  });

  /* Keyboard Shortcuts Modal */
  const scModal = document.getElementById('shortcutsModal');
  document.getElementById('btnCloseShortcuts').addEventListener('click', () => scModal.classList.remove('open'));
  scModal.addEventListener('click', (e) => { if (e.target === scModal) scModal.classList.remove('open'); });

  /* Wire new V1.0 menu commands & Ctrl+B / ? shortcuts */
  document.querySelectorAll('#adobeMenuBar [data-cmd]').forEach(btn => btn.addEventListener('click', () => {
    const cmd = btn.dataset.cmd;
    if (cmd === 'color-balance') openColorBalanceModal();
    else if (cmd === 'watermark') wmModal.classList.add('open');
    else if (cmd === 'mirror-reflect') createFloorReflection();
    else if (cmd === 'insert-logo') stampNumotixLogoLayer();
    else if (cmd === 'copy-css') copySelectedCssSpecs();
    else if (cmd === 'shortcuts') scModal.classList.add('open');
  }));
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); openColorBalanceModal(); }
    if (e.key === '?') { e.preventDefault(); scModal.classList.add('open'); }
  });


  /* =========================================================================
     V1.0.1 TRUE BITMAP ERASER ENGINE + LIVE BRUSH CURSOR RING
     ========================================================================= */
  let eraseSession = null;

  function startRealBitmapErase(layer, canvasPt) {
    const src = resolveLayerSrc(layer), img = imageCache.get(src);
    if (!img) return;
    const ow = Math.min(1200, img.naturalWidth || img.width), oh = Math.min(1200, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    eraseSession = { layer, off, c, ow, oh, lastLocal: null };
    pointerState.mode = 'erase';
    eraseAtCanvasPt(canvasPt);
  }

  function eraseAtCanvasPt(canvasPt) {
    if (!eraseSession) return;
    const { layer, off, c, ow, oh } = eraseSession;
    const local = toLocalCoords(canvasPt, layer);
    const sx = layer.flipH ? -local.x : local.x;
    const sy = layer.flipV ? -local.y : local.y;
    const px = ((sx + layer.w / 2) / Math.max(1, layer.w)) * ow;
    const py = ((sy + layer.h / 2) / Math.max(1, layer.h)) * oh;
    const rad = Math.max(8, ((state.brushSize * 1.4) / Math.max(1, layer.w)) * ow);
    c.save();
    c.globalCompositeOperation = 'destination-out';
    const stamp = (x, y) => {
      const grad = c.createRadialGradient(x, y, rad * 0.45, x, y, rad);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = grad;
      c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.fill();
    };
    if (eraseSession.lastLocal) {
      const dx = px - eraseSession.lastLocal.x, dy = py - eraseSession.lastLocal.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / Math.max(2, rad * 0.3)));
      for (let i = 1; i <= steps; i++) stamp(eraseSession.lastLocal.x + (dx * i) / steps, eraseSession.lastLocal.y + (dy * i) / steps);
    } else stamp(px, py);
    c.restore();
    eraseSession.lastLocal = { x: px, y: py };
    // Live preview directly from offscreen canvas in imageCache!
    const liveKey = '__live_erase_' + layer.id;
    imageCache.set(liveKey, off);
    if (!layer.origAssetId) layer.origAssetId = layer.assetId;
    layer._prevAssetId = layer._prevAssetId || layer.assetId;
    imageAssetStore.set(liveKey, liveKey);
    layer.assetId = liveKey;
    renderCanvas();
  }

  function continueRealBitmapErase(canvasPt) {
    eraseAtCanvasPt(canvasPt);
  }

  function finishRealBitmapErase() {
    if (!eraseSession) { pointerState.mode = null; return; }
    const { layer, off } = eraseSession;
    const outUrl = off.toDataURL('image/png');
    const newId = registerImageAsset(outUrl);
    layer.assetId = newId;
    delete layer._prevAssetId;
    eraseSession = null;
    pointerState.mode = null;
    preloadAllImages(() => { pushHistory(); renderAll(); });
  }

  if (document.readyState === 'complete') { setTimeout(init, 0); } else { window.addEventListener('load', init); }

  /* === V2.0 & V2.5 MODULES INSIDE MAIN STUDIO SCOPE === */
(function initNumotixV20() {
  const shell = document.getElementById('appShell');
  const btnTools = document.getElementById('btnToggleTools');
  const btnPanel = document.getElementById('btnTogglePanel');
  const btnBottom = document.getElementById('btnToggleBottom');
  const btnFull = document.getElementById('btnRealFullscreen');
  const btnClosePanel = document.getElementById('btnCloseMobilePanel');
  const canvasViewport = document.getElementById('canvasViewport');

  function refitStage() {
    setTimeout(() => {
      if (typeof fitCanvasToViewport === 'function') fitCanvasToViewport();
      if (typeof renderCanvas === 'function') renderCanvas();
    }, 35);
  }

  function syncV20Buttons() {
    if (btnTools) btnTools.classList.toggle('active', !shell.classList.contains('v20-hide-tools'));
    if (btnPanel) btnPanel.classList.toggle('active', !shell.classList.contains('v20-hide-panel'));
    if (btnBottom) btnBottom.classList.toggle('active', !shell.classList.contains('v20-hide-bottom'));
  }

  if (btnTools) btnTools.addEventListener('click', () => {
    shell.classList.toggle('v20-hide-tools');
    syncV20Buttons(); refitStage();
  });
  if (btnPanel) btnPanel.addEventListener('click', () => {
    shell.classList.toggle('v20-hide-panel');
    if (window.innerWidth <= 900) {
      document.getElementById('inspectorPanel').classList.toggle('mobile-open', !shell.classList.contains('v20-hide-panel'));
    }
    syncV20Buttons(); refitStage();
  });
  if (btnBottom) btnBottom.addEventListener('click', () => {
    shell.classList.toggle('v20-hide-bottom');
    syncV20Buttons(); refitStage();
  });
  if (btnClosePanel) btnClosePanel.addEventListener('click', () => {
    shell.classList.add('v20-hide-panel');
    document.getElementById('inspectorPanel').classList.remove('mobile-open');
    syncV20Buttons(); refitStage();
  });

  // Clicking a desktop rail tab opens Inspector Panel if hidden, or toggles it closed if already open on same tab
  document.querySelectorAll('.rail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      shell.classList.remove('v20-hide-panel');
      syncV20Buttons(); refitStage();
    });
  });

  // Real Fullscreen toggle
  function toggleRealFullscreen() {
    const isFull = !!document.fullscreenElement;
    if (!isFull) {
      shell.classList.add('v20-hide-tools', 'v20-hide-panel', 'v20-hide-bottom');
      syncV20Buttons();
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      if (typeof showToast === 'function') showToast(state.lang === 'ar' ? 'وضع ملء الشاشة — اضغط Tab لإظهار الأدوات' : 'Fullscreen Canvas — press Tab for Tools');
    } else {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
    refitStage();
  }
  if (btnFull) btnFull.addEventListener('click', toggleRealFullscreen);

  // Desktop Mouse Wheel Zoom & Live Eyedropper Loupe on pointermove
  if (canvasViewport) {
    canvasViewport.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
        if (!e.shiftKey) {
          e.preventDefault();
          const dir = e.deltaY < 0 ? 0.1 : -0.1;
          state.zoom = Math.max(0.25, Math.min(3.5, +(state.zoom + dir).toFixed(2)));
          if (typeof applyCanvasDisplaySize === 'function') applyCanvasDisplaySize();
          if (typeof renderCanvas === 'function') renderCanvas();
        }
      }
    }, { passive: false });
  }
  const cEl = document.getElementById('studioCanvas');
  if (cEl) {
    cEl.addEventListener('pointermove', (e) => {
      if (state.toolMode === 'eyedropper' && typeof sampleCanvasColorAt === 'function') {
        const pt = clientToCanvas(e.clientX, e.clientY);
        const hex = sampleCanvasColorAt(pt.x, pt.y);
        const loupe = document.getElementById('eyedropperLoupe');
        if (loupe) {
          document.getElementById('eyedropperSwatch').style.background = hex;
          document.getElementById('eyedropperHex').textContent = hex;
          loupe.style.left = `${e.clientX + 16}px`;
          loupe.style.top = `${e.clientY - 22}px`;
          loupe.classList.add('show');
        }
      }
    });
  }

  /* ============================================================================
     1. AUTO-ENHANCE ENGINE (2%-98% PERCENTILE HISTOGRAM NORMALIZATION)
  ============================================================================ */
  function runAutoEnhancePhoto() {
    let sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') sel = [...state.layers].reverse().find(l => l.visible && l.type === 'image');
    if (!sel) { showToast(state.lang === 'ar' ? 'ارفع صورة أولاً للتحسين التلقائي' : 'Upload a photo first for Auto Enhance'); return; }
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const ow = Math.min(1000, img.naturalWidth || img.width), oh = Math.min(1000, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    const hR = new Uint32Array(256), hG = new Uint32Array(256), hB = new Uint32Array(256);
    let total = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 20) continue;
      hR[d[i]]++; hG[d[i + 1]]++; hB[d[i + 2]]++; total++;
    }
    if (!total) return;
    function bounds(hist) {
      const lowT = total * 0.015, highT = total * 0.985;
      let acc = 0, lo = 0, hi = 255;
      for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= lowT) { lo = v; break; } }
      acc = 0;
      for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= highT) { hi = v; break; } }
      return [lo, Math.max(lo + 10, hi)];
    }
    const [rLo, rHi] = bounds(hR), [gLo, gHi] = bounds(hG), [bLo, bHi] = bounds(hB);
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      d[i] = Math.max(0, Math.min(255, Math.round(((d[i] - rLo) / (rHi - rLo)) * 255)));
      d[i + 1] = Math.max(0, Math.min(255, Math.round(((d[i + 1] - gLo) / (gHi - gLo)) * 255)));
      d[i + 2] = Math.max(0, Math.min(255, Math.round(((d[i + 2] - bLo) / (bHi - bLo)) * 255)));
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم التحسين التلقائي للإضاءة والألوان!' : 'Auto Tone & Contrast applied!'); });
  }

  /* ============================================================================
     2. DUOTONE & GRADIENT MAP STUDIO
  ============================================================================ */
  const DUO_PRESETS = [
    { name: 'NUMOTIX Cyan', s: '#060C18', h: '#00D4FF' },
    { name: 'Gold Noir', s: '#0F0D0A', h: '#D4AF37' },
    { name: 'Sunset', s: '#1D0C2E', h: '#FF6B4A' },
    { name: 'Emerald', s: '#051A14', h: '#34D399' },
    { name: 'Crimson', s: '#16070B', h: '#FF3B6B' },
    { name: 'Violet', s: '#120826', h: '#A78BFA' },
    { name: 'Sepia Film', s: '#1F140A', h: '#F3D9B1' },
    { name: 'Blueprint', s: '#0A1E46', h: '#BAE6FD' }
  ];
  const duoModal = document.getElementById('duotoneModal');
  const duoPresetsEl = document.getElementById('duotonePresets');
  if (duoPresetsEl) {
    duoPresetsEl.innerHTML = DUO_PRESETS.map((p, idx) =>
      `<button class="duotone-chip" data-duo="${idx}" style="background:linear-gradient(135deg,${p.s},${p.h})">${p.name}</button>`
    ).join('');
    duoPresetsEl.querySelectorAll('[data-duo]').forEach(b => b.addEventListener('click', () => {
      const p = DUO_PRESETS[Number(b.dataset.duo)];
      document.getElementById('duoShadowColor').value = p.s;
      document.getElementById('duoHighColor').value = p.h;
    }));
  }
  const duoIntRange = document.getElementById('duoIntensityRange');
  if (duoIntRange) duoIntRange.addEventListener('input', () => {
    document.getElementById('duoIntensityLbl').textContent = duoIntRange.value + '%';
  });
  function openDuotoneStudio() {
    let sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') sel = [...state.layers].reverse().find(l => l.visible && l.type === 'image');
    if (!sel) { showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لتطبيق Duotone' : 'Upload a photo first for Duotone'); return; }
    state.selectedId = sel.id;
    duoModal.classList.add('open');
  }
  document.getElementById('btnCloseDuotone')?.addEventListener('click', () => duoModal.classList.remove('open'));
  document.getElementById('btnCancelDuotone')?.addEventListener('click', () => duoModal.classList.remove('open'));
  document.getElementById('btnApplyDuotone')?.addEventListener('click', () => {
    const sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') { duoModal.classList.remove('open'); return; }
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const sRgb = hexToRgb(document.getElementById('duoShadowColor').value);
    const hRgb = hexToRgb(document.getElementById('duoHighColor').value);
    const amt = Number(document.getElementById('duoIntensityRange').value) / 100;
    const ow = Math.min(1000, img.naturalWidth || img.width), oh = Math.min(1000, img.naturalHeight || img.height);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
    const idata = c.getImageData(0, 0, ow, oh), d = idata.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const nr = sRgb.r + (hRgb.r - sRgb.r) * lum;
      const ng = sRgb.g + (hRgb.g - sRgb.g) * lum;
      const nb = sRgb.b + (hRgb.b - sRgb.b) * lum;
      d[i] = Math.round(d[i] * (1 - amt) + nr * amt);
      d[i + 1] = Math.round(d[i + 1] * (1 - amt) + ng * amt);
      d[i + 2] = Math.round(d[i + 2] * (1 - amt) + nb * amt);
    }
    c.putImageData(idata, 0, 0);
    const outUrl = off.toDataURL('image/png');
    if (!sel.origAssetId) sel.origAssetId = sel.assetId;
    sel.assetId = registerImageAsset(outUrl);
    duoModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق Duotone بنجاح!' : 'Duotone applied!'); });
  });

  /* ============================================================================
     3. FREE TRANSFORM & PERSPECTIVE STUDIO
  ============================================================================ */
  const trModal = document.getElementById('transformModal');
  function openTransformStudio() {
    const sel = getSelectedLayer();
    if (!sel) { showToast(state.lang === 'ar' ? 'اختر عنصراً أولاً للتعديل' : 'Select a layer first'); return; }
    document.getElementById('trRotRange').value = Math.round(sel.rotation || 0);
    document.getElementById('trRotLbl').textContent = Math.round(sel.rotation || 0) + '°';
    document.getElementById('trSkewXRange').value = Math.round(sel.skewX || 0);
    document.getElementById('trSkewXLbl').textContent = Math.round(sel.skewX || 0) + '°';
    document.getElementById('trSkewYRange').value = Math.round(sel.skewY || 0);
    document.getElementById('trSkewYLbl').textContent = Math.round(sel.skewY || 0) + '°';
    const op = Math.round((sel.opacity ?? 1) * 100);
    document.getElementById('trOpRange').value = op;
    document.getElementById('trOpLbl').textContent = op + '%';
    trModal.classList.add('open');
  }
  ['trRotRange', 'trSkewXRange', 'trSkewYRange', 'trOpRange'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      const sel = getSelectedLayer(); if (!sel) return;
      sel.rotation = Number(document.getElementById('trRotRange').value);
      sel.skewX = Number(document.getElementById('trSkewXRange').value);
      sel.skewY = Number(document.getElementById('trSkewYRange').value);
      sel.opacity = Number(document.getElementById('trOpRange').value) / 100;
      document.getElementById('trRotLbl').textContent = sel.rotation + '°';
      document.getElementById('trSkewXLbl').textContent = sel.skewX + '°';
      document.getElementById('trSkewYLbl').textContent = sel.skewY + '°';
      document.getElementById('trOpLbl').textContent = Math.round(sel.opacity * 100) + '%';
      renderCanvas();
    });
  });
  document.getElementById('btnTrFlipH')?.addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.flipH = !s.flipH; renderCanvas(); } });
  document.getElementById('btnTrFlipV')?.addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.flipV = !s.flipV; renderCanvas(); } });
  document.getElementById('btnTrCenter')?.addEventListener('click', () => { const s = getSelectedLayer(); if (s) { s.x = state.canvas.width / 2; s.y = state.canvas.height / 2; renderCanvas(); } });
  document.getElementById('btnTrReset')?.addEventListener('click', () => {
    const s = getSelectedLayer(); if (!s) return;
    s.rotation = 0; s.skewX = 0; s.skewY = 0; s.opacity = 1; s.flipH = false; s.flipV = false;
    openTransformStudio(); renderCanvas();
  });
  document.getElementById('btnCloseTransform')?.addEventListener('click', () => { pushHistory(); trModal.classList.remove('open'); });
  document.getElementById('btnTrDone')?.addEventListener('click', () => { pushHistory(); trModal.classList.remove('open'); renderAll(); });

  /* ============================================================================
     4. SEAMLESS PATTERN & TEXTURE GENERATOR
  ============================================================================ */
  const patModal = document.getElementById('patternModal');
  let activePatType = 'grid';
  document.querySelectorAll('#patternTypeGrid [data-pat]').forEach(btn => {
    btn.addEventListener('click', () => {
      activePatType = btn.dataset.pat;
      document.querySelectorAll('#patternTypeGrid [data-pat]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
  document.getElementById('patScaleRange')?.addEventListener('input', (e) => {
    document.getElementById('patScaleLbl').textContent = e.target.value + 'px';
  });
  function renderPatternDataUrl() {
    const w = state.canvas.width, h = state.canvas.height;
    const fg = document.getElementById('patFgColor').value;
    const bg = document.getElementById('patBgColor').value;
    const step = Number(document.getElementById('patScaleRange').value) || 48;
    const off = document.createElement('canvas'); off.width = w; off.height = h;
    const c = off.getContext('2d');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.strokeStyle = fg; c.fillStyle = fg; c.lineWidth = Math.max(1.5, step * 0.04);
    if (activePatType === 'grid' || activePatType === 'blueprint') {
      c.globalAlpha = activePatType === 'blueprint' ? 0.35 : 0.25;
      for (let x = 0; x <= w; x += step) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y <= h; y += step) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      if (activePatType === 'blueprint') {
        c.globalAlpha = 0.6; c.lineWidth = Math.max(2, step * 0.06);
        for (let x = 0; x <= w; x += step * 4) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
        for (let y = 0; y <= h; y += step * 4) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      }
    } else if (activePatType === 'dots' || activePatType === 'halftone') {
      c.globalAlpha = 0.45;
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const r = activePatType === 'halftone' ? (step * 0.34) * (0.3 + 0.7 * (y / h)) : step * 0.16;
          c.beginPath(); c.arc(x, y, Math.max(1.5, r), 0, Math.PI * 2); c.fill();
        }
      }
    } else if (activePatType === 'stripes') {
      c.globalAlpha = 0.3; c.lineWidth = Math.max(3, step * 0.18);
      for (let i = -h; i < w + h; i += step) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); }
    } else if (activePatType === 'hex' || activePatType === 'iso') {
      c.globalAlpha = 0.35;
      const r = step * 0.6, dx = r * 1.5, dy = r * Math.sqrt(3);
      for (let y = -dy; y < h + dy; y += dy) {
        for (let x = -dx, col = 0; x < w + dx; x += dx, col++) {
          const cy = y + (col % 2 ? dy / 2 : 0);
          c.beginPath();
          for (let a = 0; a < 6; a++) {
            const ang = (Math.PI / 3) * a;
            const px = x + r * Math.cos(ang), py = cy + r * Math.sin(ang);
            if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
          }
          c.closePath(); c.stroke();
          if (activePatType === 'iso') {
            c.beginPath(); c.moveTo(x, cy); c.lineTo(x + r, cy);
            c.moveTo(x, cy); c.lineTo(x - r * 0.5, cy - dy / 2);
            c.moveTo(x, cy); c.lineTo(x - r * 0.5, cy + dy / 2); c.stroke();
          }
        }
      }
    } else if (activePatType === 'grain') {
      const id = c.getImageData(0, 0, w, h), d = id.data;
      const strength = Math.max(12, Math.min(70, Math.round(step * 0.6)));
      for (let i = 0; i < d.length; i += 4) {
        const n = (Math.random() - 0.5) * strength;
        d[i] = Math.max(0, Math.min(255, d[i] + n));
        d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
        d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
      }
      c.putImageData(id, 0, 0);
    }
    return off.toDataURL('image/png');
  }
  function addPatternToCanvas(asBg) {
    const url = renderPatternDataUrl();
    const aid = registerImageAsset(url);
    const layer = {
      id: uid('img'), type: 'image', name: 'Pattern · ' + activePatType,
      assetId: aid, x: state.canvas.width / 2, y: state.canvas.height / 2,
      w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: asBg ? 1 : 0.75,
      visible: true, locked: false, blendMode: asBg ? 'source-over' : 'overlay',
      adj: { exposure: 0, contrast: 0, saturation: 0, warmth: 0, highlights: 0, shadows: 0, sharpness: 0, vignette: 0, blur: 0, grain: 0 }
    };
    if (asBg) state.layers.unshift(layer); else state.layers.push(layer);
    state.selectedId = layer.id;
    patModal.classList.remove('open');
    preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة النمط بنجاح!' : 'Pattern applied!'); });
  }
  document.getElementById('btnClosePattern')?.addEventListener('click', () => patModal.classList.remove('open'));
  document.getElementById('btnPatAsLayer')?.addEventListener('click', () => addPatternToCanvas(false));
  document.getElementById('btnPatAsBg')?.addEventListener('click', () => addPatternToCanvas(true));

  /* ============================================================================
     5. SMART PALETTE EXTRACTOR FROM PHOTO -> BRAND KIT
  ============================================================================ */
  function extractPaletteToBrandKit() {
    let sel = getSelectedLayer();
    if (!sel || sel.type !== 'image') sel = [...state.layers].reverse().find(l => l.visible && l.type === 'image');
    if (!sel) { showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لاستخراج الألوان' : 'Upload a photo first to extract palette'); return; }
    const src = resolveLayerSrc(sel), img = imageCache.get(src);
    if (!img) return;
    const off = document.createElement('canvas'); off.width = 64; off.height = 64;
    const c = off.getContext('2d'); c.drawImage(img, 0, 0, 64, 64);
    const d = c.getImageData(0, 0, 64, 64).data;
    const buckets = new Map();
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) continue;
      const r = Math.round(d[i] / 32) * 32, g = Math.round(d[i + 1] / 32) * 32, b = Math.round(d[i + 2] / 32) * 32;
      const key = `${Math.min(255,r)},${Math.min(255,g)},${Math.min(255,b)}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
    const top = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k]) => {
      const [r, g, b] = k.split(',').map(Number);
      return rgbToHex(r, g, b);
    });
    if (!state.brand.colors) state.brand.colors = [];
    top.forEach(hex => { if (!state.brand.colors.includes(hex)) state.brand.colors.push(hex); });
    setActiveTab('brand', true);
    pushHistory();
    showToast(state.lang === 'ar' ? `تم استخراج ${top.length} ألوان وإضافتها لهويتك!` : `Extracted ${top.length} colors to Brand Kit!`);
  }

  /* ============================================================================
     6. BATCH MULTI-SIZE SOCIAL EXPORT
  ============================================================================ */
  function runBatchSocialExport() {
    const sizes = [
      { label: 'square-1080x1080', w: 1080, h: 1080 },
      { label: 'story-1080x1920', w: 1080, h: 1920 },
      { label: 'landscape-1920x1080', w: 1920, h: 1080 },
      { label: 'banner-1200x628', w: 1200, h: 628 }
    ];
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = state.canvas.width; srcCanvas.height = state.canvas.height;
    drawSceneToContext(srcCanvas.getContext('2d'), state.canvas.width, state.canvas.height, false);
    sizes.forEach((sz, idx) => {
      setTimeout(() => {
        const out = document.createElement('canvas'); out.width = sz.w; out.height = sz.h;
        const oc = out.getContext('2d');
        oc.fillStyle = state.canvas.bgColor || '#0A0A0C'; oc.fillRect(0, 0, sz.w, sz.h);
        const scale = Math.min(sz.w / srcCanvas.width, sz.h / srcCanvas.height);
        const dw = srcCanvas.width * scale, dh = srcCanvas.height * scale;
        oc.drawImage(srcCanvas, (sz.w - dw) / 2, (sz.h - dh) / 2, dw, dh);
        const a = document.createElement('a');
        a.download = `numotix-${sz.label}.png`;
        a.href = out.toDataURL('image/png');
        a.click();
      }, idx * 240);
    });
    showToast(state.lang === 'ar' ? 'جاري تصدير 4 مقاسات سوشيال ميديا!' : 'Exporting 4 social media sizes!');
  }

  /* ============================================================================
     7. COMMAND PALETTE (Ctrl+K)
  ============================================================================ */
  const cmdModal = document.getElementById('cmdPaletteModal');
  const cmdInput = document.getElementById('cmdSearchInput');
  const cmdList = document.getElementById('cmdList');
  const COMMANDS = [
    { name: 'Pro Studios Hub / مركز الاستوديوهات الاحترافية', cat: 'V4.0', run: () => document.getElementById('v40BtnHub')?.click() },
    { name: 'Undo Previous Step / التراجع (السابق)', cat: 'Edit', run: () => document.getElementById('v45BtnUndo')?.click() },
    { name: 'Redo Next Step / الإعادة (التالي)', cat: 'Edit', run: () => document.getElementById('v45BtnRedo')?.click() },
    { name: 'Smart Device & Print Mockups / الموك اب الذكي', cat: 'V4.5', run: () => document.getElementById('v45LaunchMockup')?.click() },
    { name: 'Promo & Brand Badge Studio / استوديو الشارات والعروض', cat: 'V4.5', run: () => document.getElementById('v45LaunchBadge')?.click() },
    { name: 'Color Palette & Harmonies / استوديو تناسق الألوان', cat: 'V4.5', run: () => document.getElementById('v45LaunchPalette')?.click() },
    { name: 'Stamp Transparent NUMOTIX Logo / إضافة شعار NUMOTIX الشفاف', cat: 'Brand', run: () => document.getElementById('v45LaunchLogoStamp')?.click() },
    { name: '3D & Neon Typography Studio / استوديو الخطوط 3D والنيون', cat: 'V5.0', run: () => document.getElementById('v50LaunchTextFx')?.click() },
    { name: 'Bokeh & Light Leaks / إضاءات البوكيه والعدسة', cat: 'V5.0', run: () => document.getElementById('v50LaunchLight')?.click() },
    { name: 'Smart Canvas Resizer (12 Presets) / تغيير مقاسات التصميم', cat: 'V5.0', run: () => document.getElementById('v50LaunchResize')?.click() },
    { name: 'HD Retina Export & Copy / تصدير عالي الدقة ونسخ', cat: 'V5.0', run: () => document.getElementById('v50LaunchExport')?.click() },
    { name: 'Pro Styled QR Code Designer / مولّد QR الاحترافي', cat: 'V5.5', run: () => document.getElementById('v55LaunchQr')?.click() },
    { name: 'Instant Ad & Social Templates / قوالب إعلانات جاهزة', cat: 'V5.5', run: () => document.getElementById('v55LaunchQuote')?.click() },
    { name: 'Polaroid & 35mm Film Frames / إطارات بولارويد وفيلم', cat: 'V5.5', run: () => document.getElementById('v55LaunchFrame')?.click() },
    { name: 'Smart Auto-Enhance Photo / تحسين تلقائي ذكي للصورة', cat: 'V5.5', run: () => document.getElementById('v55LaunchAutoEnh')?.click() },
    { name: 'Mesh & Aurora Background / خلفيات Mesh المضيئة', cat: 'V4.0', run: () => document.getElementById('v40LaunchMesh')?.click() },
    { name: 'FX Lab: Glitch, RGB & Pixel Art / مختبر التأثيرات', cat: 'V4.0', run: () => document.getElementById('v40LaunchFx')?.click() },
    { name: 'Smart Charts & Infographics / مولّد الرسوم البيانية', cat: 'V4.0', run: () => document.getElementById('v40LaunchChart')?.click() },
    { name: 'Code-128 Barcode Studio / مولّد الباركود الاحترافي', cat: 'V4.0', run: () => document.getElementById('v40LaunchBarcode')?.click() },
    { name: 'Align, Distribute & Safe Zones / المحاذاة ومنطقة الأمان', cat: 'V4.0', run: () => document.getElementById('v40LaunchAlign')?.click() },
    { name: 'Toggle Tools Strip / إظهار أو إخفاء الأدوات', cat: 'View', run: () => btnTools?.click() },
    { name: 'Toggle Inspector Panel / إظهار أو إخفاء اللوحة', cat: 'View', run: () => btnPanel?.click() },
    { name: 'Toggle Artboards & AI Bar / شريط الذكاء واللوحات', cat: 'View', run: () => btnBottom?.click() },
    { name: 'Fullscreen Canvas / وضع ملء الشاشة (F)', cat: 'View', run: toggleRealFullscreen },
    { name: 'Upload Photo / رفع صورة', cat: 'Photo', run: () => document.getElementById('photoUploadInput')?.click() },
    { name: 'Smart Remove Background / إزالة الخلفية بالذكاء', cat: 'Photo', run: () => typeof openRemoveBgStudio === 'function' && openRemoveBgStudio() },
    { name: 'Auto Tone & Contrast / تحسين تلقائي للصورة', cat: 'Photo', run: runAutoEnhancePhoto },
    { name: 'Duotone & Gradient Map / تلوين مزدوج Duotone', cat: 'Photo', run: openDuotoneStudio },
    { name: 'Levels & RGB Histogram / مستويات الإضاءة (Ctrl+L)', cat: 'Color', run: () => typeof openLevelsModal === 'function' && openLevelsModal() },
    { name: 'Color Balance / توازن الألوان (Ctrl+B)', cat: 'Color', run: () => typeof openColorBalanceModal === 'function' && openColorBalanceModal() },
    { name: 'Free Transform & Perspective / التحويل والمنظور', cat: 'Layer', run: openTransformStudio },
    { name: 'Seamless Pattern Generator / مولد الأنماط والخامات', cat: 'Design', run: () => patModal.classList.add('open') },
    { name: 'Extract Brand Palette from Photo / استخراج ألوان الصورة', cat: 'Brand', run: extractPaletteToBrandKit },
    { name: 'Stamp NUMOTIX Logo / إضافة شعار NUMOTIX', cat: 'Brand', run: () => typeof stampNumotixLogoLayer === 'function' && stampNumotixLogoLayer() },
    { name: 'Eraser Tool / أداة الممحاة (E)', cat: 'Tools', run: () => setToolMode('eraser') },
    { name: 'Brush Tool / أداة الفرشاة (B)', cat: 'Tools', run: () => setToolMode('brush') },
    { name: 'Eyedropper Tool / قطارة الألوان (I)', cat: 'Tools', run: () => setToolMode('eyedropper') },
    { name: 'Crop Canvas / قص الكانفاس (C)', cat: 'Tools', run: () => setToolMode('crop') },
    { name: 'Add Text Layer / إضافة نص (T)', cat: 'Text', run: () => addTextLayer() },
    { name: 'QR Code Generator / مولد كود QR', cat: 'Design', run: () => document.getElementById('qtQrCode')?.click() },
    { name: '3D Device Mockup / موكاب ثلاثي الأبعاد', cat: 'Design', run: () => document.getElementById('qtMockup3d')?.click() },
    { name: 'Floor Reflection FX / انعكاس أرضي', cat: 'FX', run: () => typeof createFloorReflection === 'function' && createFloorReflection() },
    { name: 'Copy CSS Specs / نسخ كود CSS', cat: 'Dev', run: () => typeof copySelectedCssSpecs === 'function' && copySelectedCssSpecs() },
    { name: 'Flatten All Layers / دمج كل الطبقات', cat: 'Layer', run: () => typeof flattenAllLayers === 'function' && flattenAllLayers() },
    { name: 'Batch Export 4 Social Sizes / تصدير 4 مقاسات دفعة واحدة', cat: 'Export', run: runBatchSocialExport },
    { name: 'Export Image / تصدير التصميم', cat: 'Export', run: () => document.getElementById('btnExportOpen')?.click() },
    { name: 'New Document / مشروع جديد (Ctrl+N)', cat: 'File', run: () => document.getElementById('btnNewDocOpen')?.click() },
    { name: 'Upload Custom Font (.ttf/.otf/.woff2) / رفع خط من جهازك', cat: 'Text', run: () => document.getElementById('fontUploadInput')?.click() },
    { name: 'Brand 360° Color Wheel & Contrast / دائرة ألوان الهوية والتباين', cat: 'Brand', run: () => setActiveTab('brand', true) },
    { name: 'Toggle Navigator Minimap / خريطة التنقل المصغرة', cat: 'View', run: () => document.getElementById('v25BtnMap')?.click() },
    { name: 'Apply Style: Cyber Neon Glow / تأثير نيون سايبربانك', cat: 'FX', run: () => { const s = getSelectedLayer(); if (s) { s.fx = { ...(s.fx||{}), glowSize: 28, glowColor: '#00D4FF' }; pushHistory(); renderAll(); showToast('Cyber Neon applied!'); } } },
    { name: 'Apply Style: Gold Foil / تأثير ذهبي فاخر', cat: 'FX', run: () => { const s = getSelectedLayer(); if (s) { if (s.type==='text') { s.gradText=true; s.color='#FFF2B2'; s.color2='#B8860B'; s.shadow=true; } else { s.fill='#D4AF37'; } pushHistory(); renderAll(); showToast('Gold Foil applied!'); } } },
    { name: 'Apply Style: Sticker White Outline / إطار ستيكر أبيض', cat: 'FX', run: () => { const s = getSelectedLayer(); if (s) { s.fx = { ...(s.fx||{}), strokeW: 8, strokeColor: '#FFFFFF', shadowBlur: 18, shadowColor: 'rgba(0,0,0,0.6)' }; pushHistory(); renderAll(); showToast('Sticker Outline applied!'); } } },
    { name: 'Cutout, 4-Edge Crop & Compositing Studio / استوديو القص والتركيب', cat: 'Photo', run: () => window._openCompositeStudio?.() },
    { name: 'Cinematic Color Grading LUTs / فلاتر ألوان سينمائية', cat: 'Color', run: () => window._openLutStudio?.() },
    { name: 'Smart Photo Collage & Grid Builder / صانع الكولاج والشبكات', cat: 'Design', run: () => window._openCollageStudio?.() },
    { name: 'Custom Watermark Studio / علامة مائية مخصصة لحماية التصميم', cat: 'Brand', run: () => window._openWatermarkStudio?.() },
    { name: 'History Panel / سجل الخطوات', cat: 'Edit', run: () => typeof openHistoryModal === 'function' && openHistoryModal() }
  ];
  function renderCmdList(q = '') {
    const query = q.trim().toLowerCase();
    const filtered = COMMANDS.filter(c => !query || c.name.toLowerCase().includes(query) || c.cat.toLowerCase().includes(query));
    cmdList.innerHTML = filtered.map((c, idx) =>
      `<button class="cmd-item" data-cmd-idx="${COMMANDS.indexOf(c)}"><span>${c.name}</span><span class="cmd-cat">${c.cat}</span></button>`
    ).join('');
    cmdList.querySelectorAll('[data-cmd-idx]').forEach(b => b.addEventListener('click', () => {
      cmdModal.classList.remove('open');
      COMMANDS[Number(b.dataset.cmdIdx)].run();
    }));
  }
  function openCommandPalette() {
    cmdInput.value = ''; renderCmdList('');
    cmdModal.classList.add('open');
    setTimeout(() => cmdInput.focus(), 40);
  }
  document.getElementById('btnCmdPaletteOpen')?.addEventListener('click', openCommandPalette);
  document.getElementById('btnCloseCmdPalette')?.addEventListener('click', () => cmdModal.classList.remove('open'));
  cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) cmdModal.classList.remove('open'); });
  cmdInput?.addEventListener('input', () => renderCmdList(cmdInput.value));

  // Wire new top menu items
  document.querySelectorAll('.am-item').forEach(btn => {
    const cmd = btn.dataset.cmd;
    if (cmd === 'cmd-palette') btn.addEventListener('click', () => { closeNUMOTIXMenus(); openCommandPalette(); });
    else if (cmd === 'fullscreen') btn.addEventListener('click', () => { closeNUMOTIXMenus(); toggleRealFullscreen(); });
    else if (cmd === 'auto-enhance') btn.addEventListener('click', () => { closeNUMOTIXMenus(); runAutoEnhancePhoto(); });
    else if (cmd === 'duotone') btn.addEventListener('click', () => { closeNUMOTIXMenus(); openDuotoneStudio(); });
    else if (cmd === 'transform') btn.addEventListener('click', () => { closeNUMOTIXMenus(); openTransformStudio(); });
    else if (cmd === 'pattern') btn.addEventListener('click', () => { closeNUMOTIXMenus(); patModal.classList.add('open'); });
    else if (cmd === 'extract-palette') btn.addEventListener('click', () => { closeNUMOTIXMenus(); extractPaletteToBrandKit(); });
    else if (cmd === 'batch-export') btn.addEventListener('click', () => { closeNUMOTIXMenus(); runBatchSocialExport(); });
  });

  // Keyboard shortcuts: Ctrl+K (Command Palette), Tab (Toggle Tools), F (Fullscreen)
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); openCommandPalette(); return;
    }
    if (typing) return;
    if (e.key === 'Tab') {
      e.preventDefault(); btnTools?.click();
    } else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); toggleRealFullscreen();
    } else if (e.key === 'Escape') {
      cmdModal?.classList.remove('open');
      duoModal?.classList.remove('open');
      trModal?.classList.remove('open');
      patModal?.classList.remove('open');
    }
  });

  syncV20Buttons();
  refitStage();
})();

(function initNumotixV25Nav() {
  const vp = document.getElementById('canvasViewport');
  const mapPop = document.getElementById('v25MinimapPop');
  const mapCanvas = document.getElementById('v25MinimapCanvas');
  const btnHand = document.getElementById('v25BtnHand');
  const btnPct = document.getElementById('v25BtnZoomPct');
  const btnMap = document.getElementById('v25BtnMap');

  function syncNavHud() {
    if (btnPct) btnPct.textContent = Math.round((state.zoom || 1) * 100) + '%';
    if (btnHand) btnHand.classList.toggle('active', state.toolMode === 'hand');
    if (mapPop && mapPop.classList.contains('open')) drawMinimap();
  }

  function drawMinimap() {
    if (!mapCanvas || !vp) return;
    const mc = mapCanvas.getContext('2d');
    const mw = mapCanvas.width, mh = mapCanvas.height;
    mc.clearRect(0, 0, mw, mh);
    mc.fillStyle = '#0B0C10'; mc.fillRect(0, 0, mw, mh);
    const sc = Math.min((mw - 8) / Math.max(1, state.canvas.width), (mh - 8) / Math.max(1, state.canvas.height));
    const dw = state.canvas.width * sc, dh = state.canvas.height * sc;
    const ox = (mw - dw) / 2, oy = (mh - dh) / 2;
    const srcC = document.getElementById('studioCanvas');
    if (srcC) mc.drawImage(srcC, ox, oy, dw, dh);
    // Draw viewport rectangle if zoomed
    const vr = vp.getBoundingClientRect(), cr = srcC ? srcC.getBoundingClientRect() : vr;
    if (cr.width > 0 && cr.height > 0) {
      const vx = Math.max(0, (vr.left - cr.left) / cr.width);
      const vy = Math.max(0, (vr.top - cr.top) / cr.height);
      const vw = Math.min(1, vr.width / cr.width);
      const vh = Math.min(1, vr.height / cr.height);
      mc.strokeStyle = '#00D4FF'; mc.lineWidth = 1.8;
      mc.strokeRect(ox + vx * dw, oy + vy * dh, vw * dw, vh * dh);
    }
    const dimEl = document.getElementById('v25MapDim');
    if (dimEl) dimEl.textContent = `${state.canvas.width}×${state.canvas.height}`;
  }

  document.getElementById('v25BtnZoomIn')?.addEventListener('click', () => {
    state.zoom = Math.min(4, +(state.zoom + 0.2).toFixed(2));
    applyCanvasDisplaySize(); renderCanvas(); syncNavHud();
  });
  document.getElementById('v25BtnZoomOut')?.addEventListener('click', () => {
    state.zoom = Math.max(0.2, +(state.zoom - 0.2).toFixed(2));
    applyCanvasDisplaySize(); renderCanvas(); syncNavHud();
  });
  document.getElementById('v25BtnZoomPct')?.addEventListener('click', () => {
    state.zoom = 1; applyCanvasDisplaySize(); renderCanvas(); syncNavHud();
  });
  document.getElementById('v25BtnFit')?.addEventListener('click', () => {
    fitCanvasToViewport(); renderCanvas(); syncNavHud();
  });
  btnHand?.addEventListener('click', () => {
    setToolMode(state.toolMode === 'hand' ? 'select' : 'hand');
    syncNavHud();
  });
  btnMap?.addEventListener('click', () => {
    mapPop.classList.toggle('open');
    btnMap.classList.toggle('active', mapPop.classList.contains('open'));
    if (mapPop.classList.contains('open')) drawMinimap();
  });

  // Click/drag on minimap to pan viewport
  if (mapCanvas && vp) {
    let mapDrag = false;
    const jumpTo = (e) => {
      const rect = mapCanvas.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      vp.scrollLeft = nx * Math.max(0, vp.scrollWidth - vp.clientWidth);
      vp.scrollTop = ny * Math.max(0, vp.scrollHeight - vp.clientHeight);
      drawMinimap();
    };
    mapCanvas.addEventListener('pointerdown', (e) => { mapDrag = true; jumpTo(e); });
    window.addEventListener('pointermove', (e) => { if (mapDrag) jumpTo(e); });
    window.addEventListener('pointerup', () => { mapDrag = false; });
  }

  // Spacebar Temporary Hand-Pan & Middle-Mouse Pan
  let spacePanning = false, prevToolBeforeSpace = 'select', midPan = null;
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;
    if (typing) return;
    if (e.code === 'Space' && !spacePanning) {
      e.preventDefault();
      spacePanning = true;
      prevToolBeforeSpace = state.toolMode;
      setToolMode('hand');
      if (vp) vp.style.cursor = 'grab';
      syncNavHud();
    } else if (e.key === '0' && !e.ctrlKey && !e.metaKey) {
      fitCanvasToViewport(); renderCanvas(); syncNavHud();
    } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      const sel = getSelectedLayer();
      if (sel && !sel.locked) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        if (e.key === 'ArrowUp') sel.y -= step;
        if (e.key === 'ArrowDown') sel.y += step;
        if (e.key === 'ArrowLeft') sel.x -= step;
        if (e.key === 'ArrowRight') sel.x += step;
        renderCanvas();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && spacePanning) {
      spacePanning = false;
      setToolMode(prevToolBeforeSpace || 'select');
      if (vp) vp.style.cursor = '';
      syncNavHud();
    }
  });
  if (vp) {
    vp.addEventListener('pointerdown', (e) => {
      if (e.button === 1) {
        e.preventDefault();
        midPan = { x: e.clientX, y: e.clientY, sl: vp.scrollLeft, st: vp.scrollTop };
        vp.style.cursor = 'grabbing';
      }
    });
    window.addEventListener('pointermove', (e) => {
      if (midPan) {
        vp.scrollLeft = midPan.sl - (e.clientX - midPan.x);
        vp.scrollTop = midPan.st - (e.clientY - midPan.y);
        if (mapPop?.classList.contains('open')) drawMinimap();
      }
    });
    window.addEventListener('pointerup', () => {
      if (midPan) { midPan = null; vp.style.cursor = ''; }
    });
    vp.addEventListener('wheel', () => setTimeout(syncNavHud, 20), { passive: true });
    vp.addEventListener('scroll', () => { if (mapPop?.classList.contains('open')) drawMinimap(); }, { passive: true });
  }

  // Keep HUD synced periodically after renders
  setInterval(syncNavHud, 600);
  syncNavHud();
})();


  /* ============================================================================
     V3.0 INDEPENDENT 4-EDGE CROP + CUTOUT & COMPOSITING STUDIO
  ============================================================================ */
  (function initNumotixV30Composite() {
    const compModal = document.getElementById('compositeModal');
    const bgInput = document.getElementById('compositeBgInput');

    function getTargetPhoto() {
      let s = getSelectedLayer();
      if (!s || s.type !== 'image') s = [...state.layers].reverse().find(l => l.visible && l.type === 'image');
      if (s) state.selectedId = s.id;
      return s;
    }

    function syncCropSliders() {
      const s = getTargetPhoto();
      const c = (s && s.crop) ? s.crop : { t: 0, b: 0, l: 0, r: 0 };
      const map = [['compCropT', 'compCropTLbl', c.t], ['compCropB', 'compCropBLbl', c.b], ['compCropL', 'compCropLLbl', c.l], ['compCropR', 'compCropRLbl', c.r]];
      map.forEach(([id, lid, val]) => {
        const pct = Math.round((val || 0) * 100);
        const el = document.getElementById(id), lbl = document.getElementById(lid);
        if (el) el.value = pct;
        if (lbl) lbl.textContent = pct + '%';
      });
    }

    function openCompositeStudio() {
      const s = getTargetPhoto();
      if (!s) {
        showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لاستخدام القص والتركيب' : 'Upload a photo first for Cutout & Composite');
        return;
      }
      syncCropSliders();
      compModal.classList.add('open');
    }

    // Bind Independent 4-Edge Crop Sliders (trims ONLY that side without moving opposite edge!)
    [['compCropT', 't'], ['compCropB', 'b'], ['compCropL', 'l'], ['compCropR', 'r']].forEach(([id, edge]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        const s = getTargetPhoto(); if (!s) return;
        const oc = s.crop ? { ...s.crop } : { t: 0, b: 0, l: 0, r: 0 };
        const visW = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
        const visH = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
        const fullW = s.w / visW, fullH = s.h / visH;
        const val = Number(el.value) / 100;
        const rad = ((s.rotation || 0) * Math.PI) / 180;
        const cosR = Math.cos(rad), sinR = Math.sin(rad);
        let shiftX = 0, shiftY = 0;

        if (edge === 't') {
          const nt = Math.min(0.85 - (oc.b || 0), val);
          const diff = (nt - (oc.t || 0)) * fullH;
          oc.t = nt; s.h = Math.max(24, Math.round(s.h - diff)); shiftY = diff / 2;
        } else if (edge === 'b') {
          const nb = Math.min(0.85 - (oc.t || 0), val);
          const diff = (nb - (oc.b || 0)) * fullH;
          oc.b = nb; s.h = Math.max(24, Math.round(s.h - diff)); shiftY = -diff / 2;
        } else if (edge === 'l') {
          const nl = Math.min(0.85 - (oc.r || 0), val);
          const diff = (nl - (oc.l || 0)) * fullW;
          oc.l = nl; s.w = Math.max(30, Math.round(s.w - diff)); shiftX = diff / 2;
        } else if (edge === 'r') {
          const nr = Math.min(0.85 - (oc.l || 0), val);
          const diff = (nr - (oc.r || 0)) * fullW;
          oc.r = nr; s.w = Math.max(30, Math.round(s.w - diff)); shiftX = -diff / 2;
        }
        s.crop = oc;
        s.x = Math.round(s.x + shiftX * cosR - shiftY * sinR);
        s.y = Math.round(s.y + shiftX * sinR + shiftY * cosR);
        syncCropSliders(); renderCanvas();
      });
      el.addEventListener('change', () => pushHistory());
    });

    document.getElementById('btnCompResetCrop')?.addEventListener('click', () => {
      const s = getTargetPhoto(); if (!s) return;
      const oc = s.crop || { t: 0, b: 0, l: 0, r: 0 };
      const visW = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
      const visH = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
      s.w = Math.round(s.w / visW); s.h = Math.round(s.h / visH);
      s.crop = { t: 0, b: 0, l: 0, r: 0 };
      syncCropSliders(); pushHistory(); renderAll();
      showToast(state.lang === 'ar' ? 'تمت إعادة ضبط القص' : 'Crop reset');
    });

    // Extract active selection (Lasso / Marquee) to a BRAND-NEW independent layer!
    function extractSelectionToNewLayer() {
      const selL = getTargetPhoto();
      if (!selL || !state.psSelection) {
        showToast(state.lang === 'ar' ? 'ارسم تحديداً أولاً باللاسو (L) أو المربع (M) ثم اضغط استخراج' : 'Draw a Lasso (L) or Marquee (M) selection first');
        return;
      }
      const src = resolveLayerSrc(selL), img = imageCache.get(src);
      if (!img) return;
      const ow = Math.min(1000, img.naturalWidth || img.width), oh = Math.min(1000, img.naturalHeight || img.height);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
      const s = state.psSelection;
      const mapPt = (px, py) => {
        const loc = toLocalCoords({ x: px, y: py }, selL);
        return { x: ((loc.x + selL.w / 2) / selL.w) * ow, y: ((loc.y + selL.h / 2) / selL.h) * oh };
      };
      c.save();
      c.globalCompositeOperation = 'destination-in';
      c.beginPath();
      if (s.type === 'rect') {
        const p1 = mapPt(s.x, s.y), p2 = mapPt(s.x + s.w, s.y + s.h);
        c.rect(Math.min(p1.x, p2.x), Math.min(p1.y, p2.y), Math.abs(p2.x - p1.x), Math.abs(p2.y - p1.y));
      } else if (s.type === 'ellipse') {
        const p1 = mapPt(s.x, s.y), p2 = mapPt(s.x + s.w, s.y + s.h);
        c.ellipse((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, Math.abs(p2.x - p1.x) / 2, Math.abs(p2.y - p1.y) / 2, 0, 0, Math.PI * 2);
      } else if (s.type === 'lasso' && s.points?.length > 2) {
        s.points.forEach((p, idx) => { const mp = mapPt(p.x, p.y); if (idx === 0) c.moveTo(mp.x, mp.y); else c.lineTo(mp.x, mp.y); });
        c.closePath();
      }
      c.fillStyle = '#000'; c.fill();
      c.restore();
      const outUrl = off.toDataURL('image/png');
      const aid = registerImageAsset(outUrl);
      const clone = {
        ...selL, id: uid('img'), name: (selL.name || 'Cutout') + ' (Extracted)',
        assetId: aid, origAssetId: aid, x: selL.x + 24, y: selL.y + 24,
        crop: { t: 0, b: 0, l: 0, r: 0 }
      };
      state.layers.push(clone); state.selectedId = clone.id;
      state.psSelection = null; updatePsToolUi();
      compModal.classList.remove('open');
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم استخراج الجزء المحدد كطبقة مستقلة!' : 'Extracted selection to new layer!'); });
    }

    // Upload New Background behind selected subject
    document.getElementById('btnCompUploadBg')?.addEventListener('click', () => bgInput?.click());
    bgInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const fr = new FileReader();
      fr.onload = (ev) => {
        const dataUrl = ev.target.result;
        const aid = registerImageAsset(dataUrl);
        const bgLayer = {
          id: uid('img'), type: 'image', name: 'Composite BG',
          assetId: aid, origAssetId: aid,
          x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
          w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1,
          visible: true, locked: false, blendMode: 'source-over', crop: { t: 0, b: 0, l: 0, r: 0 }
        };
        state.layers.unshift(bgLayer);
        compModal.classList.remove('open');
        preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تركيب الخلفية الجديدة خلف العنصر!' : 'New background composited behind subject!'); });
      };
      fr.readAsDataURL(f);
      e.target.value = '';
    });

    // Reinhard-style Auto Color Match Subject to Background Lighting
    function autoColorMatchToBackground() {
      const fg = getTargetPhoto(); if (!fg) return;
      const bg = state.layers.find(l => l.id !== fg.id && l.visible && l.type === 'image');
      const fgImg = imageCache.get(resolveLayerSrc(fg));
      if (!fgImg) return;
      // Sample target ambient RGB from background image or canvas background color
      let tr = 128, tg = 128, tb = 128;
      if (bg && imageCache.get(resolveLayerSrc(bg))) {
        const bImg = imageCache.get(resolveLayerSrc(bg));
        const bc = document.createElement('canvas'); bc.width = 40; bc.height = 40;
        const bx = bc.getContext('2d'); bx.drawImage(bImg, 0, 0, 40, 40);
        const bd = bx.getImageData(0, 0, 40, 40).data;
        let sr = 0, sg = 0, sb = 0, cnt = 0;
        for (let i = 0; i < bd.length; i += 4) { sr += bd[i]; sg += bd[i + 1]; sb += bd[i + 2]; cnt++; }
        if (cnt) { tr = sr / cnt; tg = sg / cnt; tb = sb / cnt; }
      } else {
        const cRgb = hexToRgb(state.canvas.bgColor || '#18181B');
        tr = cRgb.r; tg = cRgb.g; tb = cRgb.b;
      }
      const ow = Math.min(900, fgImg.naturalWidth || fgImg.width), oh = Math.min(900, fgImg.naturalHeight || fgImg.height);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const c = off.getContext('2d'); c.drawImage(fgImg, 0, 0, ow, oh);
      const id = c.getImageData(0, 0, ow, oh), d = id.data;
      let fr = 0, fg2 = 0, fb = 0, fcnt = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 40) continue;
        fr += d[i]; fg2 += d[i + 1]; fb += d[i + 2]; fcnt++;
      }
      if (!fcnt) return;
      fr /= fcnt; fg2 /= fcnt; fb /= fcnt;
      const blend = 0.42;
      const dr = (tr - fr) * blend, dg = (tg - fg2) * blend, db = (tb - fb) * blend;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue;
        d[i] = Math.max(0, Math.min(255, Math.round(d[i] + dr)));
        d[i + 1] = Math.max(0, Math.min(255, Math.round(d[i + 1] + dg)));
        d[i + 2] = Math.max(0, Math.min(255, Math.round(d[i + 2] + db)));
      }
      c.putImageData(id, 0, 0);
      const outUrl = off.toDataURL('image/png');
      if (!fg.origAssetId) fg.origAssetId = fg.assetId;
      fg.assetId = registerImageAsset(outUrl);
      compModal.classList.remove('open');
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم توحيد إضاءة وألوان التركيب بنجاح!' : 'Subject colors harmonized to scene!'); });
    }

    // Defringe & Soften Cutout Edges (eliminates white/colored halos!)
    function defringeCutoutEdges() {
      const s = getTargetPhoto(); if (!s) return;
      const img = imageCache.get(resolveLayerSrc(s)); if (!img) return;
      const ow = Math.min(900, img.naturalWidth || img.width), oh = Math.min(900, img.naturalHeight || img.height);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
      const id = c.getImageData(0, 0, ow, oh), d = id.data;
      const alphaCopy = new Uint8ClampedArray(ow * oh);
      for (let i = 0; i < ow * oh; i++) alphaCopy[i] = d[i * 4 + 3];
      for (let y = 1; y < oh - 1; y++) {
        for (let x = 1; x < ow - 1; x++) {
          const idx = y * ow + x, a = alphaCopy[idx];
          if (a === 0) continue;
          const minN = Math.min(alphaCopy[idx - 1], alphaCopy[idx + 1], alphaCopy[idx - ow], alphaCopy[idx + ow]);
          if (minN < 220) {
            const avgA = (alphaCopy[idx - 1] + alphaCopy[idx + 1] + alphaCopy[idx - ow] + alphaCopy[idx + ow] + a) / 5;
            d[idx * 4 + 3] = Math.round(Math.min(a, avgA * 0.85));
          }
        }
      }
      c.putImageData(id, 0, 0);
      const outUrl = off.toDataURL('image/png');
      if (!s.origAssetId) s.origAssetId = s.assetId;
      s.assetId = registerImageAsset(outUrl);
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تنعيم حواف القص وإزالة الهالة!' : 'Edges defringed & softened!'); });
    }

    // Realistic Ground Contact Shadow under Cutout
    function addGroundContactShadow() {
      const s = getTargetPhoto(); if (!s) return;
      const shW = Math.round(s.w * 0.72), shH = Math.max(24, Math.round(s.h * 0.14));
      const off = document.createElement('canvas'); off.width = 400; off.height = 120;
      const c = off.getContext('2d');
      const g = c.createRadialGradient(200, 60, 10, 200, 60, 190);
      g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.55, 'rgba(0,0,0,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(0, 0, 400, 120);
      const aid = registerImageAsset(off.toDataURL('image/png'));
      const shLayer = {
        id: uid('img'), type: 'image', name: 'Ground Shadow',
        assetId: aid, origAssetId: aid,
        x: s.x, y: Math.round(s.y + s.h / 2 - shH * 0.15),
        w: shW, h: shH, rotation: 0, opacity: 0.85,
        visible: true, locked: false, blendMode: 'multiply', crop: { t: 0, b: 0, l: 0, r: 0 }
      };
      const idx = state.layers.findIndex(l => l.id === s.id);
      state.layers.splice(Math.max(0, idx), 0, shLayer);
      compModal.classList.remove('open');
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة ظل أرضي واقعي أسفل العنصر!' : 'Realistic ground shadow added!'); });
    }

    // Seamless Edge Fade Mask (Top / Bottom / Left / Right)
    function applyEdgeFadeMask(dir) {
      const s = getTargetPhoto(); if (!s) return;
      const img = imageCache.get(resolveLayerSrc(s)); if (!img) return;
      const ow = Math.min(900, img.naturalWidth || img.width), oh = Math.min(900, img.naturalHeight || img.height);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
      c.save(); c.globalCompositeOperation = 'destination-in';
      let g;
      if (dir === 'top') { g = c.createLinearGradient(0, 0, 0, oh * 0.55); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(0, 0, ow, oh * 0.55); c.fillStyle = '#000'; c.fillRect(0, oh * 0.54, ow, oh); }
      else if (dir === 'bottom') { g = c.createLinearGradient(0, oh * 0.45, 0, oh); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = '#000'; c.fillRect(0, 0, ow, oh * 0.46); c.fillStyle = g; c.fillRect(0, oh * 0.45, ow, oh * 0.55); }
      else if (dir === 'left') { g = c.createLinearGradient(0, 0, ow * 0.55, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(0, 0, ow * 0.55, oh); c.fillStyle = '#000'; c.fillRect(ow * 0.54, 0, ow, oh); }
      else { g = c.createLinearGradient(ow * 0.45, 0, ow, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = '#000'; c.fillRect(0, 0, ow * 0.46, oh); c.fillStyle = g; c.fillRect(ow * 0.45, 0, ow * 0.55, oh); }
      c.restore();
      const outUrl = off.toDataURL('image/png');
      if (!s.origAssetId) s.origAssetId = s.assetId;
      s.assetId = registerImageAsset(outUrl);
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تم تطبيق التلاشي التدريجي للدمج!' : 'Edge fade applied!'); });
    }

    document.getElementById('ctxComposite')?.addEventListener('click', openCompositeStudio);
    document.getElementById('btnCloseComposite')?.addEventListener('click', () => compModal.classList.remove('open'));
    compModal?.addEventListener('click', (e) => { if (e.target === compModal) compModal.classList.remove('open'); });
    document.getElementById('btnCompRemoveBg')?.addEventListener('click', () => { compModal.classList.remove('open'); if (typeof openRemoveBgStudio === 'function') openRemoveBgStudio(); });
    document.getElementById('btnCompExtractSel')?.addEventListener('click', extractSelectionToNewLayer);
    document.getElementById('btnCompColorMatch')?.addEventListener('click', autoColorMatchToBackground);
    document.getElementById('btnCompDefringe')?.addEventListener('click', defringeCutoutEdges);
    document.getElementById('btnCompGroundShadow')?.addEventListener('click', addGroundContactShadow);
    document.querySelectorAll('[data-fade-edge]').forEach(b => b.addEventListener('click', () => applyEdgeFadeMask(b.dataset.fadeEdge)));
    document.querySelectorAll('[data-blend-quick]').forEach(b => b.addEventListener('click', () => {
      const s = getTargetPhoto(); if (!s) return;
      s.blendMode = b.dataset.blendQuick; pushHistory(); renderAll();
      showToast('Blend: ' + s.blendMode);
    }));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') compModal?.classList.remove('open');
    });
    // Expose to global Command Palette inside IIFE
    window._openCompositeStudio = openCompositeStudio;
  })();


  /* ============================================================================
     V3.1 CINEMATIC LUTS + SMART COLLAGE BUILDER + CUSTOM WATERMARK ENGINE
  ============================================================================ */
  (function initNumotixV31Pro() {
    // 1. Cinematic LUTs Studio
    const LUTS = [
      { id: 'teal-orange', name: 'Teal & Orange', bg: 'linear-gradient(135deg,#0C4A6E,#F97316)', fn: (r,g,b) => [r*1.12+10, g*1.01, b*0.86+16] },
      { id: 'noir', name: 'Moody Noir', bg: 'linear-gradient(135deg,#111827,#6B7280)', fn: (r,g,b) => { const l = 0.299*r+0.587*g+0.114*b; const c = (l-128)*1.32+124; return [c, c, c+6]; } },
      { id: 'golden', name: 'Golden Hour', bg: 'linear-gradient(135deg,#92400E,#FBBF24)', fn: (r,g,b) => [r*1.16+12, g*1.06+5, b*0.82] },
      { id: 'cyber', name: 'Cyber Neon', bg: 'linear-gradient(135deg,#4C1D95,#06B6D4)', fn: (r,g,b) => [r*1.08+14, g*0.92+8, b*1.22+18] },
      { id: 'fuji', name: 'Fuji Film', bg: 'linear-gradient(135deg,#065F46,#A7F3D0)', fn: (r,g,b) => [r*0.98+6, g*1.08+8, b*1.02+4] },
      { id: 'desert', name: 'Desert Warm', bg: 'linear-gradient(135deg,#7C2D12,#FDBA74)', fn: (r,g,b) => [r*1.18+8, g*1.02+4, b*0.78] },
      { id: 'arctic', name: 'Arctic Ice', bg: 'linear-gradient(135deg,#1E3A8A,#93C5FD)', fn: (r,g,b) => [r*0.86, g*1.02+6, b*1.18+14] },
      { id: 'vintage', name: 'Vintage Matte', bg: 'linear-gradient(135deg,#44403C,#D6D3D1)', fn: (r,g,b) => [r*0.92+22, g*0.90+18, b*0.84+16] }
    ];
    let activeLut = LUTS[0];
    const lutModal = document.getElementById('lutModal');
    const lutGrid = document.getElementById('lutPresetGrid');
    if (lutGrid) {
      lutGrid.innerHTML = LUTS.map((l, i) => `<button class="duotone-chip" data-lut-idx="${i}" style="background:${l.bg};${i===0?'outline:2px solid #00D4FF':''}">${l.name}</button>`).join('');
      lutGrid.querySelectorAll('[data-lut-idx]').forEach(b => b.addEventListener('click', () => {
        activeLut = LUTS[Number(b.dataset.lutIdx)];
        lutGrid.querySelectorAll('[data-lut-idx]').forEach(x => x.style.outline = (x === b ? '2px solid #00D4FF' : 'none'));
      }));
    }
    document.getElementById('lutStrengthRange')?.addEventListener('input', (e) => {
      document.getElementById('lutStrengthLbl').textContent = e.target.value + '%';
    });
    document.getElementById('btnCloseLut')?.addEventListener('click', () => lutModal.classList.remove('open'));
    document.getElementById('btnCancelLut')?.addEventListener('click', () => lutModal.classList.remove('open'));
    document.getElementById('btnApplyLut')?.addEventListener('click', () => {
      let s = getSelectedLayer();
      if (!s || s.type !== 'image') s = [...state.layers].reverse().find(l => l.visible && l.type === 'image');
      if (!s) { showToast(state.lang === 'ar' ? 'ارفع صورة أولاً لتطبيق الفلتر السينمائي' : 'Upload a photo first'); return; }
      const img = imageCache.get(resolveLayerSrc(s)); if (!img) return;
      const amt = Number(document.getElementById('lutStrengthRange').value) / 100;
      const ow = Math.min(1000, img.naturalWidth || img.width), oh = Math.min(1000, img.naturalHeight || img.height);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const c = off.getContext('2d'); c.drawImage(img, 0, 0, ow, oh);
      const id = c.getImageData(0, 0, ow, oh), d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue;
        const [nr, ng, nb] = activeLut.fn(d[i], d[i + 1], d[i + 2]);
        d[i] = Math.max(0, Math.min(255, Math.round(d[i] * (1 - amt) + nr * amt)));
        d[i + 1] = Math.max(0, Math.min(255, Math.round(d[i + 1] * (1 - amt) + ng * amt)));
        d[i + 2] = Math.max(0, Math.min(255, Math.round(d[i + 2] * (1 - amt) + nb * amt)));
      }
      c.putImageData(id, 0, 0);
      const outUrl = off.toDataURL('image/png');
      if (!s.origAssetId) s.origAssetId = s.assetId;
      s.assetId = registerImageAsset(outUrl);
      lutModal.classList.remove('open');
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(`LUT Applied: ${activeLut.name}`); });
    });

    // 2. Smart Photo Collage Builder
    const colModal = document.getElementById('collageModal');
    let activeCol = '2v';
    document.querySelectorAll('#collagePresetGrid [data-col]').forEach(b => b.addEventListener('click', () => {
      activeCol = b.dataset.col;
      document.querySelectorAll('#collagePresetGrid [data-col]').forEach(x => x.classList.toggle('active', x === b));
    }));
    document.getElementById('colGapRange')?.addEventListener('input', (e) => { document.getElementById('colGapLbl').textContent = e.target.value + 'px'; });
    document.getElementById('colRadRange')?.addEventListener('input', (e) => { document.getElementById('colRadLbl').textContent = e.target.value + 'px'; });
    document.getElementById('btnCloseCollage')?.addEventListener('click', () => colModal.classList.remove('open'));
    document.getElementById('btnBuildCollage')?.addEventListener('click', () => {
      const W = state.canvas.width, H = state.canvas.height;
      const g = Number(document.getElementById('colGapRange').value) || 24;
      const rad = Number(document.getElementById('colRadRange').value) || 18;
      let rects = [];
      if (activeCol === '2v') rects = [[g, g, (W-g*3)/2, H-g*2], [g*2+(W-g*3)/2, g, (W-g*3)/2, H-g*2]];
      else if (activeCol === '2h') rects = [[g, g, W-g*2, (H-g*3)/2], [g, g*2+(H-g*3)/2, W-g*2, (H-g*3)/2]];
      else if (activeCol === '3ed') rects = [[g, g, (W-g*3)*0.58, H-g*2], [g*2+(W-g*3)*0.58, g, (W-g*3)*0.42, (H-g*3)/2], [g*2+(W-g*3)*0.58, g*2+(H-g*3)/2, (W-g*3)*0.42, (H-g*3)/2]];
      else if (activeCol === '4sq') { const cw = (W-g*3)/2, ch = (H-g*3)/2; rects = [[g,g,cw,ch],[g*2+cw,g,cw,ch],[g,g*2+ch,cw,ch],[g*2+cw,g*2+ch,cw,ch]]; }
      else if (activeCol === 'hero2') { const th = (H-g*3)*0.62, bh = (H-g*3)*0.38, bw = (W-g*3)/2; rects = [[g,g,W-g*2,th],[g,g*2+th,bw,bh],[g*2+bw,g*2+th,bw,bh]]; }
      else rects = [[W*0.1, H*0.18, W*0.36, H*0.58, -7], [W*0.32, H*0.16, W*0.36, H*0.58, 2], [W*0.54, H*0.2, W*0.36, H*0.58, 8]];
      const colors = ['#181B24', '#1F2430', '#16202A', '#221D2E'];
      rects.forEach((r, idx) => {
        state.layers.push({
          id: uid('shape'), type: 'shape', shape: 'rect', name: `Collage Frame ${idx + 1}`,
          x: Math.round(r[0] + r[2] / 2), y: Math.round(r[1] + r[3] / 2),
          w: Math.round(r[2]), h: Math.round(r[3]),
          fill: colors[idx % colors.length], stroke: '#00D4FF', strokeWidth: 2,
          radius: rad, rotation: r[4] || 0, opacity: 1, visible: true, locked: false, shadow: activeCol === 'polaroid'
        });
      });
      colModal.classList.remove('open');
      pushHistory(); renderAll();
      showToast(state.lang === 'ar' ? `تم بناء شبكة كولاج من ${rects.length} إطارات!` : `Built ${rects.length}-frame collage grid!`);
    });

    // 3. Custom Watermark Stamp Studio
    const wmModal = document.getElementById('v31WatermarkModal');
    document.getElementById('v31WmOpRange')?.addEventListener('input', (e) => { document.getElementById('v31WmOpLbl').textContent = e.target.value + '%'; });
    document.getElementById('v31WmAngRange')?.addEventListener('input', (e) => { document.getElementById('v31WmAngLbl').textContent = e.target.value + '°'; });
    document.getElementById('v31BtnCloseWatermark')?.addEventListener('click', () => wmModal.classList.remove('open'));
    document.getElementById('v31BtnApplyWatermark')?.addEventListener('click', () => {
      const txt = (document.getElementById('v31WmTextInput').value || 'NUMOTIX').trim();
      const col = document.getElementById('v31WmColorInput').value || '#FFFFFF';
      const op = Number(document.getElementById('v31WmOpRange').value) / 100;
      const ang = (Number(document.getElementById('v31WmAngRange').value) * Math.PI) / 180;
      const W = state.canvas.width, H = state.canvas.height;
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const c = off.getContext('2d');
      c.save(); c.translate(W / 2, H / 2); c.rotate(ang);
      c.fillStyle = col; c.globalAlpha = op;
      const fs = Math.max(24, Math.round(Math.min(W, H) * 0.042));
      c.font = `800 ${fs}px Inter, Cairo, sans-serif`; c.textAlign = 'center';
      const stepX = Math.max(240, c.measureText(txt).width + 110), stepY = fs * 3.4;
      for (let y = -H; y <= H; y += stepY) {
        for (let x = -W; x <= W; x += stepX) c.fillText(txt, x, y);
      }
      c.restore();
      const aid = registerImageAsset(off.toDataURL('image/png'));
      state.layers.push({
        id: uid('img'), type: 'image', name: 'Watermark · ' + txt.slice(0, 14),
        assetId: aid, origAssetId: aid, x: W / 2, y: H / 2, w: W, h: H,
        rotation: 0, opacity: 1, visible: true, locked: false, blendMode: 'source-over', crop: { t: 0, b: 0, l: 0, r: 0 }
      });
      wmModal.classList.remove('open');
      preloadAllImages(() => { pushHistory(); renderAll(); showToast(state.lang === 'ar' ? 'تمت إضافة العلامة المائية بنجاح!' : 'Watermark layer stamped!'); });
    });

    window._openLutStudio = () => lutModal.classList.add('open');
    window._openCollageStudio = () => colModal.classList.add('open');
    window._openWatermarkStudio = () => wmModal.classList.add('open');
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { lutModal?.classList.remove('open'); colModal?.classList.remove('open'); wmModal?.classList.remove('open'); }
    });
  })();


  /* ============================================================================
     V3.2 INTERACTIVE VISUAL CROP MODE + RIGHT-CLICK CONTEXT MENU + COPY/PASTE STYLE
  ============================================================================ */
  (function initNumotixV32UX() {
    const cropBar = document.getElementById('v32CropBar');
    const ctxMenu = document.getElementById('v32CtxMenu');
    let copiedStyle = null;

    function enterVisualCrop(layer) {
      const target = layer || getSelectedLayer();
      if (!target || target.type !== 'image') {
        showToast(state.lang === 'ar' ? 'اختر صورة أولاً لتفعيل وضع القص البصري' : 'Select a photo first to crop');
        return;
      }
      state.selectedId = target.id;
      state.toolMode = 'select';
      state.cropEditLayerId = target.id;
      state.cropAspectRatio = null;
      if (!target.crop) target.crop = { t: 0, b: 0, l: 0, r: 0 };
      state.cropSnapshot = {
        id: target.id, x: target.x, y: target.y, w: target.w, h: target.h,
        crop: { ...target.crop }
      };
      cropBar?.querySelectorAll('[data-crop-ar]').forEach(b => b.classList.toggle('active', b.dataset.cropAr === 'free'));
      cropBar?.classList.add('open');
      renderCanvas();
      showToast(state.lang === 'ar' ? 'اسحب أي حافة للقص أو اسحب داخل الصورة لتحريكها داخل الإطار' : 'Drag any edge to crop, or drag inside to pan photo');
    }

    function exitVisualCrop(commit = true) {
      if (!state.cropEditLayerId) return;
      if (!commit && state.cropSnapshot) {
        const snap = state.cropSnapshot;
        const target = state.layers.find(l => l.id === snap.id);
        if (target) {
          target.x = snap.x; target.y = snap.y; target.w = snap.w; target.h = snap.h;
          target.crop = { ...snap.crop };
        }
      }
      state.cropEditLayerId = null;
      state.cropAspectRatio = null;
      state.cropSnapshot = null;
      cropBar?.classList.remove('open');
      if (commit) pushHistory();
      renderAll();
    }

    document.getElementById('ctxCropMode')?.addEventListener('click', () => {
      if (state.cropEditLayerId) exitVisualCrop(true);
      else enterVisualCrop();
    });
    document.getElementById('v32CropDone')?.addEventListener('click', () => exitVisualCrop(true));
    document.getElementById('v32CropReset')?.addEventListener('click', () => {
      const s = getSelectedLayer();
      if (!s || s.type !== 'image') return;
      const oc = s.crop || { t: 0, b: 0, l: 0, r: 0 };
      const visW = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
      const visH = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
      const fullW = s.w / visW, fullH = s.h / visH;
      const shiftX = (((oc.r || 0) - (oc.l || 0)) * fullW / 2) * (s.flipH ? -1 : 1);
      const shiftY = (((oc.b || 0) - (oc.t || 0)) * fullH / 2) * (s.flipV ? -1 : 1);
      const rad = ((s.rotation || 0) * Math.PI) / 180;
      s.x = Math.round(s.x + shiftX * Math.cos(rad) - shiftY * Math.sin(rad));
      s.y = Math.round(s.y + shiftX * Math.sin(rad) + shiftY * Math.cos(rad));
      s.w = Math.round(fullW); s.h = Math.round(fullH);
      s.crop = { t: 0, b: 0, l: 0, r: 0 };
      state.cropAspectRatio = null;
      cropBar?.querySelectorAll('[data-crop-ar]').forEach(b => b.classList.toggle('active', b.dataset.cropAr === 'free'));
      pushHistory(); renderAll();
    });
    cropBar?.querySelectorAll('[data-crop-ar]').forEach(btn => btn.addEventListener('click', () => {
      const s = getSelectedLayer(); if (!s || s.type !== 'image') return;
      const ar = btn.dataset.cropAr;
      cropBar.querySelectorAll('[data-crop-ar]').forEach(b => b.classList.toggle('active', b === btn));
      if (ar === 'free') {
        state.cropAspectRatio = null;
        showToast(state.lang === 'ar' ? 'القص الحر مفعل' : 'Free crop active');
        return;
      }
      const ratio = Number(ar);
      state.cropAspectRatio = ratio;
      const oc = s.crop || { t: 0, b: 0, l: 0, r: 0 };
      const visW = Math.max(0.05, 1 - (oc.l || 0) - (oc.r || 0));
      const visH = Math.max(0.05, 1 - (oc.t || 0) - (oc.b || 0));
      const fullW = s.w / visW, fullH = s.h / visH;
      // Re-center to full uncropped image before fitting max centered aspect crop
      const shiftX = (((oc.r || 0) - (oc.l || 0)) * fullW / 2) * (s.flipH ? -1 : 1);
      const shiftY = (((oc.b || 0) - (oc.t || 0)) * fullH / 2) * (s.flipV ? -1 : 1);
      const rad = ((s.rotation || 0) * Math.PI) / 180;
      s.x = Math.round(s.x + shiftX * Math.cos(rad) - shiftY * Math.sin(rad));
      s.y = Math.round(s.y + shiftX * Math.sin(rad) + shiftY * Math.cos(rad));
      let tw = fullW, th = fullW / ratio;
      if (th > fullH) { th = fullH; tw = fullH * ratio; }
      const newL = Math.max(0, (1 - tw / fullW) / 2);
      const newT = Math.max(0, (1 - th / fullH) / 2);
      s.crop = { t: newT, b: newT, l: newL, r: newL };
      s.w = Math.round(tw); s.h = Math.round(th);
      pushHistory(); renderCanvas();
    }));

    // Double-click any photo layer on canvas to enter Visual Crop Mode!
    canvasEl.addEventListener('dblclick', (e) => {
      if (state.toolMode !== 'select') return;
      const pt = clientToCanvas(e.clientX, e.clientY);
      const hit = hitTestLayers(pt);
      if (hit && hit.type === 'image' && !hit.locked) {
        enterVisualCrop(hit);
      }
    });

    // Exit Visual Crop Mode if user clicks empty background or presses Enter / Esc
    canvasEl.addEventListener('pointerdown', (e) => {
      ctxMenu?.classList.remove('open');
      if (state.cropEditLayerId) {
        const pt = clientToCanvas(e.clientX, e.clientY);
        const sel = state.layers.find(l => l.id === state.cropEditLayerId);
        if (sel && !hitTestHandles(pt, sel)) {
          const local = toLocalCoords(pt, sel);
          if (Math.abs(local.x) > sel.w / 2 + 16 || Math.abs(local.y) > sel.h / 2 + 16) {
            exitVisualCrop(true);
          }
        }
      }
    });

    window.addEventListener('keydown', (e) => {
      if (state.cropEditLayerId) {
        if (e.key === 'Enter') { e.preventDefault(); exitVisualCrop(true); }
        else if (e.key === 'Escape') { e.preventDefault(); exitVisualCrop(false); }
      }
      if (e.key === 'Escape') ctxMenu?.classList.remove('open');
    });

    // Right-Click Pro Context Menu on Canvas
    canvasEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const pt = clientToCanvas(e.clientX, e.clientY);
      const hit = hitTestLayers(pt);
      if (hit) { state.selectedId = hit.id; renderCanvas(); }
      const sel = getSelectedLayer();
      if (!sel || !ctxMenu) return;
      const cropBtn = ctxMenu.querySelector('[data-v32-act="crop"]');
      if (cropBtn) cropBtn.style.display = sel.type === 'image' ? 'flex' : 'none';
      const mx = Math.min(window.innerWidth - 210, e.clientX);
      const my = Math.min(window.innerHeight - 320, e.clientY);
      ctxMenu.style.left = Math.max(8, mx) + 'px';
      ctxMenu.style.top = Math.max(8, my) + 'px';
      ctxMenu.classList.add('open');
    });
    window.addEventListener('click', (e) => {
      if (ctxMenu && !ctxMenu.contains(e.target)) ctxMenu.classList.remove('open');
    });

    ctxMenu?.querySelectorAll('[data-v32-act]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.dataset.v32Act;
      const sel = getSelectedLayer();
      ctxMenu.classList.remove('open');
      if (!sel) return;
      if (act === 'crop') enterVisualCrop(sel);
      else if (act === 'composite') window._openCompositeStudio?.();
      else if (act === 'dup') duplicateLayer(sel.id);
      else if (act === 'copy-style') {
        copiedStyle = {
          opacity: sel.opacity, blendMode: sel.blendMode, shadow: sel.shadow,
          fx: sel.fx ? { ...sel.fx } : null, radius: sel.radius,
          color: sel.color, fill: sel.fill, stroke: sel.stroke, strokeWidth: sel.strokeWidth,
          fontFamily: sel.fontFamily, fontWeight: sel.fontWeight
        };
        showToast(state.lang === 'ar' ? 'تم نسخ التنسيق!' : 'Style copied!');
      } else if (act === 'paste-style') {
        if (!copiedStyle) { showToast(state.lang === 'ar' ? 'انسخ تنسيقاً أولاً' : 'Copy a style first'); return; }
        sel.opacity = copiedStyle.opacity ?? sel.opacity;
        sel.blendMode = copiedStyle.blendMode || sel.blendMode;
        sel.shadow = copiedStyle.shadow ?? sel.shadow;
        if (copiedStyle.fx) sel.fx = { ...copiedStyle.fx };
        if (sel.type === 'text') {
          if (copiedStyle.color) sel.color = copiedStyle.color;
          if (copiedStyle.fontFamily) sel.fontFamily = copiedStyle.fontFamily;
          if (copiedStyle.fontWeight) sel.fontWeight = copiedStyle.fontWeight;
        } else if (sel.type === 'shape' || sel.type === 'polygon') {
          if (copiedStyle.fill) sel.fill = copiedStyle.fill;
          if (copiedStyle.stroke) sel.stroke = copiedStyle.stroke;
          if (copiedStyle.strokeWidth !== undefined) sel.strokeWidth = copiedStyle.strokeWidth;
        }
        pushHistory(); renderAll();
        showToast(state.lang === 'ar' ? 'تم لصق التنسيق!' : 'Style pasted!');
      } else if (act === 'front') moveLayerOrder(sel.id, 1);
      else if (act === 'back') moveLayerOrder(sel.id, -1);
      else if (act === 'fliph') { sel.flipH = !sel.flipH; pushHistory(); renderAll(); }
      else if (act === 'flipv') { sel.flipV = !sel.flipV; pushHistory(); renderAll(); }
      else if (act === 'lock') { sel.locked = !sel.locked; pushHistory(); renderAll(); }
      else if (act === 'del') deleteLayer(sel.id);
    }));

    window._enterVisualCrop = enterVisualCrop;
  })();


  /* ============================================================================
     V4.0 ULTRA PRO CREATIVE POWERHOUSE
     (Pro Studios Hub, Mesh & Aurora BG, FX Lab, Smart Charts, Code-128 Barcode,
      Align/Distribute + Safe Zone & Golden Ratio Overlays, Power Shortcuts)
  ============================================================================ */
  const v40State = {
    mesh: {
      colors: ['#070B14', '#00D4FF', '#4F46E5', '#EC4899'],
      orbs: [
        { x: 0.22, y: 0.28 },
        { x: 0.78, y: 0.30 },
        { x: 0.52, y: 0.78 }
      ],
      spread: 72,
      grain: 14
    },
    fxType: 'chromatic',
    fxAmt: 45,
    overlays: { safeZone: false, golden: false, crosshair: false }
  };

  function v40AddGeneratedImageLayer(dataUrl, name, width, height) {
    const assetId = registerImageAsset(dataUrl);
    const img = new Image();
    img.onload = () => {
      imageCache.set(dataUrl, img);
      const maxDim = Math.min(state.canvas.width, state.canvas.height) * 0.76;
      const scale = Math.min(1, maxDim / Math.max(width, height));
      const w = Math.round(width * scale);
      const h = Math.round(height * scale);
      const layer = {
        id: uid('img_v40'), type: 'image', name,
        assetId, origAssetId: assetId,
        x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w, h, rotation: 0, opacity: 1,
        exposure: 0, brightness: 100, contrast: 100, saturation: 100,
        warmth: 0, hue: 0, blur: 0, vignette: 0, grain: 0, sharpen: 0,
        flipH: false, flipV: false, blendMode: 'source-over',
        visible: true, locked: false
      };
      state.layers.push(layer);
      state.selectedId = layer.id;
      pushHistory();
      renderAll();
      showToast(state.lang === 'ar' ? `تمت إضافة ${name}` : `Added ${name}`);
    };
    img.src = dataUrl;
  }

  function drawV40MeshBackground(targetCtx, width, height) {
    const m = v40State.mesh;
    targetCtx.save();
    targetCtx.fillStyle = m.colors[0] || '#070B14';
    targetCtx.fillRect(0, 0, width, height);
    const radius = Math.max(width, height) * ((m.spread || 72) / 100);
    for (let i = 0; i < 3; i++) {
      const orb = m.orbs[i] || { x: 0.5, y: 0.5 };
      const cx = orb.x * width, cy = orb.y * height;
      const grad = targetCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, m.colors[i + 1] || '#00D4FF');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.globalAlpha = 0.85;
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(0, 0, width, height);
    }
    targetCtx.globalCompositeOperation = 'source-over';
    if (m.grain > 0) {
      const step = Math.max(2, Math.round(Math.min(width, height) / 260));
      targetCtx.globalAlpha = Math.min(0.24, m.grain / 180);
      for (let y = 0; y < height; y += step * 2) {
        for (let x = 0; x < width; x += step * 2) {
          const n = ((x * 73856093 ^ y * 19349663) & 255);
          targetCtx.fillStyle = n > 128 ? '#FFFFFF' : '#000000';
          targetCtx.fillRect(x, y, step, step);
        }
      }
    }
    targetCtx.restore();
  }

  function drawV40GuidesOverlay(targetCtx, width, height) {
    const ov = v40State.overlays;
    if (!ov.safeZone && !ov.golden && !ov.crosshair) return;
    targetCtx.save();
    const inv = 1 / Math.max(0.15, (state.fitScale || 1) * (state.zoom || 1));

    if (ov.safeZone) {
      const topH = height * 0.14;
      const botH = height * 0.22;
      const rightW = width * 0.16;
      targetCtx.fillStyle = 'rgba(239, 68, 68, 0.16)';
      targetCtx.fillRect(0, 0, width, topH);
      targetCtx.fillRect(0, height - botH, width, botH);
      targetCtx.fillRect(width - rightW, topH, rightW, height - topH - botH);
      targetCtx.strokeStyle = 'rgba(0, 212, 255, 0.85)';
      targetCtx.lineWidth = Math.max(1.5, 1.5 * inv);
      targetCtx.setLineDash([8 * inv, 6 * inv]);
      targetCtx.strokeRect(width * 0.04, topH, width - rightW - width * 0.04, height - topH - botH);
      targetCtx.setLineDash([]);
      targetCtx.fillStyle = '#00D4FF';
      targetCtx.font = `700 ${Math.max(11, 12 * inv)}px Inter, sans-serif`;
      targetCtx.fillText('SAFE CONTENT ZONE', width * 0.055, topH + 18 * inv);
    }

    if (ov.golden) {
      const phi = 0.61803398875;
      const x1 = width * (1 - phi), x2 = width * phi;
      const y1 = height * (1 - phi), y2 = height * phi;
      targetCtx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
      targetCtx.lineWidth = Math.max(1.2, 1.4 * inv);
      targetCtx.beginPath();
      targetCtx.moveTo(x1, 0); targetCtx.lineTo(x1, height);
      targetCtx.moveTo(x2, 0); targetCtx.lineTo(x2, height);
      targetCtx.moveTo(0, y1); targetCtx.lineTo(width, y1);
      targetCtx.moveTo(0, y2); targetCtx.lineTo(width, y2);
      targetCtx.stroke();
      // Approximate Golden Spiral arcs
      targetCtx.strokeStyle = 'rgba(250, 204, 21, 0.92)';
      targetCtx.lineWidth = Math.max(1.8, 2 * inv);
      let bx = 0, by = 0, bw = width, bh = height;
      targetCtx.beginPath();
      for (let i = 0; i < 6; i++) {
        const dir = i % 4;
        if (dir === 0) {
          const s = bh;
          targetCtx.arc(bx + s, by + s, s, Math.PI, Math.PI * 1.5);
          bx += s; bw -= s;
        } else if (dir === 1) {
          const s = bw;
          targetCtx.arc(bx, by + s, s, Math.PI * 1.5, Math.PI * 2);
          by += s; bh -= s;
        } else if (dir === 2) {
          const s = bh;
          targetCtx.arc(bx + bw - s, by, s, 0, Math.PI * 0.5);
          bw -= s;
        } else {
          const s = bw;
          targetCtx.arc(bx + s, by + bh - s, s, Math.PI * 0.5, Math.PI);
          bh -= s;
        }
        if (bw <= 2 || bh <= 2) break;
      }
      targetCtx.stroke();
    }

    if (ov.crosshair) {
      targetCtx.strokeStyle = 'rgba(0, 212, 255, 0.75)';
      targetCtx.lineWidth = Math.max(1, 1.2 * inv);
      targetCtx.setLineDash([5 * inv, 5 * inv]);
      targetCtx.beginPath();
      targetCtx.moveTo(width / 2, 0); targetCtx.lineTo(width / 2, height);
      targetCtx.moveTo(0, height / 2); targetCtx.lineTo(width, height / 2);
      targetCtx.stroke();
      targetCtx.setLineDash([]);
    }
    targetCtx.restore();
  }

  // --- Helper: Open / Close V4.0 Modals ---
  function v40ShowModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }
  function v40HideModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }
  ['v40HubModal', 'v40MeshModal', 'v40FxModal', 'v40ChartModal', 'v40BarcodeModal', 'v40AlignModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { if (e.target === el) v40HideModal(id); });
  });

  // --- 1. PRO STUDIOS HUB ---
  const v40BtnHub = document.getElementById('v40BtnHub');
  if (v40BtnHub) v40BtnHub.addEventListener('click', () => v40ShowModal('v40HubModal'));
  document.getElementById('v40CloseHub')?.addEventListener('click', () => v40HideModal('v40HubModal'));

  const hubLinks = [
    ['v40LaunchMesh', () => { v40HideModal('v40HubModal'); v40OpenMeshStudio(); }],
    ['v40LaunchFx', () => { v40HideModal('v40HubModal'); v40OpenFxStudio(); }],
    ['v40LaunchChart', () => { v40HideModal('v40HubModal'); v40OpenChartStudio(); }],
    ['v40LaunchBarcode', () => { v40HideModal('v40HubModal'); v40OpenBarcodeStudio(); }],
    ['v40LaunchAlign', () => { v40HideModal('v40HubModal'); v40ShowModal('v40AlignModal'); }],
    ['v40LaunchComposite', () => { v40HideModal('v40HubModal'); if (typeof window._openCompositeStudio === 'function') window._openCompositeStudio(); else v40ShowModal('compositeModal'); }],
    ['v40LaunchRemoveBg', () => { v40HideModal('v40HubModal'); if (typeof openRemoveBgStudio === 'function') openRemoveBgStudio(); else v40ShowModal('removeBgModal'); }],
    ['v40LaunchLut', () => { v40HideModal('v40HubModal'); if (typeof window._openLutStudio === 'function') window._openLutStudio(); else v40ShowModal('lutModal'); }],
    ['v40LaunchCollage', () => { v40HideModal('v40HubModal'); if (typeof window._openCollageStudio === 'function') window._openCollageStudio(); else v40ShowModal('collageModal'); }],
    ['v40LaunchDuotone', () => { v40HideModal('v40HubModal'); v40ShowModal('duotoneModal'); }],
    ['v40LaunchPattern', () => { v40HideModal('v40HubModal'); v40ShowModal('patternModal'); }],
    ['v40LaunchTransform', () => { v40HideModal('v40HubModal'); v40ShowModal('transformModal'); }],
    ['v40LaunchWatermark', () => { v40HideModal('v40HubModal'); if (typeof window._openWatermarkStudio === 'function') window._openWatermarkStudio(); else v40ShowModal('v31WatermarkModal'); }],
    ['v40LaunchCmd', () => { v40HideModal('v40HubModal'); document.getElementById('btnCmdPaletteOpen')?.click(); }],
  ];
  hubLinks.forEach(([btnId, fn]) => {
    const b = document.getElementById(btnId);
    if (b) b.addEventListener('click', fn);
  });

  // --- 2. MESH GRADIENT & AURORA STUDIO ---
  const V40_MESH_PRESETS = [
    { name: 'NUMOTIX', colors: ['#060A14', '#00D4FF', '#3B82F6', '#7C3AED'] },
    { name: 'Aurora', colors: ['#041118', '#10B981', '#06B6D4', '#6366F1'] },
    { name: 'Sunset', colors: ['#1A0B18', '#F97316', '#EC4899', '#8B5CF6'] },
    { name: 'Gold Noir', colors: ['#0B0A08', '#F59E0B', '#D97706', '#78350F'] },
    { name: 'Rose Ice', colors: ['#110B17', '#F43F5E', '#A855F7', '#38BDF8'] },
    { name: 'Tokyo', colors: ['#090616', '#EC4899', '#00F5D4', '#3A86FF'] },
    { name: 'Emerald', colors: ['#05140E', '#34D399', '#059669', '#0EA5E9'] },
    { name: 'Obsidian', colors: ['#05070B', '#334155', '#0EA5E9', '#1E293B'] }
  ];
  function v40RenderMeshPreview() {
    const cv = document.getElementById('v40MeshPreview');
    if (!cv) return;
    const c = cv.getContext('2d');
    drawV40MeshBackground(c, cv.width, cv.height);
  }
  function v40OpenMeshStudio() {
    const presetEl = document.getElementById('v40MeshPresets');
    if (presetEl && !presetEl.children.length) {
      V40_MESH_PRESETS.forEach(p => {
        const b = document.createElement('button');
        b.className = 'v40-preset-btn';
        b.textContent = p.name;
        b.style.background = `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]}55, ${p.colors[2]}55)`;
        b.addEventListener('click', () => {
          v40State.mesh.colors = [...p.colors];
          p.colors.forEach((col, idx) => {
            const inp = document.getElementById(`v40MeshC${idx}`);
            if (inp) inp.value = col;
          });
          v40RenderMeshPreview();
        });
        presetEl.appendChild(b);
      });
    }
    v40RenderMeshPreview();
    v40ShowModal('v40MeshModal');
  }
  document.getElementById('v40CloseMesh')?.addEventListener('click', () => v40HideModal('v40MeshModal'));
  [0, 1, 2, 3].forEach(idx => {
    document.getElementById(`v40MeshC${idx}`)?.addEventListener('input', (e) => {
      v40State.mesh.colors[idx] = e.target.value;
      v40RenderMeshPreview();
    });
  });
  document.getElementById('v40MeshSpread')?.addEventListener('input', (e) => {
    v40State.mesh.spread = Number(e.target.value);
    const lbl = document.getElementById('v40MeshSpreadVal');
    if (lbl) lbl.textContent = `${v40State.mesh.spread}%`;
    v40RenderMeshPreview();
  });
  document.getElementById('v40MeshGrain')?.addEventListener('input', (e) => {
    v40State.mesh.grain = Number(e.target.value);
    const lbl = document.getElementById('v40MeshGrainVal');
    if (lbl) lbl.textContent = String(v40State.mesh.grain);
    v40RenderMeshPreview();
  });
  document.getElementById('v40MeshRandom')?.addEventListener('click', () => {
    v40State.mesh.orbs = [
      { x: 0.1 + Math.random() * 0.8, y: 0.1 + Math.random() * 0.8 },
      { x: 0.1 + Math.random() * 0.8, y: 0.1 + Math.random() * 0.8 },
      { x: 0.1 + Math.random() * 0.8, y: 0.1 + Math.random() * 0.8 }
    ];
    v40RenderMeshPreview();
  });
  document.getElementById('v40MeshApplyBg')?.addEventListener('click', () => {
    state.canvas.bgType = 'mesh';
    pushHistory();
    renderAll();
    v40HideModal('v40MeshModal');
    showToast(state.lang === 'ar' ? 'تم تطبيق خلفية Mesh Aurora بنجاح' : 'Mesh Aurora background applied');
  });
  document.getElementById('v40MeshAddLayer')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = state.canvas.width;
    off.height = state.canvas.height;
    drawV40MeshBackground(off.getContext('2d'), off.width, off.height);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), 'Mesh Aurora Backdrop', off.width, off.height);
    v40HideModal('v40MeshModal');
  });

  // --- 3. FX LAB (GLITCH, RGB SHIFT, PIXEL ART, HALFTONE, EMBOSS, POSTERIZE, SOLARIZE, INVERT) ---
  function v40GetTargetImageLayer() {
    let sel = getSelectedLayer();
    if (sel && sel.type === 'image') return sel;
    for (let i = state.layers.length - 1; i >= 0; i--) {
      if (state.layers[i].type === 'image' && state.layers[i].visible) {
        state.selectedId = state.layers[i].id;
        return state.layers[i];
      }
    }
    return null;
  }

  function v40ApplyPixelFx(srcImg, fxType, amt) {
    const w = srcImg.naturalWidth || srcImg.width;
    const h = srcImg.naturalHeight || srcImg.height;
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    c.drawImage(srcImg, 0, 0, w, h);
    const t = Math.max(0.05, Math.min(1, amt / 100));

    if (fxType === 'pixel') {
      const block = Math.max(3, Math.round(Math.min(w, h) * 0.006 + t * Math.min(w, h) * 0.055));
      const sw = Math.max(4, Math.round(w / block));
      const sh = Math.max(4, Math.round(h / block));
      const tmp = document.createElement('canvas');
      tmp.width = sw; tmp.height = sh;
      tmp.getContext('2d').drawImage(srcImg, 0, 0, sw, sh);
      c.imageSmoothingEnabled = false;
      c.clearRect(0, 0, w, h);
      c.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
      return cv;
    }

    const imgData = c.getImageData(0, 0, w, h);
    const src = new Uint8ClampedArray(imgData.data);
    const dst = imgData.data;

    if (fxType === 'chromatic') {
      const shift = Math.max(2, Math.round(w * 0.032 * t));
      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const i = (row + x) * 4;
          const rx = Math.min(w - 1, x + shift);
          const bx = Math.max(0, x - shift);
          dst[i] = src[(row + rx) * 4];
          dst[i + 1] = src[i + 1];
          dst[i + 2] = src[(row + bx) * 4 + 2];
        }
      }
    } else if (fxType === 'glitch') {
      const slices = Math.max(5, Math.round(8 + t * 22));
      const maxShift = Math.round(w * 0.14 * t);
      for (let s = 0; s < slices; s++) {
        const sy = Math.floor(((s * 7919) % 1000) / 1000 * h);
        const sh = Math.max(4, Math.floor(h * (0.015 + ((s * 3571) % 100) / 2500)));
        const dx = Math.round(((((s * 4219) % 200) / 100) - 1) * maxShift);
        for (let y = sy; y < Math.min(h, sy + sh); y++) {
          const row = y * w;
          for (let x = 0; x < w; x++) {
            const nx = (x + dx + w) % w;
            const i = (row + x) * 4;
            const j = (row + nx) * 4;
            dst[i] = src[j];
            dst[i + 1] = src[(row + ((nx + 3) % w)) * 4 + 1];
            dst[i + 2] = src[(row + ((nx - 3 + w) % w)) * 4 + 2];
          }
        }
      }
    } else if (fxType === 'halftone') {
      const cell = Math.max(5, Math.round(6 + t * 14));
      c.fillStyle = '#0A0D14';
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const i = (Math.min(h - 1, y + (cell >> 1)) * w + Math.min(w - 1, x + (cell >> 1))) * 4;
          const r = src[i], g = src[i + 1], b = src[i + 2], a = src[i + 3];
          if (a < 20) continue;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const rad = (cell * 0.48) * (0.2 + 0.8 * lum);
          c.fillStyle = `rgb(${r},${g},${b})`;
          c.beginPath();
          c.arc(x + cell / 2, y + cell / 2, rad, 0, Math.PI * 2);
          c.fill();
        }
      }
      return cv;
    } else if (fxType === 'emboss') {
      const str = 1 + t * 2.4;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4;
          const tl = ((y - 1) * w + (x - 1)) * 4;
          const br = ((y + 1) * w + (x + 1)) * 4;
          for (let ch = 0; ch < 3; ch++) {
            const v = 128 + (src[br + ch] - src[tl + ch]) * str;
            dst[i + ch] = Math.max(0, Math.min(255, v));
          }
        }
      }
    } else if (fxType === 'posterize') {
      const levels = Math.max(2, Math.round(12 - t * 9));
      const step = 255 / (levels - 1);
      for (let i = 0; i < dst.length; i += 4) {
        dst[i] = Math.round(Math.round(src[i] / step) * step);
        dst[i + 1] = Math.round(Math.round(src[i + 1] / step) * step);
        dst[i + 2] = Math.round(Math.round(src[i + 2] / step) * step);
      }
    } else if (fxType === 'solarize') {
      const thresh = Math.round(220 - t * 140);
      for (let i = 0; i < dst.length; i += 4) {
        dst[i] = src[i] > thresh ? 255 - src[i] : src[i];
        dst[i + 1] = src[i + 1] > thresh ? 255 - src[i + 1] : src[i + 1];
        dst[i + 2] = src[i + 2] > thresh ? 255 - src[i + 2] : src[i + 2];
      }
    } else if (fxType === 'invert') {
      for (let i = 0; i < dst.length; i += 4) {
        dst[i] = Math.round(src[i] * (1 - t) + (255 - src[i]) * t);
        dst[i + 1] = Math.round(src[i + 1] * (1 - t) + (255 - src[i + 1]) * t);
        dst[i + 2] = Math.round(src[i + 2] * (1 - t) + (255 - src[i + 2]) * t);
      }
    }
    c.putImageData(imgData, 0, 0);
    return cv;
  }

  function v40RenderFxPreview() {
    const pv = document.getElementById('v40FxPreview');
    if (!pv) return;
    const pctx = pv.getContext('2d');
    pctx.clearRect(0, 0, pv.width, pv.height);
    const layer = v40GetTargetImageLayer();
    if (!layer) {
      pctx.fillStyle = '#94A3B8';
      pctx.font = '600 13px Inter, sans-serif';
      pctx.textAlign = 'center';
      pctx.fillText(state.lang === 'ar' ? 'ارفع أو حدد صورة أولاً لتجربة التأثيرات' : 'Select or upload a photo first', pv.width / 2, pv.height / 2);
      return;
    }
    const dataUrl = imageAssetStore.get(layer.assetId);
    const img = dataUrl ? imageCache.get(dataUrl) : null;
    if (!img) return;
    // Fast preview scaled to 360px
    const tmp = document.createElement('canvas');
    const sc = Math.min(pv.width / img.naturalWidth, pv.height / img.naturalHeight);
    tmp.width = Math.max(16, Math.round(img.naturalWidth * sc));
    tmp.height = Math.max(16, Math.round(img.naturalHeight * sc));
    tmp.getContext('2d').drawImage(img, 0, 0, tmp.width, tmp.height);
    const res = v40ApplyPixelFx(tmp, v40State.fxType, v40State.fxAmt);
    pctx.drawImage(res, Math.round((pv.width - res.width) / 2), Math.round((pv.height - res.height) / 2));
  }

  function v40OpenFxStudio() {
    const layer = v40GetTargetImageLayer();
    if (!layer) {
      showToast(state.lang === 'ar' ? 'ارفع أو حدد صورة أولاً لاستخدام FX Lab' : 'Upload or select a photo first for FX Lab');
      return;
    }
    v40ShowModal('v40FxModal');
    v40RenderFxPreview();
  }
  document.getElementById('v40CloseFx')?.addEventListener('click', () => v40HideModal('v40FxModal'));
  document.querySelectorAll('#v40FxGrid .v40-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#v40FxGrid .v40-preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      v40State.fxType = btn.dataset.fx;
      v40RenderFxPreview();
    });
  });
  document.getElementById('v40FxAmt')?.addEventListener('input', (e) => {
    v40State.fxAmt = Number(e.target.value);
    const lbl = document.getElementById('v40FxAmtVal');
    if (lbl) lbl.textContent = `${v40State.fxAmt}%`;
    v40RenderFxPreview();
  });
  document.getElementById('v40FxReset')?.addEventListener('click', () => {
    const layer = v40GetTargetImageLayer();
    if (!layer || !layer.origAssetId) return;
    layer.assetId = layer.origAssetId;
    pushHistory();
    renderAll();
    v40RenderFxPreview();
    showToast(state.lang === 'ar' ? 'تم استعادة الصورة الأصلية' : 'Original photo restored');
  });
  document.getElementById('v40FxApply')?.addEventListener('click', () => {
    const layer = v40GetTargetImageLayer();
    if (!layer) return;
    const dataUrl = imageAssetStore.get(layer.assetId);
    const img = dataUrl ? imageCache.get(dataUrl) : null;
    if (!img) return;
    const res = v40ApplyPixelFx(img, v40State.fxType, v40State.fxAmt);
    const outUrl = res.toDataURL('image/png');
    const newId = registerImageAsset(outUrl);
    const newImg = new Image();
    newImg.onload = () => {
      imageCache.set(outUrl, newImg);
      layer.assetId = newId;
      pushHistory();
      renderAll();
      v40HideModal('v40FxModal');
      showToast(state.lang === 'ar' ? 'تم تطبيق تأثير FX Lab بنجاح' : 'FX Lab effect applied');
    };
    newImg.src = outUrl;
  });

  // --- 4. SMART CHARTS & INFOGRAPHICS GENERATOR ---
  const V40_CHART_PALETTES = {
    cyan: ['#00D4FF', '#3B82F6', '#6366F1', '#2DD4BF', '#38BDF8', '#818CF8'],
    gold: ['#F59E0B', '#FBBF24', '#D97706', '#FCD34D', '#B45309', '#FDE68A'],
    emerald: ['#10B981', '#34D399', '#059669', '#06B6D4', '#6EE7B7', '#14B8A6'],
    sunset: ['#F43F5E', '#FB923C', '#EC4899', '#A855F7', '#F97316', '#E879F9']
  };
  function v40DrawChartToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    const type = document.getElementById('v40ChartType')?.value || 'bar';
    const theme = document.getElementById('v40ChartTheme')?.value || 'cyan';
    const title = (document.getElementById('v40ChartTitle')?.value || '').trim();
    const labels = (document.getElementById('v40ChartLabels')?.value || 'A,B,C').split(',').map(s => s.trim()).filter(Boolean);
    const rawVals = (document.getElementById('v40ChartValues')?.value || '30,60,90').split(',').map(s => Math.max(0, parseFloat(s.trim()) || 0));
    const n = Math.max(1, Math.min(labels.length, rawVals.length));
    const vals = rawVals.slice(0, n);
    const labs = labels.slice(0, n);
    const pal = V40_CHART_PALETTES[theme] || V40_CHART_PALETTES.cyan;
    const light = document.getElementById('v40ChartLightText')?.checked ?? true;
    const textCol = light ? '#F8FAFC' : '#0F172A';
    const subCol = light ? 'rgba(248,250,252,0.65)' : 'rgba(15,23,42,0.62)';
    const gridCol = light ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
    const scale = w / 380;

    c.save();
    if (title) {
      c.fillStyle = textCol;
      c.font = `800 ${Math.round(16 * scale)}px Inter, Cairo, sans-serif`;
      c.textAlign = 'center';
      c.fillText(title, w / 2, 26 * scale);
    }

    const top = (title ? 46 : 22) * scale;
    const bot = h - 34 * scale;
    const left = 34 * scale;
    const right = w - 24 * scale;
    const plotW = right - left;
    const plotH = Math.max(20, bot - top);
    const maxV = Math.max(1, ...vals);

    if (type === 'bar') {
      for (let g = 0; g <= 3; g++) {
        const gy = bot - (plotH * g) / 3;
        c.strokeStyle = gridCol;
        c.lineWidth = Math.max(1, scale);
        c.beginPath(); c.moveTo(left, gy); c.lineTo(right, gy); c.stroke();
      }
      const gap = plotW / n;
      const bw = Math.min(48 * scale, gap * 0.58);
      vals.forEach((v, i) => {
        const bh = (v / maxV) * plotH;
        const bx = left + i * gap + (gap - bw) / 2;
        const by = bot - bh;
        c.fillStyle = pal[i % pal.length];
        c.beginPath();
        c.roundRect(bx, by, bw, Math.max(3, bh), [6 * scale, 6 * scale, 2 * scale, 2 * scale]);
        c.fill();
        c.fillStyle = textCol;
        c.font = `700 ${Math.round(11 * scale)}px Inter, sans-serif`;
        c.textAlign = 'center';
        c.fillText(String(v), bx + bw / 2, by - 6 * scale);
        c.fillStyle = subCol;
        c.font = `600 ${Math.round(11 * scale)}px Inter, Cairo, sans-serif`;
        c.fillText(labs[i], bx + bw / 2, bot + 16 * scale);
      });
    } else if (type === 'donut') {
      const total = Math.max(1, vals.reduce((a, b) => a + b, 0));
      const cx = w * 0.36, cy = top + plotH / 2;
      const outerR = Math.min(plotW * 0.32, plotH * 0.46);
      const innerR = outerR * 0.56;
      let start = -Math.PI / 2;
      vals.forEach((v, i) => {
        const ang = (v / total) * Math.PI * 2;
        c.fillStyle = pal[i % pal.length];
        c.beginPath();
        c.arc(cx, cy, outerR, start, start + ang);
        c.arc(cx, cy, innerR, start + ang, start, true);
        c.closePath();
        c.fill();
        start += ang;
      });
      c.fillStyle = textCol;
      c.font = `800 ${Math.round(15 * scale)}px Inter, sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(String(Math.round(total)), cx, cy);
      // Legend on right
      c.textAlign = 'left';
      const lx = w * 0.64;
      let ly = top + 18 * scale;
      vals.forEach((v, i) => {
        const pct = Math.round((v / total) * 100);
        c.fillStyle = pal[i % pal.length];
        c.beginPath(); c.roundRect(lx, ly - 5 * scale, 10 * scale, 10 * scale, 3 * scale); c.fill();
        c.fillStyle = textCol;
        c.font = `600 ${Math.round(11 * scale)}px Inter, Cairo, sans-serif`;
        c.fillText(`${labs[i]} (${pct}%)`, lx + 16 * scale, ly + 1 * scale);
        ly += 22 * scale;
      });
    } else if (type === 'line') {
      for (let g = 0; g <= 3; g++) {
        const gy = bot - (plotH * g) / 3;
        c.strokeStyle = gridCol;
        c.lineWidth = Math.max(1, scale);
        c.beginPath(); c.moveTo(left, gy); c.lineTo(right, gy); c.stroke();
      }
      const pts = vals.map((v, i) => ({
        x: n === 1 ? left + plotW / 2 : left + (plotW * i) / (n - 1),
        y: bot - (v / maxV) * plotH
      }));
      const grad = c.createLinearGradient(0, top, 0, bot);
      grad.addColorStop(0, pal[0] + '66');
      grad.addColorStop(1, pal[0] + '00');
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(pts[0].x, bot);
      pts.forEach(p => c.lineTo(p.x, p.y));
      c.lineTo(pts[pts.length - 1].x, bot);
      c.closePath();
      c.fill();

      c.strokeStyle = pal[0];
      c.lineWidth = Math.max(2.5, 3 * scale);
      c.beginPath();
      pts.forEach((p, i) => i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y));
      c.stroke();

      pts.forEach((p, i) => {
        c.fillStyle = '#0A0D14';
        c.beginPath(); c.arc(p.x, p.y, 5 * scale, 0, Math.PI * 2); c.fill();
        c.strokeStyle = pal[0]; c.lineWidth = 2.5 * scale; c.stroke();
        c.fillStyle = textCol;
        c.font = `700 ${Math.round(11 * scale)}px Inter, sans-serif`;
        c.textAlign = 'center';
        c.fillText(String(vals[i]), p.x, p.y - 10 * scale);
        c.fillStyle = subCol;
        c.font = `600 ${Math.round(11 * scale)}px Inter, Cairo, sans-serif`;
        c.fillText(labs[i], p.x, bot + 16 * scale);
      });
    }
    c.restore();
  }
  function v40OpenChartStudio() {
    const pv = document.getElementById('v40ChartPreview');
    if (pv) v40DrawChartToCanvas(pv);
    v40ShowModal('v40ChartModal');
  }
  document.getElementById('v40CloseChart')?.addEventListener('click', () => v40HideModal('v40ChartModal'));
  ['v40ChartType', 'v40ChartTheme', 'v40ChartTitle', 'v40ChartLabels', 'v40ChartValues', 'v40ChartLightText'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      const pv = document.getElementById('v40ChartPreview');
      if (pv) v40DrawChartToCanvas(pv);
    });
  });
  document.getElementById('v40ChartAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 1140; off.height = 660;
    v40DrawChartToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), 'Infographic Chart', off.width, off.height);
    v40HideModal('v40ChartModal');
  });

  // --- 5. PRO CODE-128B BARCODE GENERATOR ---
  const CODE128_PATTERNS = [
    '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
    '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
    '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
    '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
    '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
    '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
    '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
    '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
    '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
    '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
    '114131','311141','411131','211412','211214','211232','2331112'
  ];
  function v40EncodeCode128B(text) {
    const clean = (text || 'NUMOTIX').replace(/[^\x20-\x7E]/g, '') || 'NUMOTIX';
    const codes = [104]; // Start B
    let checksum = 104;
    for (let i = 0; i < clean.length; i++) {
      const code = clean.charCodeAt(i) - 32;
      codes.push(code);
      checksum += code * (i + 1);
    }
    codes.push(checksum % 103);
    codes.push(106); // Stop
    return { clean, pattern: codes.map(c => CODE128_PATTERNS[c]).join('') };
  }
  function v40DrawBarcodeToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const text = document.getElementById('v40BarcodeText')?.value || 'NUMOTIX-2026';
    const fg = document.getElementById('v40BarcodeFg')?.value || '#0F172A';
    const bg = document.getElementById('v40BarcodeBg')?.value || '#FFFFFF';
    const trans = document.getElementById('v40BarcodeTrans')?.checked || false;
    const showTxt = document.getElementById('v40BarcodeShowText')?.checked ?? true;
    const { clean, pattern } = v40EncodeCode128B(text);

    c.clearRect(0, 0, w, h);
    if (!trans) {
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    let totalModules = 0;
    for (let i = 0; i < pattern.length; i++) totalModules += Number(pattern[i]);
    const padX = w * 0.08;
    const modW = (w - padX * 2) / Math.max(1, totalModules);
    const barTop = h * 0.12;
    const barH = showTxt ? h * 0.64 : h * 0.76;

    c.fillStyle = fg;
    let x = padX;
    for (let i = 0; i < pattern.length; i++) {
      const bw = Number(pattern[i]) * modW;
      if (i % 2 === 0) c.fillRect(x, barTop, bw, barH);
      x += bw;
    }
    if (showTxt) {
      c.fillStyle = fg;
      c.font = `700 ${Math.round(h * 0.14)}px Inter, monospace`;
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillText(clean, w / 2, barTop + barH + h * 0.05);
    }
  }
  function v40OpenBarcodeStudio() {
    const pv = document.getElementById('v40BarcodePreview');
    if (pv) v40DrawBarcodeToCanvas(pv);
    v40ShowModal('v40BarcodeModal');
  }
  document.getElementById('v40CloseBarcode')?.addEventListener('click', () => v40HideModal('v40BarcodeModal'));
  ['v40BarcodeText', 'v40BarcodeFg', 'v40BarcodeBg', 'v40BarcodeTrans', 'v40BarcodeShowText'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      const pv = document.getElementById('v40BarcodePreview');
      if (pv) v40DrawBarcodeToCanvas(pv);
    });
  });
  document.getElementById('v40BarcodeAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 960; off.height = 360;
    v40DrawBarcodeToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), 'Code-128 Barcode', off.width, off.height);
    v40HideModal('v40BarcodeModal');
  });

  // --- 6. SMART ALIGN, DISTRIBUTE & COMPOSITION OVERLAYS ---
  document.getElementById('v40CloseAlign')?.addEventListener('click', () => v40HideModal('v40AlignModal'));
  document.querySelectorAll('#v40AlignModal [data-align]').forEach(btn => {
    btn.addEventListener('click', () => {
      const layer = getSelectedLayer();
      if (!layer) { showToast(state.lang === 'ar' ? 'حدد عنصرًا أولاً' : 'Select a layer first'); return; }
      const mode = btn.dataset.align;
      const cw = state.canvas.width, ch = state.canvas.height;
      if (mode === 'left') layer.x = Math.round(layer.w / 2);
      else if (mode === 'centerH') layer.x = Math.round(cw / 2);
      else if (mode === 'right') layer.x = Math.round(cw - layer.w / 2);
      else if (mode === 'top') layer.y = Math.round(layer.h / 2);
      else if (mode === 'centerV') layer.y = Math.round(ch / 2);
      else if (mode === 'bottom') layer.y = Math.round(ch - layer.h / 2);
      else if (mode === 'centerBoth') { layer.x = Math.round(cw / 2); layer.y = Math.round(ch / 2); }
      else if (mode === 'fitW') {
        const ratio = layer.h / Math.max(1, layer.w);
        layer.w = cw; layer.h = Math.round(cw * ratio); layer.x = Math.round(cw / 2);
      } else if (mode === 'fitH') {
        const ratio = layer.w / Math.max(1, layer.h);
        layer.h = ch; layer.w = Math.round(ch * ratio); layer.y = Math.round(ch / 2);
      }
      pushHistory();
      renderAll();
    });
  });

  document.getElementById('v40DistH')?.addEventListener('click', () => {
    const vis = state.layers.filter(l => l.visible && !l.locked && l.type !== 'adjustment');
    if (vis.length < 2) { showToast(state.lang === 'ar' ? 'تحتاج عنصرين على الأقل للتوزيع' : 'Need at least 2 layers'); return; }
    vis.sort((a, b) => a.x - b.x);
    const step = state.canvas.width / (vis.length + 1);
    vis.forEach((l, i) => { l.x = Math.round(step * (i + 1)); });
    pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تم التوزيع الأفقي بالتساوي' : 'Distributed horizontally');
  });
  document.getElementById('v40DistV')?.addEventListener('click', () => {
    const vis = state.layers.filter(l => l.visible && !l.locked && l.type !== 'adjustment');
    if (vis.length < 2) { showToast(state.lang === 'ar' ? 'تحتاج عنصرين على الأقل للتوزيع' : 'Need at least 2 layers'); return; }
    vis.sort((a, b) => a.y - b.y);
    const step = state.canvas.height / (vis.length + 1);
    vis.forEach((l, i) => { l.y = Math.round(step * (i + 1)); });
    pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تم التوزيع الرأسي بالتساوي' : 'Distributed vertically');
  });

  document.getElementById('v40OvSafeZone')?.addEventListener('change', (e) => {
    v40State.overlays.safeZone = e.target.checked; renderCanvas();
  });
  document.getElementById('v40OvGolden')?.addEventListener('change', (e) => {
    v40State.overlays.golden = e.target.checked; renderCanvas();
  });
  document.getElementById('v40OvCrosshair')?.addEventListener('change', (e) => {
    v40State.overlays.crosshair = e.target.checked; renderCanvas();
  });

  // --- 7. V4.0 COMMANDS REGISTERED IN COMMANDS ARRAY ---

  // --- 8. PRO KEYBOARD POWER SHORTCUTS (1-9/0 Opacity, [ / ] Brush Size, \ Before/After) ---
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key >= '1' && e.key <= '9') {
      const sel = getSelectedLayer();
      if (sel && !sel.locked) {
        sel.opacity = Number(e.key) / 10;
        pushHistory(); renderAll();
        showToast(`${state.lang === 'ar' ? 'الشفافية' : 'Opacity'}: ${Number(e.key) * 10}%`);
      }
    } else if (e.key === '[') {
      state.brushSize = Math.max(4, (state.brushSize || 24) - 6);
      showToast(`${state.lang === 'ar' ? 'حجم الفرشاة' : 'Brush Size'}: ${state.brushSize}px`);
    } else if (e.key === ']') {
      state.brushSize = Math.min(180, (state.brushSize || 24) + 6);
      showToast(`${state.lang === 'ar' ? 'حجم الفرشاة' : 'Brush Size'}: ${state.brushSize}px`);
    } else if (e.key === '\\') {
      const sel = getSelectedLayer();
      if (sel && sel.type === 'image') {
        state.comparingOriginal = !state.comparingOriginal;
        document.getElementById('btnCompareOriginal')?.classList.toggle('active', state.comparingOriginal);
        renderCanvas();
        showToast(state.comparingOriginal ? (state.lang === 'ar' ? 'عرض الصورة الأصلية' : 'Showing Original') : (state.lang === 'ar' ? 'عرض التعديل' : 'Showing Edited'));
      }
    }
  });


  /* ============================================================================
     V4.5 FLOATING UNDO/REDO + SMART MOCKUPS + PROMO BADGES + COLOR HARMONIES
  ============================================================================ */
  document.getElementById('v45BtnUndo')?.addEventListener('click', () => {
    if (state.cropEditLayerId) { state.cropEditLayerId = null; document.getElementById('v32CropBar')?.classList.remove('open'); }
    undo();
  });
  document.getElementById('v45BtnRedo')?.addEventListener('click', () => {
    if (state.cropEditLayerId) { state.cropEditLayerId = null; document.getElementById('v32CropBar')?.classList.remove('open'); }
    redo();
  });
  updateHistoryButtons();

  ['v45MockupModal', 'v45BadgeModal', 'v45PaletteModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { if (e.target === el) v40HideModal(id); });
  });

  // Hub Launchers
  document.getElementById('v45LaunchMockup')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v45RenderMockup(); v40ShowModal('v45MockupModal');
  });
  document.getElementById('v45LaunchBadge')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v45RenderBadge(); v40ShowModal('v45BadgeModal');
  });
  document.getElementById('v45LaunchPalette')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v45RenderPalette(); v40ShowModal('v45PaletteModal');
  });
  document.getElementById('v45LaunchLogoStamp')?.addEventListener('click', () => {
    v40HideModal('v40HubModal');
    if (typeof stampNumotixLogoLayer === 'function') stampNumotixLogoLayer();
  });

  // --- 1. SMART DEVICE & PRINT MOCKUP STUDIO ---
  let v45MockType = 'phone';
  function v45DrawMockupToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const bg1 = document.getElementById('v45MockBg1')?.value || '#0B1120';
    const bg2 = document.getElementById('v45MockBg2')?.value || '#1E293B';

    // Capture clean canvas design (no selection overlays!)
    const design = document.createElement('canvas');
    design.width = state.canvas.width; design.height = state.canvas.height;
    drawSceneToContext(design.getContext('2d'), design.width, design.height, false);

    // Studio gradient backdrop
    const grad = c.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, bg1); grad.addColorStop(1, bg2);
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);

    // Subtle studio spotlight
    const spot = c.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.45, Math.max(w, h) * 0.65);
    spot.addColorStop(0, 'rgba(255,255,255,0.12)');
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = spot;
    c.fillRect(0, 0, w, h);

    const sc = w / 440;
    c.save();
    if (v45MockType === 'phone') {
      const pw = 128 * sc, ph = 236 * sc;
      const px = (w - pw) / 2, py = (h - ph) / 2;
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 28 * sc; c.shadowOffsetY = 14 * sc;
      c.fillStyle = '#0F172A';
      c.beginPath(); c.roundRect(px, py, pw, ph, 22 * sc); c.fill();
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 2 * sc; c.stroke();
      const pad = 7 * sc;
      c.save();
      c.beginPath(); c.roundRect(px + pad, py + pad, pw - pad * 2, ph - pad * 2, 16 * sc); c.clip();
      // Cover-fit design into phone screen
      const sw = pw - pad * 2, sh = ph - pad * 2;
      const r = Math.max(sw / design.width, sh / design.height);
      const dw = design.width * r, dh = design.height * r;
      c.drawImage(design, px + pad + (sw - dw) / 2, py + pad + (sh - dh) / 2, dw, dh);
      c.restore();
      // Dynamic Island notch
      c.fillStyle = '#05070B';
      c.beginPath(); c.roundRect(w / 2 - 18 * sc, py + 12 * sc, 36 * sc, 8 * sc, 4 * sc); c.fill();
    } else if (v45MockType === 'laptop') {
      const lw = 286 * sc, lh = 178 * sc;
      const lx = (w - lw) / 2, ly = (h - lh) / 2 - 10 * sc;
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 26 * sc; c.shadowOffsetY = 14 * sc;
      c.fillStyle = '#111827';
      c.beginPath(); c.roundRect(lx, ly, lw, lh, [12 * sc, 12 * sc, 4 * sc, 4 * sc]); c.fill();
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 1.5 * sc; c.stroke();
      const pad = 9 * sc;
      c.save();
      c.beginPath(); c.roundRect(lx + pad, ly + pad, lw - pad * 2, lh - pad * 2, 4 * sc); c.clip();
      const sw = lw - pad * 2, sh = lh - pad * 2;
      const r = Math.max(sw / design.width, sh / design.height);
      const dw = design.width * r, dh = design.height * r;
      c.drawImage(design, lx + pad + (sw - dw) / 2, ly + pad + (sh - dh) / 2, dw, dh);
      c.restore();
      // Metallic base deck
      const bw = 340 * sc, bh = 12 * sc;
      const bx = (w - bw) / 2, by = ly + lh;
      const baseG = c.createLinearGradient(bx, by, bx + bw, by);
      baseG.addColorStop(0, '#475569'); baseG.addColorStop(0.5, '#CBD5E1'); baseG.addColorStop(1, '#475569');
      c.fillStyle = baseG;
      c.beginPath(); c.roundRect(bx, by, bw, bh, [2 * sc, 2 * sc, 10 * sc, 10 * sc]); c.fill();
    } else if (v45MockType === 'frame') {
      const fw = 200 * sc, fh = 226 * sc;
      const fx = (w - fw) / 2, fy = (h - fh) / 2;
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 30 * sc; c.shadowOffsetY = 16 * sc;
      c.fillStyle = '#18181B';
      c.fillRect(fx, fy, fw, fh);
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.strokeStyle = '#3F3F46'; c.lineWidth = 4 * sc; c.strokeRect(fx, fy, fw, fh);
      // White gallery mat
      const m = 16 * sc;
      c.fillStyle = '#F8FAFC';
      c.fillRect(fx + 8 * sc, fy + 8 * sc, fw - 16 * sc, fh - 16 * sc);
      const sw = fw - m * 2, sh = fh - m * 2;
      c.save(); c.beginPath(); c.rect(fx + m, fy + m, sw, sh); c.clip();
      const r = Math.max(sw / design.width, sh / design.height);
      const dw = design.width * r, dh = design.height * r;
      c.drawImage(design, fx + m + (sw - dw) / 2, fy + m + (sh - dh) / 2, dw, dh);
      c.restore();
    } else {
      // 3D tilted floating glass card
      const cw = 240 * sc, ch = 172 * sc;
      c.translate(w / 2, h / 2);
      c.rotate(-0.08);
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 32 * sc; c.shadowOffsetY = 18 * sc;
      c.fillStyle = '#0F172A';
      c.beginPath(); c.roundRect(-cw / 2, -ch / 2, cw, ch, 16 * sc); c.fill();
      c.shadowBlur = 0; c.shadowOffsetY = 0;
      c.save();
      c.beginPath(); c.roundRect(-cw / 2, -ch / 2, cw, ch, 16 * sc); c.clip();
      const r = Math.max(cw / design.width, ch / design.height);
      const dw = design.width * r, dh = design.height * r;
      c.drawImage(design, -dw / 2, -dh / 2, dw, dh);
      // Glossy diagonal sheen
      const sheen = c.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
      sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
      sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
      c.fillStyle = sheen; c.fillRect(-cw / 2, -ch / 2, cw, ch);
      c.restore();
      c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 1.8 * sc;
      c.beginPath(); c.roundRect(-cw / 2, -ch / 2, cw, ch, 16 * sc); c.stroke();
    }
    c.restore();
  }
  function v45RenderMockup() {
    const pv = document.getElementById('v45MockupPreview');
    if (pv) v45DrawMockupToCanvas(pv);
  }
  document.getElementById('v45CloseMockup')?.addEventListener('click', () => v40HideModal('v45MockupModal'));
  document.querySelectorAll('#v45MockupTypes .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v45MockupTypes .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    v45MockType = b.dataset.mock;
    v45RenderMockup();
  }));
  ['v45MockBg1', 'v45MockBg2'].forEach(id => document.getElementById(id)?.addEventListener('input', v45RenderMockup));
  document.getElementById('v45MockExport')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 1760; off.height = 1120;
    v45DrawMockupToCanvas(off);
    const a = document.createElement('a');
    a.href = off.toDataURL('image/png');
    a.download = `numotix-mockup-${v45MockType}.png`;
    a.click();
    showToast(state.lang === 'ar' ? 'تم تحميل الموك اب بدقة عالية' : 'HD Mockup downloaded');
  });
  document.getElementById('v45MockAddLayer')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 1320; off.height = 840;
    v45DrawMockupToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), `Mockup (${v45MockType})`, off.width, off.height);
    v40HideModal('v45MockupModal');
  });

  // --- 2. PROMO & BRAND BADGE STUDIO ---
  let v45BadgeShape = 'pill';
  function v45DrawBadgeToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    const mainTxt = (document.getElementById('v45BadgeMain')?.value || '50% OFF').trim();
    const subTxt = (document.getElementById('v45BadgeSub')?.value || '').trim();
    const c1 = document.getElementById('v45BadgeC1')?.value || '#00D4FF';
    const c2 = document.getElementById('v45BadgeC2')?.value || '#05101A';
    const sc = w / 320;
    c.save();
    if (v45BadgeShape === 'pill') {
      const pw = 260 * sc, ph = 84 * sc;
      const px = (w - pw) / 2, py = (h - ph) / 2;
      c.shadowColor = c1; c.shadowBlur = 18 * sc;
      c.fillStyle = c1;
      c.beginPath(); c.roundRect(px, py, pw, ph, 42 * sc); c.fill();
      c.shadowBlur = 0;
      c.fillStyle = c2;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 ${Math.round(30 * sc)}px Inter, Cairo, sans-serif`;
      c.fillText(mainTxt, w / 2, subTxt ? h / 2 - 9 * sc : h / 2);
      if (subTxt) {
        c.font = `700 ${Math.round(12 * sc)}px Inter, Cairo, sans-serif`;
        c.fillText(subTxt, w / 2, h / 2 + 19 * sc);
      }
    } else if (v45BadgeShape === 'star') {
      const cx = w / 2, cy = h / 2, spikes = 16;
      const outerR = 76 * sc, innerR = 62 * sc;
      c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 14 * sc;
      c.fillStyle = c1;
      c.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / spikes;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.closePath(); c.fill();
      c.shadowBlur = 0;
      c.strokeStyle = c2; c.lineWidth = 2 * sc;
      c.beginPath(); c.arc(cx, cy, innerR - 6 * sc, 0, Math.PI * 2); c.stroke();
      c.fillStyle = c2;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 ${Math.round(25 * sc)}px Inter, Cairo, sans-serif`;
      c.fillText(mainTxt, cx, subTxt ? cy - 8 * sc : cy);
      if (subTxt) {
        c.font = `800 ${Math.round(11 * sc)}px Inter, Cairo, sans-serif`;
        c.fillText(subTxt, cx, cy + 18 * sc);
      }
    } else if (v45BadgeShape === 'ribbon') {
      const rw = 264 * sc, rh = 68 * sc, rx = (w - rw) / 2, ry = (h - rh) / 2;
      c.fillStyle = c1;
      c.beginPath();
      c.moveTo(rx, ry); c.lineTo(rx + rw, ry); c.lineTo(rx + rw - 16 * sc, ry + rh / 2);
      c.lineTo(rx + rw, ry + rh); c.lineTo(rx, ry + rh); c.lineTo(rx + 16 * sc, ry + rh / 2);
      c.closePath(); c.fill();
      c.fillStyle = c2;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 ${Math.round(24 * sc)}px Inter, Cairo, sans-serif`;
      c.fillText(mainTxt, w / 2, subTxt ? h / 2 - 8 * sc : h / 2);
      if (subTxt) {
        c.font = `700 ${Math.round(11 * sc)}px Inter, Cairo, sans-serif`;
        c.fillText(subTxt, w / 2, h / 2 + 16 * sc);
      }
    } else {
      const gw = 264 * sc, gh = 92 * sc, gx = (w - gw) / 2, gy = (h - gh) / 2;
      c.fillStyle = 'rgba(15,23,42,0.78)';
      c.beginPath(); c.roundRect(gx, gy, gw, gh, 18 * sc); c.fill();
      c.strokeStyle = c1; c.lineWidth = 2.5 * sc; c.stroke();
      c.fillStyle = c1;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `900 ${Math.round(26 * sc)}px Inter, Cairo, sans-serif`;
      c.fillText(mainTxt, w / 2, subTxt ? h / 2 - 10 * sc : h / 2);
      if (subTxt) {
        c.fillStyle = '#F8FAFC';
        c.font = `600 ${Math.round(12 * sc)}px Inter, Cairo, sans-serif`;
        c.fillText(subTxt, w / 2, h / 2 + 18 * sc);
      }
    }
    c.restore();
  }
  function v45RenderBadge() {
    const pv = document.getElementById('v45BadgePreview');
    if (pv) v45DrawBadgeToCanvas(pv);
  }
  document.getElementById('v45CloseBadge')?.addEventListener('click', () => v40HideModal('v45BadgeModal'));
  document.querySelectorAll('#v45BadgeShapes .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v45BadgeShapes .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    v45BadgeShape = b.dataset.shape;
    v45RenderBadge();
  }));
  ['v45BadgeMain', 'v45BadgeSub', 'v45BadgeC1', 'v45BadgeC2'].forEach(id => document.getElementById(id)?.addEventListener('input', v45RenderBadge));
  document.getElementById('v45BadgeAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 960; off.height = 540;
    v45DrawBadgeToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), 'Promo Badge', off.width, off.height);
    v40HideModal('v45BadgeModal');
  });

  // --- 3. SMART COLOR PALETTE & HARMONIES ---
  let v45CurrentPalette = ['#00D4FF', '#3B82F6', '#6366F1', '#0F172A', '#F8FAFC'];
  function v45HexToHsl(hex) {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s * 100, l * 100];
  }
  function v45HslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const a = s * Math.min(l, 1 - l);
      const col = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(255 * col).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
  }
  function v45ExtractCanvasPalette() {
    const tmp = document.createElement('canvas');
    tmp.width = 48; tmp.height = 48;
    const tc = tmp.getContext('2d');
    drawSceneToContext(tc, 48, 48, false);
    const d = tc.getImageData(0, 0, 48, 48).data;
    const buckets = new Map();
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) continue;
      const qr = (d[i] >> 4) << 4, qg = (d[i + 1] >> 4) << 4, qb = (d[i + 2] >> 4) << 4;
      const hex = '#' + [qr, qg, qb].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      buckets.set(hex, (buckets.get(hex) || 0) + 1);
    }
    const sorted = [...buckets.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]);
    const out = sorted.slice(0, 5);
    while (out.length < 5) out.push('#00D4FF');
    return out;
  }
  function v45RenderPalette() {
    const seed = document.getElementById('v45PalSeed')?.value || '#00D4FF';
    const mode = document.getElementById('v45PalMode')?.value || 'analogous';
    const [h, s, l] = v45HexToHsl(seed);
    if (mode === 'extract') v45CurrentPalette = v45ExtractCanvasPalette();
    else if (mode === 'analogous') v45CurrentPalette = [v45HslToHex(h - 32, s, l), v45HslToHex(h - 16, s, l), seed.toUpperCase(), v45HslToHex(h + 18, s, l), v45HslToHex(h + 36, s, Math.max(18, l - 16))];
    else if (mode === 'complementary') v45CurrentPalette = [v45HslToHex(h, s, Math.max(14, l - 26)), seed.toUpperCase(), v45HslToHex(h, Math.max(15, s - 25), Math.min(92, l + 24)), v45HslToHex(h + 180, s, l), v45HslToHex(h + 180, s, Math.max(16, l - 22))];
    else if (mode === 'triadic') v45CurrentPalette = [seed.toUpperCase(), v45HslToHex(h + 120, s, l), v45HslToHex(h + 240, s, l), v45HslToHex(h, s * 0.4, 14), v45HslToHex(h, s * 0.25, 94)];
    else v45CurrentPalette = [v45HslToHex(h, s, 12), v45HslToHex(h, s, 28), seed.toUpperCase(), v45HslToHex(h, Math.max(15, s - 15), 72), v45HslToHex(h, Math.max(10, s - 30), 92)];

    const host = document.getElementById('v45PalSwatches');
    if (!host) return;
    host.innerHTML = '';
    v45CurrentPalette.forEach(hex => {
      const card = document.createElement('div');
      card.className = 'v45-swatch-card';
      card.innerHTML = `<div class="v45-swatch-fill" style="background:${hex}" title="Copy ${hex}"></div><div class="v45-swatch-hex">${hex}</div><div class="v45-swatch-acts"><button data-act="bg">BG</button><button data-act="fill">Layer</button></div>`;
      card.querySelector('.v45-swatch-fill').addEventListener('click', () => {
        try { navigator.clipboard?.writeText(hex); } catch {}
        showToast(`Copied ${hex}`);
      });
      card.querySelector('[data-act="bg"]').addEventListener('click', () => {
        state.canvas.bgType = 'solid'; state.canvas.bgColor = hex; pushHistory(); renderAll();
        showToast(state.lang === 'ar' ? `تم تطبيق ${hex} كخلفية` : `Canvas BG set to ${hex}`);
      });
      card.querySelector('[data-act="fill"]').addEventListener('click', () => {
        const sel = getSelectedLayer();
        if (!sel) { showToast(state.lang === 'ar' ? 'حدد عنصرًا أولاً' : 'Select a layer first'); return; }
        if ('fill' in sel) sel.fill = hex;
        if ('color' in sel) sel.color = hex;
        pushHistory(); renderAll();
        showToast(state.lang === 'ar' ? `تم تلوين العنصر بـ ${hex}` : `Layer color set to ${hex}`);
      });
      host.appendChild(card);
    });
  }
  document.getElementById('v45ClosePalette')?.addEventListener('click', () => v40HideModal('v45PaletteModal'));
  document.getElementById('v45PalSeed')?.addEventListener('input', v45RenderPalette);
  document.getElementById('v45PalMode')?.addEventListener('change', v45RenderPalette);
  document.getElementById('v45PalApplyGrad')?.addEventListener('click', () => {
    state.canvas.bgType = 'gradient';
    state.canvas.bgColor = v45CurrentPalette[0] || '#070B14';
    state.canvas.bgColor2 = v45CurrentPalette[2] || '#00D4FF';
    state.canvas.bgAngle = 135;
    pushHistory(); renderAll(); v40HideModal('v45PaletteModal');
    showToast(state.lang === 'ar' ? 'تم تطبيق تدرج اللوحة كخلفية' : 'Palette gradient applied');
  });


  /* ============================================================================
     V5.0 COLLISION-FREE HUD SYNC + 3D TEXT FX + BOKEH LIGHTS + SMART RESIZER + HD EXPORT
  ============================================================================ */
  // Keep top-left Undo/Redo pill 100% collision-free whenever Tools strip opens or closes
  const v50AppShell = document.querySelector('.app-shell');
  function v50SyncToolsOffset() {
    if (!v50AppShell) return;
    document.body.classList.toggle('v50-tools-open', !v50AppShell.classList.contains('v20-hide-tools'));
  }
  v50SyncToolsOffset();
  if (v50AppShell && typeof MutationObserver !== 'undefined') {
    new MutationObserver(v50SyncToolsOffset).observe(v50AppShell, { attributes: true, attributeFilter: ['class'] });
  }

  ['v50TextFxModal', 'v50LightModal', 'v50ResizeModal', 'v50ExportModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { if (e.target === el) v40HideModal(id); });
  });

  // Hub Launchers
  document.getElementById('v50LaunchTextFx')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v50RenderTextFx(); v40ShowModal('v50TextFxModal');
  });
  document.getElementById('v50LaunchLight')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v50RenderLight(); v40ShowModal('v50LightModal');
  });
  document.getElementById('v50LaunchResize')?.addEventListener('click', () => {
    v40HideModal('v40HubModal');
    const cw = document.getElementById('v50CustomW'); if (cw) cw.value = state.canvas.width;
    const ch = document.getElementById('v50CustomH'); if (ch) ch.value = state.canvas.height;
    v40ShowModal('v50ResizeModal');
  });
  document.getElementById('v50LaunchExport')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v40ShowModal('v50ExportModal');
  });

  // --- 1. 3D, NEON & CURVED TYPOGRAPHY FX STUDIO ---
  let v50TextStyle = 'neon';
  function v50DrawTextFxToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    const txt = (document.getElementById('v50TextFxInput')?.value || 'NUMOTIX PRO').trim();
    const c1 = document.getElementById('v50TextFxC1')?.value || '#00D4FF';
    const c2 = document.getElementById('v50TextFxC2')?.value || '#4F46E5';
    const depth = Number(document.getElementById('v50TextFxDepth')?.value || 55) / 100;
    const sc = w / 420;
    const fontSize = Math.round(52 * sc);

    c.save();
    c.font = `900 ${fontSize}px Inter, Cairo, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';

    if (v50TextStyle === 'neon') {
      c.shadowColor = c1; c.shadowBlur = (26 + depth * 34) * sc;
      c.strokeStyle = c1; c.lineWidth = 4 * sc;
      c.strokeText(txt, w / 2, h / 2);
      c.shadowColor = c2; c.shadowBlur = (14 + depth * 20) * sc;
      c.fillStyle = '#FFFFFF';
      c.fillText(txt, w / 2, h / 2);
    } else if (v50TextStyle === 'gold3d') {
      const steps = Math.max(4, Math.round(14 * depth));
      for (let i = steps; i >= 1; i--) {
        c.fillStyle = i % 2 === 0 ? '#78350F' : '#92400E';
        c.fillText(txt, w / 2 + i * 1.1 * sc, h / 2 + i * 1.3 * sc);
      }
      const grad = c.createLinearGradient(0, h / 2 - fontSize / 2, 0, h / 2 + fontSize / 2);
      grad.addColorStop(0, '#FEF3C7'); grad.addColorStop(0.45, '#F59E0B'); grad.addColorStop(0.55, '#B45309'); grad.addColorStop(1, '#FDE68A');
      c.fillStyle = grad;
      c.fillText(txt, w / 2, h / 2);
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.2 * sc;
      c.strokeText(txt, w / 2, h / 2);
    } else if (v50TextStyle === 'shadow') {
      const steps = Math.max(6, Math.round(28 * depth));
      for (let i = steps; i >= 1; i--) {
        c.fillStyle = c2;
        c.globalAlpha = 0.08 + (1 - i / steps) * 0.4;
        c.fillText(txt, w / 2 + i * 1.2 * sc, h / 2 + i * 1.2 * sc);
      }
      c.globalAlpha = 1;
      c.fillStyle = c1;
      c.fillText(txt, w / 2, h / 2);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 2.2 * sc;
      c.strokeText(txt, w / 2, h / 2);
    } else {
      // Curved Arc Text
      const chars = Array.from(txt);
      const r = Math.max(110, 260 - depth * 140) * sc;
      const spread = Math.min(Math.PI * 0.85, (0.35 + depth * 0.75));
      const grad = c.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, c1); grad.addColorStop(1, c2);
      c.fillStyle = grad;
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 2 * sc;
      c.translate(w / 2, h / 2 + r * 0.78);
      const step = chars.length > 1 ? spread / (chars.length - 1) : 0;
      const start = -spread / 2;
      chars.forEach((ch, idx) => {
        c.save();
        c.rotate(start + idx * step);
        c.strokeText(ch, 0, -r);
        c.fillText(ch, 0, -r);
        c.restore();
      });
    }
    c.restore();
  }
  function v50RenderTextFx() {
    const pv = document.getElementById('v50TextFxPreview');
    if (pv) v50DrawTextFxToCanvas(pv);
  }
  document.getElementById('v50CloseTextFx')?.addEventListener('click', () => v40HideModal('v50TextFxModal'));
  document.querySelectorAll('#v50TextFxStyles .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v50TextFxStyles .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); v50TextStyle = b.dataset.tfx; v50RenderTextFx();
  }));
  ['v50TextFxInput', 'v50TextFxC1', 'v50TextFxC2'].forEach(id => document.getElementById(id)?.addEventListener('input', v50RenderTextFx));
  document.getElementById('v50TextFxDepth')?.addEventListener('input', (e) => {
    const lbl = document.getElementById('v50TextFxDepthVal');
    if (lbl) lbl.textContent = `${e.target.value}%`;
    v50RenderTextFx();
  });
  document.getElementById('v50TextFxAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 1260; off.height = 510;
    v50DrawTextFxToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), `Styled Text (${v50TextStyle})`, off.width, off.height);
    v40HideModal('v50TextFxModal');
  });

  // --- 2. BOKEH, LENS FLARE & LIGHT LEAKS ---
  let v50LightType = 'bokeh';
  let v50LightSeed = 42;
  function v50Rand(i) {
    const x = Math.sin(v50LightSeed * 12.9898 + i * 78.233) * 43758.5453;
    return x - Math.floor(x);
  }
  function v50DrawLightToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    const tint = document.getElementById('v50LightColor')?.value || '#00D4FF';
    const intensity = Number(document.getElementById('v50LightInt')?.value || 70) / 100;
    c.save();
    c.globalCompositeOperation = 'screen';

    if (v50LightType === 'bokeh') {
      const count = 26;
      for (let i = 0; i < count; i++) {
        const x = v50Rand(i * 3) * w;
        const y = v50Rand(i * 3 + 1) * h;
        const r = (12 + v50Rand(i * 3 + 2) * 44) * (w / 380);
        const g = c.createRadialGradient(x, y, r * 0.1, x, y, r);
        const col = i % 3 === 0 ? '#FDE68A' : (i % 3 === 1 ? '#F59E0B' : tint);
        g.addColorStop(0, col); g.addColorStop(0.7, col + '55'); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.globalAlpha = (0.25 + v50Rand(i + 99) * 0.5) * intensity;
        c.fillStyle = g;
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    } else if (v50LightType === 'flare') {
      const fx = w * (0.22 + v50Rand(1) * 0.56), fy = h * (0.25 + v50Rand(2) * 0.45);
      // Horizontal anamorphic streak
      const streak = c.createLinearGradient(0, fy, w, fy);
      streak.addColorStop(0, 'rgba(0,0,0,0)');
      streak.addColorStop(0.5, tint);
      streak.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 0.85 * intensity;
      c.fillStyle = streak;
      c.fillRect(0, fy - h * 0.035, w, h * 0.07);
      // Bright core orb
      const core = c.createRadialGradient(fx, fy, 0, fx, fy, Math.min(w, h) * 0.42);
      core.addColorStop(0, '#FFFFFF');
      core.addColorStop(0.25, tint);
      core.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = intensity;
      c.fillStyle = core;
      c.fillRect(0, 0, w, h);
    } else if (v50LightType === 'prism') {
      const cols = ['#F43F5E', '#F59E0B', '#00D4FF', '#8B5CF6'];
      cols.forEach((col, idx) => {
        const px = w * (0.12 + idx * 0.26), py = h * (0.2 + v50Rand(idx + 5) * 0.6);
        const r = Math.max(w, h) * 0.48;
        const g = c.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.globalAlpha = 0.55 * intensity;
        c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
    } else {
      // Sparkle Dust
      for (let i = 0; i < 65; i++) {
        const x = v50Rand(i * 5) * w, y = v50Rand(i * 5 + 1) * h;
        const sz = (1.5 + v50Rand(i * 5 + 2) * 5.5) * (w / 380);
        c.globalAlpha = (0.35 + v50Rand(i + 17) * 0.65) * intensity;
        c.fillStyle = i % 4 === 0 ? tint : '#FFFFFF';
        c.beginPath(); c.arc(x, y, sz, 0, Math.PI * 2); c.fill();
        if (i % 7 === 0) {
          c.strokeStyle = '#FFFFFF'; c.lineWidth = Math.max(1, sz * 0.35);
          c.beginPath();
          c.moveTo(x - sz * 3, y); c.lineTo(x + sz * 3, y);
          c.moveTo(x, y - sz * 3); c.lineTo(x, y + sz * 3);
          c.stroke();
        }
      }
    }
    c.restore();
  }
  function v50RenderLight() {
    const pv = document.getElementById('v50LightPreview');
    if (pv) v50DrawLightToCanvas(pv);
  }
  document.getElementById('v50CloseLight')?.addEventListener('click', () => v40HideModal('v50LightModal'));
  document.querySelectorAll('#v50LightTypes .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v50LightTypes .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); v50LightType = b.dataset.lfx; v50RenderLight();
  }));
  document.getElementById('v50LightColor')?.addEventListener('input', v50RenderLight);
  document.getElementById('v50LightInt')?.addEventListener('input', (e) => {
    const lbl = document.getElementById('v50LightIntVal');
    if (lbl) lbl.textContent = `${e.target.value}%`;
    v50RenderLight();
  });
  document.getElementById('v50LightShuffle')?.addEventListener('click', () => {
    v50LightSeed = Math.floor(Math.random() * 9999); v50RenderLight();
  });
  document.getElementById('v50LightAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = state.canvas.width; off.height = state.canvas.height;
    v50DrawLightToCanvas(off);
    const dataUrl = off.toDataURL('image/png');
    const assetId = registerImageAsset(dataUrl);
    const img = new Image();
    img.onload = () => {
      imageCache.set(dataUrl, img);
      const layer = {
        id: uid('img_v50light'), type: 'image', name: `Light FX (${v50LightType})`,
        assetId, origAssetId: assetId,
        x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 0.9,
        exposure: 0, brightness: 100, contrast: 100, saturation: 100,
        warmth: 0, hue: 0, blur: 0, vignette: 0, grain: 0, sharpen: 0,
        flipH: false, flipV: false, blendMode: 'screen', visible: true, locked: false
      };
      state.layers.push(layer); state.selectedId = layer.id;
      pushHistory(); renderAll(); v40HideModal('v50LightModal');
      showToast(state.lang === 'ar' ? 'تمت إضافة طبقة الإضاءة السينمائية' : 'Cinematic light overlay added');
    };
    img.src = dataUrl;
  });

  // --- 3. SMART CANVAS RESIZER (12 PRESETS + AUTO-FIT LAYERS) ---
  function v50ApplyCanvasResize(nw, nh) {
    nw = Math.max(120, Math.min(4096, Math.round(Number(nw) || 1080)));
    nh = Math.max(120, Math.min(4096, Math.round(Number(nh) || 1080)));
    const ow = state.canvas.width, oh = state.canvas.height;
    const autoFit = document.getElementById('v50ResizeAutoFit')?.checked ?? true;
    state.canvas.width = nw; state.canvas.height = nh;
    canvasEl.width = nw; canvasEl.height = nh;
    if (autoFit && ow > 0 && oh > 0) {
      const sc = Math.min(nw / ow, nh / oh);
      state.layers.forEach(l => {
        if (l.type === 'adjustment') return;
        l.x = Math.round((l.x / ow) * nw);
        l.y = Math.round((l.y / oh) * nh);
        l.w = Math.max(24, Math.round(l.w * sc));
        l.h = Math.max(20, Math.round(l.h * sc));
        if (l.type === 'text' && l.fontSize) l.fontSize = Math.max(12, Math.round(l.fontSize * sc));
      });
    }
    fitCanvasToViewport();
    pushHistory(); renderAll();
    v40HideModal('v50ResizeModal');
    showToast(`${state.lang === 'ar' ? 'تم تغيير المقاس إلى' : 'Resized to'} ${nw} × ${nh} px`);
  }
  document.getElementById('v50CloseResize')?.addEventListener('click', () => v40HideModal('v50ResizeModal'));
  document.querySelectorAll('#v50SizeGrid .v50-size-btn').forEach(b => b.addEventListener('click', () => {
    v50ApplyCanvasResize(b.dataset.w, b.dataset.h);
  }));
  document.getElementById('v50ApplyCustomSize')?.addEventListener('click', () => {
    v50ApplyCanvasResize(document.getElementById('v50CustomW')?.value, document.getElementById('v50CustomH')?.value);
  });

  // --- 4. INSTANT HD RETINA EXPORT & CLIPBOARD ---
  document.getElementById('v50CloseExport')?.addEventListener('click', () => v40HideModal('v50ExportModal'));
  document.getElementById('v50ExpQual')?.addEventListener('input', (e) => {
    const lbl = document.getElementById('v50ExpQualVal');
    if (lbl) lbl.textContent = `${e.target.value}%`;
  });
  function v50BuildExportCanvas() {
    const sc = Number(document.getElementById('v50ExpScale')?.value || 2);
    const off = document.createElement('canvas');
    off.width = Math.round(state.canvas.width * sc);
    off.height = Math.round(state.canvas.height * sc);
    const oc = off.getContext('2d');
    oc.scale(sc, sc);
    drawSceneToContext(oc, state.canvas.width, state.canvas.height, false);
    return off;
  }
  document.getElementById('v50ExpDownload')?.addEventListener('click', () => {
    const fmt = document.getElementById('v50ExpFmt')?.value || 'image/png';
    const qual = Number(document.getElementById('v50ExpQual')?.value || 94) / 100;
    const ext = fmt === 'image/jpeg' ? 'jpg' : (fmt === 'image/webp' ? 'webp' : 'png');
    const off = v50BuildExportCanvas();
    const a = document.createElement('a');
    a.href = off.toDataURL(fmt, qual);
    a.download = `numotix-studio-hd.${ext}`;
    a.click();
    v40HideModal('v50ExportModal');
    showToast(state.lang === 'ar' ? `تم حفظ التصميم بدقة ${off.width}×${off.height}` : `Exported ${off.width}×${off.height} ${ext.toUpperCase()}`);
  });
  document.getElementById('v50ExpCopy')?.addEventListener('click', () => {
    const off = v50BuildExportCanvas();
    off.toBlob(async (blob) => {
      try {
        if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          showToast(state.lang === 'ar' ? 'تم نسخ الصورة إلى الحافظة!' : 'Image copied to clipboard!');
          v40HideModal('v50ExportModal');
          return;
        }
      } catch {}
      showToast(state.lang === 'ar' ? 'استخدم زر التحميل لحفظ الصورة' : 'Use Download to save image');
    }, 'image/png');
  });


  /* ============================================================================
     V5.5 PRO QR DESIGNER + INSTANT AD TEMPLATES + POLAROID FRAMES + AUTO-ENHANCE
  ============================================================================ */
  ['v55QrModal', 'v55QuoteModal', 'v55FrameModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { if (e.target === el) v40HideModal(id); });
  });

  document.getElementById('v55LaunchQr')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v55RenderQr(); v40ShowModal('v55QrModal');
  });
  document.getElementById('v55LaunchQuote')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v40ShowModal('v55QuoteModal');
  });
  document.getElementById('v55LaunchFrame')?.addEventListener('click', () => {
    v40HideModal('v40HubModal'); v55RenderFrame(); v40ShowModal('v55FrameModal');
  });
  document.getElementById('v55LaunchAutoEnh')?.addEventListener('click', () => {
    v40HideModal('v40HubModal');
    const imgLayer = v40GetTargetImageLayer();
    if (!imgLayer) {
      showToast(state.lang === 'ar' ? 'ارفع أو حدد صورة أولاً للتحسين التلقائي' : 'Select or upload a photo first');
      return;
    }
    imgLayer.exposure = 6;
    imgLayer.brightness = 104;
    imgLayer.contrast = 114;
    imgLayer.saturation = 116;
    imgLayer.sharpen = 18;
    pushHistory(); renderAll();
    showToast(state.lang === 'ar' ? 'تم تحسين ألوان وتباين الصورة تلقائيًا!' : 'Photo auto-enhanced!');
  });

  // --- 1. PRO STYLED QR CODE DESIGNER ---
  function v55DrawQrToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const text = (document.getElementById('v55QrText')?.value || 'https://numotix.numotix-759.workers.dev/').trim();
    const fg = document.getElementById('v55QrFg')?.value || '#0F172A';
    const bg = document.getElementById('v55QrBg')?.value || '#FFFFFF';
    const dots = document.getElementById('v55QrDots')?.checked ?? true;

    c.clearRect(0, 0, w, h);
    c.fillStyle = bg;
    c.beginPath(); c.roundRect(0, 0, w, h, w * 0.08); c.fill();

    if (typeof qrcode !== 'function') {
      c.fillStyle = fg; c.font = '700 13px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('QR engine loading...', w / 2, h / 2);
      return;
    }
    try {
      const qr = qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      const count = qr.getModuleCount();
      const pad = w * 0.1;
      const cell = (w - pad * 2) / count;
      c.fillStyle = fg;
      for (let r = 0; r < count; r++) {
        for (let col = 0; col < count; col++) {
          if (!qr.isDark(r, col)) continue;
          const x = pad + col * cell, y = pad + r * cell;
          if (dots) {
            c.beginPath();
            c.roundRect(x + cell * 0.08, y + cell * 0.08, cell * 0.84, cell * 0.84, cell * 0.36);
            c.fill();
          } else {
            c.fillRect(x, y, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
    } catch {
      c.fillStyle = fg; c.font = '600 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('Text too long for QR', w / 2, h / 2);
    }
  }
  function v55RenderQr() {
    const pv = document.getElementById('v55QrPreview');
    if (pv) v55DrawQrToCanvas(pv);
  }
  document.getElementById('v55CloseQr')?.addEventListener('click', () => v40HideModal('v55QrModal'));
  ['v55QrText', 'v55QrFg', 'v55QrBg', 'v55QrDots'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', v55RenderQr);
  });
  document.getElementById('v55QrAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = 640; off.height = 640;
    v55DrawQrToCanvas(off);
    v40AddGeneratedImageLayer(off.toDataURL('image/png'), 'Styled QR Code', off.width, off.height);
    v40HideModal('v55QrModal');
  });

  // --- 2. INSTANT EDITABLE AD & SOCIAL TEMPLATES ---
  let v55TplType = 'launch';
  const V55_TPL_DEFAULTS = {
    launch: { title: 'NEXT-GEN DESIGN', sub: 'Built for creators — 100% private & instant', cta: 'START NOW', accent: '#00D4FF', bg1: '#050814', bg2: '#0F172A' },
    sale: { title: 'FLASH SALE 50%', sub: 'Limited 48-hour studio launch offer', cta: 'SHOP TODAY', accent: '#F43F5E', bg1: '#180510', bg2: '#2B0A1E' },
    quote: { title: 'SIMPLICITY IS POWER.', sub: 'Design with clarity, precision, and intent.', cta: 'NUMOTIX STUDIO', accent: '#F59E0B', bg1: '#0C0A09', bg2: '#1C1917' },
    arabic: { title: 'صمّم بذكاء واحترافية', sub: 'استوديو متكامل مجاني يعمل مباشرة على جهازك', cta: 'ابدأ الآن', accent: '#00D4FF', bg1: '#060B16', bg2: '#0F1E34' }
  };
  document.getElementById('v55CloseQuote')?.addEventListener('click', () => v40HideModal('v55QuoteModal'));
  document.querySelectorAll('#v55TplGrid .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v55TplGrid .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    v55TplType = b.dataset.tpl;
    const d = V55_TPL_DEFAULTS[v55TplType];
    if (d) {
      document.getElementById('v55TplTitle').value = d.title;
      document.getElementById('v55TplSub').value = d.sub;
      document.getElementById('v55TplCta').value = d.cta;
      document.getElementById('v55TplAccent').value = d.accent;
    }
  }));
  document.getElementById('v55TplApply')?.addEventListener('click', () => {
    const d = V55_TPL_DEFAULTS[v55TplType] || V55_TPL_DEFAULTS.launch;
    const title = document.getElementById('v55TplTitle')?.value || d.title;
    const sub = document.getElementById('v55TplSub')?.value || d.sub;
    const cta = document.getElementById('v55TplCta')?.value || d.cta;
    const accent = document.getElementById('v55TplAccent')?.value || d.accent;
    const W = state.canvas.width, H = state.canvas.height;
    state.canvas.bgType = 'gradient';
    state.canvas.bgColor = d.bg1; state.canvas.bgColor2 = d.bg2; state.canvas.bgAngle = 145;
    state.layers = [
      {
        id: uid('shp'), type: 'shape', shape: 'circle', name: 'Ambient Glow',
        x: Math.round(W * 0.5), y: Math.round(H * 0.45), w: Math.round(W * 0.62), h: Math.round(W * 0.62),
        fill: accent, stroke: 'transparent', strokeWidth: 0, radius: 0, rotation: 0, opacity: 0.14,
        blendMode: 'screen', visible: true, locked: false
      },
      {
        id: uid('txt'), type: 'text', name: 'Headline', text: title,
        x: Math.round(W * 0.5), y: Math.round(H * 0.42), w: Math.round(W * 0.84), h: Math.round(H * 0.18),
        fontSize: Math.round(W * 0.082), fontFamily: v55TplType === 'arabic' ? 'Cairo' : 'Inter', fontWeight: '900',
        color: '#FFFFFF', align: 'center', lineHeight: 1.15, letterSpacing: 0, rotation: 0, opacity: 1,
        shadow: true, blendMode: 'source-over', visible: true, locked: false
      },
      {
        id: uid('txt'), type: 'text', name: 'Subtitle', text: sub,
        x: Math.round(W * 0.5), y: Math.round(H * 0.58), w: Math.round(W * 0.78), h: Math.round(H * 0.1),
        fontSize: Math.round(W * 0.032), fontFamily: v55TplType === 'arabic' ? 'Cairo' : 'Inter', fontWeight: '500',
        color: '#CBD5E1', align: 'center', lineHeight: 1.4, letterSpacing: 0, rotation: 0, opacity: 0.92,
        shadow: false, blendMode: 'source-over', visible: true, locked: false
      },
      {
        id: uid('shp'), type: 'shape', shape: 'rect', name: 'CTA Button BG',
        x: Math.round(W * 0.5), y: Math.round(H * 0.74), w: Math.round(W * 0.34), h: Math.round(H * 0.08),
        fill: accent, stroke: 'transparent', strokeWidth: 0, radius: 999, rotation: 0, opacity: 1,
        blendMode: 'source-over', visible: true, locked: false
      },
      {
        id: uid('txt'), type: 'text', name: 'CTA Label', text: cta,
        x: Math.round(W * 0.5), y: Math.round(H * 0.74), w: Math.round(W * 0.32), h: Math.round(H * 0.06),
        fontSize: Math.round(W * 0.028), fontFamily: v55TplType === 'arabic' ? 'Cairo' : 'Inter', fontWeight: '800',
        color: '#061018', align: 'center', lineHeight: 1.1, letterSpacing: 1, rotation: 0, opacity: 1,
        shadow: false, blendMode: 'source-over', visible: true, locked: false
      }
    ];
    state.selectedId = state.layers[1].id;
    pushHistory(); renderAll(); v40HideModal('v55QuoteModal');
    showToast(state.lang === 'ar' ? 'تم بناء القالب القابل للتعديل بنجاح' : 'Editable template created');
  });

  // --- 3. POLAROID & ARTISTIC FRAMES STUDIO ---
  let v55FrameType = 'polaroid';
  function v55DrawFrameToCanvas(cv) {
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const cap = (document.getElementById('v55FrameCaption')?.value || 'NUMOTIX STUDIO').trim();
    const sc = w / 280;
    c.clearRect(0, 0, w, h);
    c.save();
    if (v55FrameType === 'polaroid') {
      const p = 18 * sc, bot = 54 * sc;
      c.fillStyle = '#F8FAFC';
      c.fillRect(0, 0, w, p);
      c.fillRect(0, 0, p, h);
      c.fillRect(w - p, 0, p, h);
      c.fillRect(0, h - bot, w, bot);
      c.strokeStyle = 'rgba(15,23,42,0.16)'; c.lineWidth = 2 * sc;
      c.strokeRect(p, p, w - p * 2, h - p - bot);
      if (cap) {
        c.fillStyle = '#1E293B';
        c.font = `700 ${Math.round(14 * sc)}px Playfair Display, Cairo, serif`;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(cap, w / 2, h - bot / 2);
      }
    } else if (v55FrameType === 'film') {
      const bar = 24 * sc;
      c.fillStyle = '#09090B';
      c.fillRect(0, 0, w, bar);
      c.fillRect(0, h - bar, w, bar);
      c.fillRect(0, 0, 8 * sc, h);
      c.fillRect(w - 8 * sc, 0, 8 * sc, h);
      c.fillStyle = '#F8FAFC';
      for (let x = 14 * sc; x < w - 14 * sc; x += 24 * sc) {
        c.beginPath(); c.roundRect(x, 6 * sc, 12 * sc, 12 * sc, 2.5 * sc); c.fill();
        c.beginPath(); c.roundRect(x, h - 18 * sc, 12 * sc, 12 * sc, 2.5 * sc); c.fill();
      }
    } else if (v55FrameType === 'gallery') {
      const m = 24 * sc;
      c.fillStyle = '#FFFFFF';
      c.fillRect(0, 0, w, m); c.fillRect(0, h - m, w, m);
      c.fillRect(0, 0, m, h); c.fillRect(w - m, 0, m, h);
      c.strokeStyle = '#0F172A'; c.lineWidth = 5 * sc;
      c.strokeRect(2.5 * sc, 2.5 * sc, w - 5 * sc, h - 5 * sc);
      c.strokeStyle = '#94A3B8'; c.lineWidth = 1.5 * sc;
      c.strokeRect(m, m, w - m * 2, h - m * 2);
    } else {
      c.shadowColor = '#00D4FF'; c.shadowBlur = 18 * sc;
      c.strokeStyle = '#00D4FF'; c.lineWidth = 6 * sc;
      c.strokeRect(10 * sc, 10 * sc, w - 20 * sc, h - 20 * sc);
      c.shadowBlur = 0;
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.5 * sc;
      c.strokeRect(18 * sc, 18 * sc, w - 36 * sc, h - 36 * sc);
    }
    c.restore();
  }
  function v55RenderFrame() {
    const pv = document.getElementById('v55FramePreview');
    if (pv) v55DrawFrameToCanvas(pv);
  }
  document.getElementById('v55CloseFrame')?.addEventListener('click', () => v40HideModal('v55FrameModal'));
  document.querySelectorAll('#v55FrameTypes .v40-preset-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('#v55FrameTypes .v40-preset-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); v55FrameType = b.dataset.fr; v55RenderFrame();
  }));
  document.getElementById('v55FrameCaption')?.addEventListener('input', v55RenderFrame);
  document.getElementById('v55FrameAdd')?.addEventListener('click', () => {
    const off = document.createElement('canvas');
    off.width = state.canvas.width; off.height = state.canvas.height;
    v55DrawFrameToCanvas(off);
    const dataUrl = off.toDataURL('image/png');
    const assetId = registerImageAsset(dataUrl);
    const img = new Image();
    img.onload = () => {
      imageCache.set(dataUrl, img);
      const layer = {
        id: uid('img_v55frame'), type: 'image', name: `Frame (${v55FrameType})`,
        assetId, origAssetId: assetId,
        x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1,
        exposure: 0, brightness: 100, contrast: 100, saturation: 100,
        warmth: 0, hue: 0, blur: 0, vignette: 0, grain: 0, sharpen: 0,
        flipH: false, flipV: false, blendMode: 'source-over', visible: true, locked: false
      };
      state.layers.push(layer); state.selectedId = layer.id;
      pushHistory(); renderAll(); v40HideModal('v55FrameModal');
      showToast(state.lang === 'ar' ? 'تمت إضافة الإطار الفني بنجاح' : 'Artistic frame added');
    };
    img.src = dataUrl;
  });

})();
