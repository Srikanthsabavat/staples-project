const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..', '..')
const migrationMap = require(path.join(root, 'src', 'icons', 'migration-map.json'))
const manifest = require(path.join(root, 'src', 'styles', 'icons', 'manifest.json'))
const outputPath = path.join(root, 'src', 'stories', 'iconCatalogMetadata.json')
const check = process.argv.includes('--check')

const keywordOverrides = {
  '1099': ['price', 'pricing', 'cost', 'money', 'dollar', '$10.99'],
  quote: ['quotation marks', 'quotes', 'quotation', 'punctuation', 'testimonial'],
  closure: ['bag', 'sack', 'pouch', 'drawstring', 'container'],
  close: ['close', 'dismiss', 'remove', 'cancel', 'x', 'cross', 'x mark'],
  'mini-close': ['close', 'dismiss', 'remove', 'cancel', 'x', 'cross', 'x mark'],
  relax: ['bathtub', 'bath', 'spa', 'rest', 'wellness'],
  powerful: ['strength', 'power', 'hand', 'fist', 'grip', 'performance'],
  partnership: ['handshake', 'agreement', 'collaboration', 'business', 'teamwork'],
  '3d': ['three dimensional', 'rotate', 'model', 'product view', 'spin'],
  ecoid: ['eco id', 'sustainable', 'environment', 'green', 'leaf'],
  'logo-staple-only': ['staples', 'brand', 'mark', 'staple', 'identity'],
  'Staples Protection & Support': ['protection', 'support', 'coverage', 'warranty', 'service'],
  'ar-chair': ['augmented reality', 'chair', 'furniture', 'preview', 'room'],
  'more-top': ['overflow', 'menu', 'ellipsis', 'options', 'vertical'],
  duplex: ['double sided', 'two sided', 'printer', 'paper', 'copy'],
  trifold: ['brochure', 'folded', 'paper', 'print', 'marketing'],
  'spangled-star': ['sparkle', 'sparkles', 'star', 'shine', 'celebration'],
  'sourcing-specialist': ['expert', 'procurement', 'advisor', 'shield', 'search', 'magnifying glass'],
  'positive-filled': ['success', 'approved', 'check', 'complete', 'confirmation'],
  'info-bubble': ['information', 'help', 'message', 'tooltip', 'details'],
  'info-bubble-filled': ['information', 'help', 'message', 'tooltip', 'details'],
  'not-found': ['missing', 'error', 'empty', 'search', 'unavailable'],
  'no-image': ['placeholder', 'missing', 'photo', 'unavailable', 'empty'],
  ars: ['auto restock', 'subscription', 'repeat', 'delivery', 'reorder'],
  'ars-gray': ['auto restock', 'subscription', 'repeat', 'delivery', 'reorder'],
  'checkout-comments': ['checkout', 'comments', 'order notes', 'message', 'support'],
  lists: ['list', 'menu', 'items', 'tasks', 'rows'],
  'bar-graph': ['chart', 'analytics', 'data', 'statistics', 'report'],
  rewards: ['loyalty', 'points', 'benefit', 'trophy', 'award', 'star'],
  '3percentoff': ['discount', 'coupon', 'sale', 'savings', 'three percent', '3 percent', '3%'],
  '15percentoff': ['discount', 'coupon', 'sale', 'savings', 'fifteen percent', '15 percent', '15%'],
  fireworks: ['celebration', 'party', 'success', 'holiday', 'event'],
  sheets: ['paper', 'pages', 'quantity', 'ream', 'print'],
  reams: ['paper', 'sheets', 'quantity', 'package', 'print'],
  filters: ['filter', 'refine', 'search', 'sliders', 'adjust', 'options'],
  'weekly-ad': ['flyer', 'promotion', 'sale', 'deals', 'circular'],
  'no-orders': ['empty orders', 'purchase history', 'no purchases', 'shopping', 'empty state'],
  'sales-event': ['sale', 'promotion', 'discount', 'offer', 'price tag', 'dollar'],
  'mkt-returns': ['return', 'refund', 'exchange', 'order', 'send back'],
  acorn: ['autumn', 'nature', 'seed', 'oak', 'seasonal'],
  campfire: ['fire', 'outdoors', 'camping', 'warmth', 'seasonal'],
  popsicle: ['summer', 'treat', 'food', 'frozen', 'seasonal'],
  'xmas-tree': ['christmas', 'holiday', 'tree', 'winter', 'seasonal'],
  announcement: ['megaphone', 'news', 'alert', 'message', 'broadcast'],
  clockwise: ['rotate', 'refresh', 'redo', 'direction', 'turn'],
  'clockwise-thin': ['rotate', 'refresh', 'redo', 'direction', 'turn'],
  'counter-clockwise': ['rotate', 'undo', 'reverse', 'direction', 'turn'],
  'counter-clockwise-thin': ['rotate', 'undo', 'reverse', 'direction', 'turn'],
  cog: ['settings', 'gear', 'preferences', 'configure', 'options'],
  'cog-outline': ['settings', 'gear', 'preferences', 'configure', 'options'],
  'autorestock-logo-bottom': ['auto restock', 'subscription', 'repeat', 'delivery', 'reorder'],
  'autorestock-logo-top': ['auto restock', 'subscription', 'repeat', 'delivery', 'reorder'],
  ergonomic: ['comfort', 'posture', 'chair', 'wellness', 'workplace'],
  'recently-viewed': ['history', 'recent', 'products', 'clock', 'activity'],
  recline: ['chair', 'relax', 'seat', 'furniture', 'lean back'],
  visualize: ['preview', 'eye', 'design', 'display', 'imagine'],
  'round-corner': ['radius', 'rounded', 'shape', 'border', 'style'],
  'square-corner': ['square', 'shape', 'border', 'edge', 'style'],
  'single-side': ['simplex', 'printer', 'paper', 'one sided', 'copy'],
  'satisfaction-guaranteed': ['guarantee', 'promise', 'refund', 'assurance', 'quality'],
  'gpo-savings': ['group purchasing', 'discount', 'business', 'contract', 'savings'],
  'digital-products': ['software', 'download', 'online', 'service', 'technology'],
  deals: ['offers', 'savings', 'sale', 'discount', 'shopping'],
  services: ['support', 'solutions', 'business', 'help', 'offerings'],
  'pay-at-pickup': ['store pickup', 'payment', 'bopis', 'collect', 'checkout'],
  'backward-icon': ['previous', 'reverse', 'arrow', 'navigation', 'back'],
  premium: ['quality', 'featured', 'upgrade', 'star', 'recommended'],
  more: ['overflow', 'ellipsis', 'options', 'menu', 'additional'],
  scales: ['compare', 'comparison', 'versus', 'opposite arrows', 'left', 'right'],
  clear: ['reset', 'remove', 'close', 'erase', 'x'],
  bundler: ['bundle', 'products', 'package', 'combine', 'group'],
  'reams-alt': ['paper', 'sheets', 'quantity', 'package', 'print'],
  'sheets-alt': ['paper', 'pages', 'quantity', 'ream', 'print'],
  'tags-cash': ['price', 'sale', 'label', 'money', 'discount'],
  'mkt-bopis-1-hour': ['store pickup', 'one hour', '1 hour', 'bopis', 'fast', 'clock', 'time'],
  'mkt-bulk': ['bulk', 'quantity', 'wholesale', 'volume', 'savings'],
  'mkt-complete-selection': ['complete', 'selection', 'confirm', 'choice', 'check'],
  'mkt-monthly-deals': ['monthly', 'promotion', 'sale', 'savings', 'calendar', 'date'],
  'mkt-productivity': ['work', 'efficiency', 'performance', 'tasks', 'business'],
  'mkt-savings': ['discount', 'money', 'deal', 'price', 'promotion'],
  'move-to': ['transfer', 'relocate', 'organize', 'move', 'arrow', 'left'],
  'get-it-today': ['same day', 'pickup', 'delivery', 'fast', 'available', 'clock', 'time'],
  number: ['numeric', 'digit', 'count', 'badge', 'value'],
  'shipping-supplies': ['shipping', 'package', 'box', 'parcel', 'carton', 'supplies'],
  'business-card': ['business card', 'contact card', 'identification', 'id badge', 'name badge', 'profile'],
  'human-resources': ['human resources', 'hr', 'employee', 'people', 'workforce', 'global', 'person'],
  'outdoor-sign': ['outdoor sign', 'sidewalk sign', 'a-frame', 'signage', 'advertising', 'display'],
  'thumbs-down': ['thumbs down', 'dislike', 'disapprove', 'negative', 'rating', 'feedback'],
  'thumbs-down-selected': ['thumbs down', 'dislike', 'disapprove', 'negative', 'selected', 'feedback'],
  union: ['scheduled delivery', 'delivery frequency', 'subscription', 'repeat delivery', 'package', 'clock'],
  'computers-and-accessories': ['computer', 'accessories', 'technology', 'laptop', 'device', 'electronics'],
  'made-in-america': ['made in america', 'usa', 'united states', 'american', 'domestic', 'flag'],
  'all-the-right-products': ['products', 'selection', 'catalog', 'assortment', 'recommended'],
  // Use the visible shape and intended use when individual name tokens are ambiguous.
  'office-supplies-tool': ['scissors', 'cut', 'office supplies', 'stationery', 'tool'],
  'cleaning-supplies-tool': ['spray bottle', 'spray', 'cleaning', 'cleaner', 'janitorial', 'sanitation'],
  'cleaning-supplies': ['spray bottle', 'spray', 'cleaning', 'cleaner', 'janitorial', 'sanitation'],
  'chairs-furniture': ['office chair', 'chair', 'desk', 'furniture', 'workspace'],
  'food-breakroom': ['fork', 'spoon', 'cutlery', 'utensils', 'food', 'breakroom'],
  'food-and-breakroom': ['coffee', 'cup', 'drink', 'beverage', 'breakroom', 'food'],
  'print-services': ['print services', 'poster', 'paper roll', 'printing', 'marketing'],
  'facilities-maintenance': ['facilities', 'maintenance', 'wet floor', 'caution sign', 'cleaning', 'janitorial'],
  electronics: ['headphones', 'headphone', 'audio', 'sound', 'music', 'electronics'],
  consultant: ['headset', 'headphones', 'microphone', 'customer service', 'support', 'consultant'],
  experts: ['expert', 'specialist', 'advisor', 'person', 'star', 'professional'],
  'experts-default': ['headset', 'headphones', 'microphone', 'customer service', 'support', 'advisor'],
  'graphics-card': ['graphics card', 'gpu', 'video card', 'chip', 'computer', 'hardware'],
  'hard-drive': ['hard drive', 'hdd', 'disk', 'storage', 'computer', 'hardware'],
  'flash-drive': ['flash drive', 'usb', 'thumb drive', 'memory stick', 'storage', 'portable'],
  'operating-system': ['operating system', 'os', 'windows', 'software', 'computer'],
  'tech-services': ['tech services', 'computer', 'monitor', 'technical support', 'it support', 'repair'],
  'dollar-sign': ['dollar sign', 'dollar', 'money', 'price', 'payment', 'currency', 'cost'],
  'credit-card': ['credit card', 'debit card', 'payment', 'checkout', 'billing'],
  amex: ['american express', 'amex', 'credit card', 'payment', 'checkout'],
  'amex-cvv': ['american express', 'amex', 'cvv', 'cid', 'security code', 'card verification', 'four digit', '4 digit'],
  'visa-cvv': ['visa', 'cvv', 'cvc', 'security code', 'card verification', 'three digit', '3 digit'],
  'master-card': ['mastercard', 'master card', 'credit card', 'payment', 'checkout'],
  visa: ['visa', 'credit card', 'debit card', 'payment', 'checkout'],
  discover: ['discover', 'credit card', 'payment', 'checkout'],
  android: ['android', 'google play', 'play store', 'app', 'download', 'mobile'],
  apple: ['apple', 'ios', 'iphone', 'mac', 'brand', 'logo'],
  'app-store': ['app store', 'apple', 'ios', 'iphone', 'app', 'download'],
  'google-play': ['google play', 'play store', 'android', 'app', 'download', 'mobile'],
  instacart: ['instacart', 'grocery', 'groceries', 'carrot', 'delivery', 'shopping'],
  twitter: ['twitter', 'x', 'social media', 'social network', 'brand'],
  'easy-rewards-plus': ['easy rewards plus', 'staples', 'loyalty', 'rewards', 'star', 'plus', 'benefits'],
  'easy-rewards-plus-white': ['easy rewards plus', 'staples', 'loyalty', 'rewards', 'staple', 'brand mark'],
  'information-circle': ['question mark', 'question', 'help', 'support', 'circle', 'faq'],
  pin: ['thumbtack', 'pushpin', 'pin', 'tack', 'attach'],
  flag: ['bookmark', 'save', 'ribbon', 'flag', 'marker'],
  'flag-plain': ['flag', 'report', 'marker', 'attention'],
  'mail-and-ship': ['hand truck', 'dolly', 'package', 'shipping', 'mail', 'parcel'],
  'next-day-delivery': ['next day', 'delivery', 'fast', 'speed', 'express', 'shipping'],
  snowflake: ['snowflake', 'snow', 'winter', 'cold', 'frost', 'holiday'],
  snowman: ['snowman', 'snow', 'winter', 'holiday', 'christmas'],
  'small-biz': ['small business', 'small biz', 'supplier', 'store', 'open sign', 'diversity'],
  lgbtq: ['lgbtq', 'pride', 'rainbow', 'heart', 'inclusion', 'diversity'],
  disability: ['disability', 'inclusion', 'diversity', 'supplier', 'interlocking circles'],
  'eco-id': ['eco id', 'sustainable', 'environment', 'green', 'checkmark'],
  'view-off': ['eye', 'hide', 'hidden', 'invisible', 'visibility off', 'password', 'crossed out'],
  'audio-off': ['mute', 'muted', 'sound off', 'volume off', 'speaker', 'audio'],
  'audio-on': ['unmute', 'sound on', 'volume on', 'speaker', 'audio'],
  'closed-caption-off': ['closed captions', 'closed captioning', 'subtitles off', 'accessibility', 'video', 'cc', 'disabled'],
  'closed-caption-on': ['closed captions', 'closed captioning', 'subtitles on', 'accessibility', 'video', 'cc', 'enabled'],
  'delivery-frequency': ['delivery frequency', 'scheduled delivery', 'subscription', 'repeat delivery', 'package', 'clock'],
  resume: ['resume', 'continue', 'proceed', 'bent arrow', 'right', 'navigation'],
  'check-filled': ['square', 'checkbox', 'filled', 'rounded square', 'solid'],
  'check-outline': ['square', 'checkbox', 'unchecked', 'empty', 'outline', 'rounded square'],
  'view-details': ['document', 'file', 'details', 'inspect', 'search', 'magnifying glass'],
  'business-products': ['product search', 'catalog', 'list', 'products', 'search', 'magnifying glass'],
  'design-tool': ['pencil', 'ruler', 'design', 'drawing', 'measure'],
  design: ['compass', 'ruler', 'design', 'drafting', 'drawing', 'measure'],
  'design-request': ['paintbrush', 'brush', 'pencil', 'cup', 'design', 'creative'],
  'saved-printer': ['printer', 'print', 'saved printer', 'checkmark', 'confirmed'],
  'saved-printer-white': ['printer', 'print', 'saved printer', 'checkmark', 'confirmed'],
  'added-printer': ['printer', 'print', 'add printer', 'plus', 'new'],
  'added-printer-white': ['printer', 'print', 'add printer', 'plus', 'new'],
  'mkt-cash-back-rewards': ['cash back', 'cashback', 'rewards', 'money', 'dollar', 'savings'],
  'money-back-guarentee': ['money back guarantee', 'guarantee', 'refund', 'assurance', 'badge', 'award'],
  'thumbs-up': ['thumbs up', 'like', 'approve', 'positive', 'rating', 'feedback'],
  'thumbs-up-selected': ['thumbs up', 'like', 'approve', 'positive', 'selected', 'feedback'],
  'sign-in': ['sign in', 'login', 'log in', 'account', 'authentication'],
  'sign-in or register': ['sign in', 'login', 'log in', 'register', 'sign up', 'account'],
  contact: ['conversation', 'chat', 'speech bubbles', 'message', 'support', 'talk'],
  delivery: ['delivery', 'shipping', 'package', 'box', 'parcel', 'order'],
  'safety-supplies': ['fire extinguisher', 'fire safety', 'emergency', 'protection', 'safety supplies'],
  circle: ['circle', 'round', 'disc', 'filled', 'shape'],
  'circle-outline': ['circle', 'ring', 'round', 'outline', 'shape'],
  'design-file': ['design file', 'document', 'file', 'image', 'picture', 'graphic'],
  'design-approval': ['design approval', 'approved', 'image', 'picture', 'checkmark', 'confirmation'],
}

// Logos need brand and program names rather than synonyms for words like "plus" or "card".
const logoKeywordOverrides = {
  staple: ['staples', 'staple', 'brand mark', 'logo'],
  'apple-pay': ['apple pay', 'payment', 'checkout', 'digital wallet', 'mobile payment'],
  'staples-logo': ['staples', 'staple', 'wordmark', 'brand', 'logo'],
  'header-desktop-sa-logo': ['staples', 'staples business', 'business advantage', 'sba', 'sa', 'logo'],
  'staples-business-advantage-logo': ['staples', 'staples business', 'business advantage', 'sba', 'business', 'logo'],
  'easy-rewards': ['easy rewards', 'staples', 'loyalty', 'rewards', 'program', 'logo'],
  'easy-rewards-card': ['easy rewards', 'staples', 'loyalty card', 'rewards card', 'membership card', 'staple'],
  paypal: ['paypal', 'pay pal', 'payment', 'checkout', 'digital wallet'],
  'easy-rewards-logo': ['easy rewards', 'staples', 'loyalty', 'rewards', 'program', 'logo'],
  'illustrated-truck': ['staples', 'delivery truck', 'truck', 'shipping', 'vehicle', 'illustration'],
  'illustrated-store': ['staples', 'store', 'retail', 'shop', 'building', 'map pin'],
  'reward-points': ['reward points', 'points', 'coins', 'confetti', 'celebration', 'gift', 'rewards'],
  'points-celebration': ['reward points', 'points', 'coins', 'confetti', 'celebration', 'gift', 'rewards'],
  'shopping-rewards': ['shopping rewards', 'rewards', 'shopping cart', 'coins', 'points', 'loyalty'],
  'sa-logo': ['staples', 'staple', 'brand mark', 'circle', 'logo'],
  klarna: ['klarna', 'payment', 'checkout', 'buy now pay later', 'bnpl', 'installments'],
  'staples-easy-rewards': ['staples', 'easy rewards', 'loyalty', 'rewards', 'program', 'logo'],
  'staples-easy-rewards-plus': ['staples', 'easy rewards plus', 'loyalty', 'rewards', 'membership', 'logo'],
  'easy-rewards-plus-stacked': ['staples', 'easy rewards plus', 'loyalty', 'rewards', 'membership', 'stacked', 'logo'],
  'easy-rewards-plus': ['staples', 'easy rewards plus', 'loyalty', 'rewards', 'membership', 'logo'],
}

// Reviewed catalog metadata must live in the generator, not its generated JSON output.
const metadataOverrides = {
  'icon:catalog': {
    keywords: ['catalog', 'inventory', 'navigation', 'listing', 'directory', 'collection'],
    category: 'products',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:custom-dashboard': {
    keywords: ['custom', 'dashboard', 'home', 'overview', 'summary', 'analytics'],
    category: 'interface',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:dashboard': {
    keywords: ['dashboard', 'home', 'overview', 'summary', 'analytics'],
    category: 'interface',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:manage-widgets': {
    keywords: ['manage', 'widgets', 'dashboard', 'components', 'modules', 'settings'],
    category: 'interface',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:my-files': {
    keywords: ['my', 'files', 'action', 'resources', 'document', 'library'],
    category: 'content',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:my-projects': {
    keywords: ['my', 'projects', 'tasks', 'initiatives', 'portfolio', 'workspace'],
    category: 'interface',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
  'icon:reposition': {
    keywords: ['reposition', 'move', 'four way arrows', 'directional arrows', 'arrange'],
    category: 'interface',
    collection: 'sparq',
    format: 'full',
    colorBehavior: 'recolorable',
  },
}

const tokenKeywords = {
  account: ['user', 'profile', 'person', 'customer', 'avatar'], accounting: ['finance', 'invoice', 'billing', 'money'],
  add: ['plus', 'create', 'new', 'include'], alert: ['notification', 'warning', 'attention', 'update'],
  approval: ['approved', 'review', 'confirm', 'accept'], arrow: ['direction', 'navigation', 'move', 'pointer'],
  audio: ['sound', 'speaker', 'volume', 'media'], back: ['previous', 'return', 'left', 'navigation'],
  banking: ['bank', 'finance', 'money', 'institution'], barcode: ['scan', 'sku', 'product', 'inventory'],
  billing: ['invoice', 'payment', 'finance', 'account'], binding: ['book', 'print', 'document', 'finishing'],
  box: ['package', 'shipping', 'parcel', 'container'], brightness: ['sun', 'light', 'display', 'contrast'],
  business: ['company', 'office', 'commercial', 'work'], calculator: ['math', 'numbers', 'accounting', 'finance'],
  calendar: ['date', 'schedule', 'event', 'appointment'], call: ['phone', 'contact', 'support', 'talk'],
  cancel: ['close', 'stop', 'remove', 'x'], capacity: ['size', 'volume', 'storage', 'amount'],
  card: ['payment', 'credit', 'membership', 'identity'], caret: ['chevron', 'direction', 'expand', 'navigation'],
  cart: ['shopping cart', 'shopping', 'checkout', 'basket', 'order'], cartridge: ['ink', 'toner', 'printer', 'supply'],
  chair: ['seat', 'furniture', 'office', 'desk'], chat: ['conversation', 'message', 'support', 'talk'],
  check: ['checkmark', 'tick', 'success', 'complete', 'confirm', 'selected'], circle: ['round', 'shape'],
  cleaning: ['janitorial', 'sanitation', 'maintenance', 'supplies'], clock: ['time', 'recent', 'history', 'schedule'],
  close: ['dismiss', 'remove', 'cancel', 'x'], coffee: ['drink', 'breakroom', 'beverage', 'cafe'],
  compare: ['difference', 'products', 'versus', 'selection'], computer: ['technology', 'laptop', 'device', 'electronics'],
  contact: ['person', 'support', 'phone', 'address'], copy: ['duplicate', 'clipboard', 'document', 'clone'],
  coupon: ['discount', 'promotion', 'savings', 'deal'], credit: ['payment', 'card', 'finance', 'money'],
  decline: ['reject', 'deny', 'cancel', 'negative'], delete: ['trash', 'remove', 'discard', 'bin'],
  delivery: ['shipping', 'truck', 'transport', 'order'], design: ['creative', 'graphic', 'edit', 'print'],
  desk: ['office', 'furniture', 'table', 'workspace'], discount: ['sale', 'coupon', 'savings', 'promotion'],
  display: ['monitor', 'screen', 'technology', 'view'], document: ['file', 'paper', 'form', 'page'],
  dollar: ['money', 'price', 'payment', 'currency'], download: ['save', 'transfer', 'arrow', 'file'],
  droplet: ['water', 'ink', 'liquid', 'marker'], eco: ['sustainable', 'green', 'environment', 'recycle'],
  edit: ['pencil', 'change', 'modify', 'write'], education: ['school', 'learning', 'student', 'academic'],
  electronics: ['technology', 'devices', 'computer', 'power'], email: ['mail', 'envelope', 'message', 'inbox', 'contact'],
  error: ['warning', 'problem', 'invalid', 'alert'], expert: ['specialist', 'advisor', 'support', 'professional'],
  facebook: ['social', 'network', 'share', 'meta'], facility: ['building', 'maintenance', 'cleaning', 'workplace'],
  file: ['document', 'paper', 'page', 'content'], filter: ['refine', 'search', 'funnel', 'options'],
  flag: ['marker', 'country', 'report', 'attention'], flower: ['plant', 'nature', 'spring', 'seasonal'],
  folder: ['files', 'documents', 'directory', 'storage'], food: ['breakroom', 'snack', 'meal', 'beverage'],
  forward: ['next', 'right', 'navigation', 'advance'], furniture: ['chair', 'desk', 'office', 'workspace'],
  gift: ['present', 'reward', 'celebration', 'shopping'], globe: ['world', 'internet', 'language', 'international'],
  government: ['public sector', 'institution', 'civic', 'office'], grid: ['tiles', 'layout', 'view', 'gallery'],
  guarantee: ['promise', 'refund', 'satisfaction', 'assurance'], hamburger: ['menu', 'navigation', 'drawer', 'three lines'],
  healthcare: ['medical', 'hospital', 'health', 'industry'], heart: ['love', 'favorite', 'care', 'like'],
  help: ['question', 'support', 'information', 'assistance'], history: ['recent', 'time', 'past', 'activity'],
  home: ['house', 'main', 'start', 'navigation'], image: ['photo', 'picture', 'media', 'graphic'],
  industry: ['business', 'factory', 'sector', 'commercial'], info: ['information', 'details', 'help', 'about'],
  ink: ['printer', 'cartridge', 'toner', 'print'], instagram: ['social', 'photo', 'network', 'share'],
  invoice: ['billing', 'receipt', 'accounting', 'payment'], join: ['connect', 'meeting', 'add', 'participate'],
  keyboard: ['typing', 'computer', 'input', 'technology'], leaf: ['nature', 'eco', 'green', 'sustainable'],
  lightbulb: ['idea', 'tip', 'insight', 'energy', 'light bulb'], link: ['chain', 'url', 'connection', 'share', 'hyperlink'],
  list: ['items', 'menu', 'tasks', 'rows'], location: ['pin', 'map', 'place', 'store'],
  lock: ['secure', 'privacy', 'password', 'padlock'], love: ['heart', 'favorite', 'like', 'care'],
  mail: ['email', 'message', 'shipping', 'envelope'], marketing: ['promotion', 'advertising', 'print', 'campaign'],
  material: ['fabric', 'product', 'texture', 'sample'], meeting: ['video', 'calendar', 'call', 'conference'],
  membership: ['badge', 'rewards', 'account', 'program'], memory: ['ram', 'computer', 'storage', 'technology'],
  merge: ['combine', 'join', 'union', 'branch'], minority: ['diversity', 'supplier', 'inclusion', 'business'],
  minus: ['remove', 'subtract', 'decrease', 'collapse'], mouse: ['computer', 'pointer', 'input', 'technology'],
  navigate: ['direction', 'route', 'arrow', 'map'], network: ['connection', 'internet', 'nodes', 'technology'],
  notification: ['bell', 'alert', 'message', 'update'], office: ['workplace', 'business', 'supplies', 'desk'],
  online: ['internet', 'web', 'digital', 'connected'], order: ['purchase', 'shopping', 'shipment', 'checkout'],
  organization: ['company', 'team', 'business', 'hierarchy'], pack: ['package', 'quantity', 'bundle', 'shipping'],
  pallet: ['warehouse', 'shipping', 'freight', 'inventory'], paper: ['document', 'sheet', 'print', 'supplies'],
  partnership: ['handshake', 'agreement', 'collaboration', 'team'], pause: ['stop', 'media', 'playback', 'hold'],
  payment: ['money', 'card', 'checkout', 'purchase'], pdf: ['document', 'file', 'adobe', 'download'],
  percentage: ['discount', 'rate', 'sale', 'percent'], phone: ['call', 'contact', 'mobile', 'support'],
  pin: ['location', 'map', 'marker', 'place'], play: ['media', 'video', 'start', 'triangle'],
  plus: ['add', 'create', 'increase', 'new'], print: ['printer', 'paper', 'document', 'copy'],
  processor: ['cpu', 'computer', 'chip', 'technology'], promotion: ['sale', 'offer', 'discount', 'marketing'],
  pumpkin: ['fall', 'autumn', 'halloween', 'seasonal'], question: ['help', 'support', 'unknown', 'information'],
  ream: ['paper', 'sheets', 'quantity', 'print'], recent: ['history', 'clock', 'time', 'viewed'],
  recommended: ['favorite', 'suggested', 'star', 'preferred'], recycle: ['sustainable', 'eco', 'reuse', 'green'],
  reorder: ['repeat', 'purchase', 'list', 'restock'], resume: ['play', 'continue', 'start', 'media'],
  retail: ['store', 'shopping', 'business', 'commerce'], return: ['refund', 'back', 'order', 'exchange'],
  reward: ['points', 'loyalty', 'benefit', 'celebration'], safety: ['shield', 'protection', 'secure', 'supplies'],
  sale: ['discount', 'deal', 'promotion', 'shopping'], save: ['disk', 'store', 'download', 'favorite'],
  scale: ['balance', 'weight', 'measure', 'compare'], search: ['find', 'magnifier', 'magnifying glass', 'lookup'],
  service: ['support', 'help', 'business', 'offering'], settings: ['gear', 'cog', 'preferences', 'configure'],
  share: ['send', 'forward', 'social', 'export'], sheet: ['paper', 'page', 'quantity', 'print'],
  shield: ['security', 'protection', 'safe', 'verified'], shipment: ['delivery', 'shipping', 'package', 'order'],
  shop: ['store', 'shopping', 'cart', 'purchase'], shirt: ['apparel', 'clothing', 'product', 'uniform'],
  sign: ['login', 'account', 'register', 'authentication'], size: ['dimensions', 'measure', 'scale', 'product'],
  skip: ['next', 'media', 'forward', 'advance'], snow: ['winter', 'holiday', 'seasonal', 'weather'],
  social: ['network', 'share', 'community', 'media'], star: ['favorite', 'rating', 'featured', 'recommended'],
  store: ['retail', 'location', 'shop', 'building'], sun: ['brightness', 'light', 'day', 'weather'],
  tag: ['label', 'price', 'category', 'sale'], team: ['group', 'people', 'users', 'collaboration'],
  technology: ['computer', 'electronics', 'digital', 'device'], thumbs: ['like', 'rating', 'approve', 'feedback'],
  printer: ['print', 'paper', 'document', 'printing'], information: ['info', 'details', 'help', 'about'],
  time: ['clock', 'schedule', 'history', 'duration'], toner: ['printer', 'ink', 'cartridge', 'supply'],
  trash: ['delete', 'remove', 'discard', 'bin'], trend: ['graph', 'analytics', 'growth', 'chart'],
  truck: ['delivery', 'shipping', 'vehicle', 'transport'], umbrella: ['rain', 'weather', 'protection', 'seasonal'],
  union: ['combine', 'merge', 'connection', 'shape'], update: ['refresh', 'change', 'sync', 'new'],
  upload: ['send', 'transfer', 'file', 'cloud'], user: ['person', 'account', 'profile', 'customer'],
  veteran: ['military', 'diversity', 'supplier', 'service'], video: ['camera', 'media', 'meeting', 'play'],
  view: ['eye', 'show', 'visibility', 'preview'], warning: ['alert', 'error', 'attention', 'caution'],
  weight: ['scale', 'measure', 'mass', 'shipping'], women: ['diversity', 'supplier', 'inclusion', 'business'],
  wrench: ['tool', 'settings', 'repair', 'maintenance', 'spanner'], zoom: ['magnify', 'magnifying glass', 'zoom in', 'enlarge', 'view'],
}

const collectionFallbacks = {
  double: ['layered', 'composite', 'two color', 'combined', 'stacked'],
  social: ['social media', 'network', 'sharing', 'community', 'brand'],
  tech: ['technology', 'computer', 'hardware', 'device', 'electronics'],
  product: ['product', 'catalog', 'shopping', 'supplies', 'category'],
  loyalty: ['loyalty', 'service', 'business', 'category', 'shopping'],
  print: ['print', 'marketing', 'paper', 'service', 'business'],
  learn: ['industry', 'service', 'business', 'solution', 'category'],
  diversity: ['diversity', 'inclusion', 'supplier', 'identity', 'business'],
  'credit card': ['payment', 'credit card', 'checkout', 'finance', 'brand'],
  rewards: ['rewards', 'loyalty', 'celebration', 'seasonal', 'points'],
  logo: ['brand', 'logo', 'identity', 'company', 'mark'],
  default: ['interface', 'action', 'navigation', 'symbol', 'status'],
}

const categoryRules = [
  {
    category: 'payment',
    terms: ['1099', 'accounting', 'accounting-invoice-mail', 'amex', 'amex-cvv', 'apple-pay', 'banking', 'billing', 'credit-card', 'discover', 'dollar-sign', 'klarna', 'master-card', 'pay-at-pickup', 'paypal', 'visa', 'visa-cvv'],
  },
  {
    category: 'shipping',
    terms: ['ars', 'autorestock', 'bopis', 'delivery', 'freight', 'get-it-today', 'mail-and-ship', 'pack-and-ship', 'pallet', 'reorder', 'return', 'returns', 'shipment', 'shipping', 'truck', 'union'],
  },
  {
    category: 'print',
    terms: ['binding', 'branded-envelope', 'business-card', 'cartridge', 'duplex', 'ink', 'marketing-materials', 'outdoor-sign', 'paper', 'print', 'printer', 'ream', 'reams', 'sheet', 'sheets', 'single-side', 'toner', 'trifold'],
  },
  {
    category: 'technology',
    terms: ['audio', 'closed-caption', 'computer', 'computers', 'digital-products', 'display', 'electronics', 'flash-drive', 'graphics-card', 'hard-drive', 'keyboard', 'memory', 'mouse', 'operating-system', 'pause', 'play', 'processor', 'resume', 'skip', 'tech', 'technology', 'video'],
  },
  {
    category: 'rewards',
    terms: ['3percentoff', '15percentoff', 'acorn', 'campfire', 'deal', 'deals', 'easy-rewards', 'fireworks', 'flower', 'gift', 'loyalty', 'points', 'popsicle', 'premium', 'pumpkin', 'recommended', 'reward', 'rewards', 'sales-event', 'savings', 'snowflake', 'snowman', 'spangled-star', 'umbrella', 'weekly-ad', 'xmas-tree'],
  },
  {
    category: 'brands',
    terms: ['android', 'app-store', 'apple', 'facebook', 'google-play', 'instagram', 'instacart', 'linkedin', 'logo-staple-only', 'pinterest', 'sa-logo', 'staple', 'staples-business-advantage-logo', 'staples-logo', 'twitter'],
  },
  {
    category: 'sustainability',
    terms: ['disability', 'diversity', 'eco', 'ecoid', 'leaf', 'lgbtq', 'made-in-america', 'minority', 'recycle', 'small-biz', 'veteran', 'women'],
  },
  {
    category: 'people',
    terms: ['account', 'human-resources', 'organization', 'shared-user', 'team', 'user'],
  },
  {
    category: 'communication',
    terms: ['announcement', 'call-us', 'chat', 'contact', 'conversation', 'email', 'join-video-call', 'link', 'notification', 'online-meeting', 'phone', 'share'],
  },
  {
    category: 'shopping',
    terms: ['all-the-right-products', 'bulk', 'cart', 'checkout', 'coupon', 'discount', 'membership', 'money-back-guarentee', 'order', 'promotion', 'satisfaction-guaranteed', 'shop', 'store', 'tag'],
  },
  {
    category: 'navigation',
    terms: ['arrow', 'back', 'backward', 'caret', 'filter', 'filters', 'forward', 'grid', 'hamburger', 'home', 'location', 'mini-caret', 'more', 'more-top', 'navigate', 'pin', 'search', 'view-off', 'view-on', 'zoom'],
  },
  {
    category: 'content',
    terms: ['bar-graph', 'barcode', 'calendar', 'copy', 'design-file', 'design-request', 'document', 'folder', 'image', 'pdf', 'quote'],
  },
  {
    category: 'services',
    terms: ['account-manager', 'consultant', 'customer-service', 'education', 'expert', 'experts', 'government', 'healthcare', 'money-back-guarentee', 'partnership', 'retail', 'service', 'services', 'sourcing-specialist'],
  },
  {
    category: 'actions',
    terms: ['add', 'added', 'approval', 'cancel', 'check', 'clear', 'close', 'decline', 'delete', 'download', 'edit', 'error', 'help', 'info', 'information', 'lock', 'minus', 'not-found', 'no-image', 'plus', 'positive', 'question', 'save', 'shield', 'trash', 'upload', 'warning'],
  },
]

const categoryByCollection = {
  'credit card': 'payment',
  diversity: 'sustainability',
  learn: 'services',
  logo: 'brands',
  loyalty: 'products',
  marketing: 'services',
  mmx: 'shipping',
  print: 'print',
  product: 'products',
  rewards: 'rewards',
  social: 'brands',
  tech: 'technology',
}

const ignoredNameTokens = new Set([
  'all', 'alt', 'and', 'at', 'bg', 'filled', 'gray', 'icon', 'in', 'mkt', 'mmx', 'new', 'or', 'outline', 'scaled', 'selected', 'the', 'thin', 'to', 'white', 'with',
])
const minimumKeywordCount = 3
const maximumKeywordCount = 10

const entryCategory = new Map()
Object.entries(manifest).forEach(([category, entries]) => {
  if (Array.isArray(entries)) entries.forEach((entry) => entryCategory.set(`${category === 'oversize' ? 'logo' : 'icon'}:${entry.name}`, { category, entry }))
})
const sourceDefinition = new Map()
  ;['full', 'special', 'oversize'].forEach((category) => {
    manifest[category].forEach((entry) => {
      sourceDefinition.set(`${category === 'oversize' ? 'logo' : 'icon'}:${entry.name}`, {
        category,
        definition: require(path.join(root, 'src', 'styles', 'icons', category, `${entry.file}.json`)),
      })
    })
  })

const addUnique = (values, value) => {
  const normalized = value && value.toLowerCase().trim()
  if (normalized && !values.includes(normalized)) values.push(normalized)
}

// Category names are searchable, and full phrases already match their shorter
// substrings. Keep keywords that add search coverage instead of repeating them.
const compactKeywords = (keywords, category) => keywords.filter((keyword) =>
  !category.includes(keyword)
  && !keywords.some((other) => other !== keyword && other.includes(keyword)))

const getNameTokens = (value) => value
  .toLowerCase()
  .split(/[^a-z0-9]+/)
  .filter((token) => token && !ignoredNameTokens.has(token))

const nameIncludesTerm = (name, term) => name === term
  || name.startsWith(`${term}-`)
  || name.endsWith(`-${term}`)
  || name.includes(`-${term}-`)

const getDirectionalKeywords = (name) => {
  const match = name.replace(/_/g, '-').match(/^(?:mini-)?(arrow|caret)(?:-thin)?-(left|right|up|down|top-left)$/)
  if (!match) return null
  const [, shape, direction] = match
  if (shape === 'arrow') {
    return [`${direction} arrow`, `arrow ${direction}`, 'arrow', direction, 'direction', 'navigation',
    ...(direction === 'top-left' ? ['diagonal', 'up left', 'northwest'] : [])]
  }
  return [`chevron ${direction}`, `${direction} chevron`, `caret ${direction}`, 'chevron', 'caret', direction, 'navigation',
  ...(direction === 'down' ? ['expand', 'dropdown'] : direction === 'up' ? ['collapse'] : [])]
}

const getConsumerCategory = (entry, collection) => {
  const name = entry.name.toLowerCase().replace(/_/g, '-')
  const matchingRule = categoryRules.find(({ terms }) => terms.some((term) => nameIncludesTerm(name, term)))
  return matchingRule?.category || categoryByCollection[collection] || 'interface'
}

const metadata = migrationMap.reduce((result, entry) => {
  const manifestEntry = entryCategory.get(`${entry.kind}:${entry.name}`)
  const source = sourceDefinition.get(`${entry.kind}:${entry.source}`) || sourceDefinition.get(`${entry.kind}:${entry.name}`)
  const definition = source?.definition || {}
  const collection = entry.kind === 'logo' ? 'logo' : definition.type || 'general'
  const format = entry.kind === 'logo' ? 'large' : manifestEntry?.category === 'special' ? 'composite' : manifestEntry?.category || 'standard'
  const colorBehavior = definition.pathColors || definition.pathColorsByTheme || definition.colors ? 'fixed' : 'recolorable'
  const category = getConsumerCategory(entry, collection)
  const keywords = []
  // Renamed imports share their source's reviewed meaning. Rotations use their own
  // names so a right arrow cannot inherit "left" or thumbs down inherit "like".
  const override = entry.kind === 'logo'
    ? logoKeywordOverrides[entry.name]
    : keywordOverrides[entry.name] || getDirectionalKeywords(entry.name)
    || (format === 'renamed' && keywordOverrides[entry.source])

  if (override) {
    override.forEach((keyword) => addUnique(keywords, keyword))
  } else {
    const tokens = getNameTokens(entry.name)
    if (format === 'renamed' && entry.source !== entry.name) {
      getNameTokens(entry.source).forEach((token) => addUnique(tokens, token))
    }
    tokens.forEach((token) => addUnique(keywords, token))
    tokens.forEach((token) => (tokenKeywords[token] || []).forEach((keyword) => addUnique(keywords, keyword)))
  }
  if (keywords.includes('x') && category !== 'brands') {
    addUnique(keywords, 'cross')
    addUnique(keywords, 'x mark')
  }
  if (keywords.length < minimumKeywordCount) {
    ; (collectionFallbacks[collection] || collectionFallbacks.default).forEach((keyword) => addUnique(keywords, keyword))
  }

  result[`${entry.kind}:${entry.name}`] = {
    keywords: compactKeywords(keywords, category).slice(0, maximumKeywordCount),
    category,
    collection,
    format,
    colorBehavior,
    ...metadataOverrides[`${entry.kind}:${entry.name}`],
  }
  return result
}, {})

const incomplete = Object.entries(metadata).filter(([, value]) => value.keywords.length < minimumKeywordCount)
if (incomplete.length) throw new Error(`Every catalog entry needs at least ${minimumKeywordCount} keywords: ${incomplete.map(([name]) => name).join(', ')}`)

const output = `${JSON.stringify(metadata, null, 2)}\n`
if (check) {
  if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, 'utf8') !== output) {
    throw new Error('Storybook icon catalog metadata is stale. Run npm run icons:generate.')
  }
} else {
  fs.writeFileSync(outputPath, output)
}
// eslint-disable-next-line no-console
console.log(`${check ? 'Checked' : 'Generated'} Storybook metadata for ${Object.keys(metadata).length} icon and logo imports.`)