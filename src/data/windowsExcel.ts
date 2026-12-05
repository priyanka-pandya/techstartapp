import { ExcelTemplateLesson, ShortcutItem, WindowsSkillLesson } from '../types';

export const WINDOWS_SKILLS: WindowsSkillLesson[] = [
  {
    id: 'win-desktop-explorer',
    title: {
      en: 'Desktop, Taskbar, Start Menu & File Explorer',
      hi: 'Desktop, Taskbar, Start Menu aur File Explorer',
      gu: 'ડેસ્કટોપ, ટાસ્કબાર, સ્ટાર્ટ મેનુ અને ફાઇલ એક્સપ્લોરર',
    },
    category: 'windows',
    durationMin: 4,
    steps: [
      {
        en: 'The Desktop is your main workspace screen where pinned shortcuts and wallpaper live.',
        hi: 'Desktop aapki main workspace screen hai jahan app shortcuts aur wallpaper dikhte hain.',
        gu: 'ડેસ્કટોપ તમારી મુખ્ય વર્કસ્પેસ સ્ક્રીન છે જ્યાં શોર્ટકટ આઇકન અને વોલપેપર દેખાય છે.',
      },
      {
        en: 'The Taskbar at the bottom holds the Start button, open apps, Wi-Fi, sound, and clock.',
        hi: 'Neeche wali patti Taskbar hoti hai — isme Start button, khule apps, Wi-Fi, sound aur time dikhta hai.',
        gu: 'નીચેની પટ્ટીને ટાસ્કબાર કહેવાય છે — તેમાં સ્ટાર્ટ બટન, ખુલેલી એપ્સ, Wi-Fi, અવાજ અને સમય હોય છે.',
      },
      {
        en: 'Press Windows + E to open File Explorer and see Drives (C:, D:), Documents, and Downloads.',
        hi: 'File Explorer kholne ke liye Windows + E dabao taaki Drives (C:, D:), Documents aur Downloads dikh sakein.',
        gu: 'File Explorer ખોલવા માટે Windows + E દબાવો જેથી Drives (C:, D:), Documents અને Downloads જોઈ શકાય.',
      },
    ],
    practicalTask: {
      en: 'Open File Explorer with Windows + E and pin your Practice folder to Quick Access.',
      hi: 'Windows + E se File Explorer kholo aur apna Practice folder Quick Access mein pin karo.',
      gu: 'Windows + E થી File Explorer ખોલો અને તમારું Practice ફોલ્ડર Quick Access માં પિન કરો.',
    },
    tip: {
      en: 'Keep your Desktop clean! Save big files in Documents or D: drive instead of cluttering Desktop.',
      hi: 'Desktop clean rakho! Badi files Documents ya D: drive mein save karo, Desktop bharo mat.',
      gu: 'ડેસ્કટોપ સ્વચ્છ રાખો! મોટી ફાઇલો ડેસ્કટોપ પર ભરવાને બદલે Documents અથવા D: ડ્રાઇવમાં સેવ કરો.',
    },
  },
  {
    id: 'win-folders-recovery',
    title: {
      en: 'Creating, Moving, Recovering & Searching Files',
      hi: 'Folder Banana, Deleted File Recover Karna aur Fast Search',
      gu: 'ફોલ્ડર બનાવવું, ડિલીટ કરેલી ફાઇલ પાછી લાવવી અને ઝડપી સર્ચ',
    },
    category: 'windows',
    durationMin: 5,
    steps: [
      {
        en: 'Right-click -> New -> Folder (or press Ctrl + Shift + N) to create a folder instantly.',
        hi: 'Naya folder turant banane ke liye Ctrl + Shift + N dabao ya right-click karke New -> Folder chuno.',
        gu: 'તરત જ નવું ફોલ્ડર બનાવવા માટે Ctrl + Shift + N દબાવો અથવા રાઇટ-ક્લિક કરીને New -> Folder પસંદ કરો.',
      },
      {
        en: 'If you delete a file with Delete, it goes to the Recycle Bin where you can right-click -> Restore.',
        hi: 'Normal Delete dabane par file Recycle Bin mein jati hai — wahan se right-click -> Restore kar sakte ho.',
        gu: 'સામાન્ય Delete દબાવવાથી ફાઇલ Recycle Bin માં જાય છે — જ્યાંથી તમે રાઇટ-ક્લિક કરીને Restore કરી શકો છો.',
      },
      {
        en: 'Warning: Shift + Delete skips Recycle Bin permanently! Use carefully.',
        hi: 'Warning: Shift + Delete se file hamesha ke liye delete ho jati hai, Recycle Bin mein nahi jati — dhyan se use karo!',
        gu: 'ચેતવણી: Shift + Delete કરવાથી ફાઇલ કાયમ માટે ડિલીટ થઈ જાય છે અને Recycle Bin માં જતી નથી! સાવચેતીથી વાપરો.',
      },
    ],
    practicalTask: {
      en: 'Create a dummy text file, delete it, then open Recycle Bin and Restore it.',
      hi: 'Ek test text file banao, use delete karo, phir Recycle Bin khol kar wapas Restore karo.',
      gu: 'એક ટેસ્ટ ટેક્સ્ટ ફાઇલ બનાવો, તેને ડિલીટ કરો, અને પછી Recycle Bin ખોલીને ફરી Restore કરો.',
    },
    tip: {
      en: 'Use Windows Search (press Windows key and start typing the file name) to find lost files fast.',
      hi: 'Khoyi hui file dhoondhne ke liye bas Windows key dabao aur seedha file ka naam type karna shuru karo.',
      gu: 'ખોવાયેલી ફાઇલ ઝડપથી શોધવા માટે ફક્ત Windows કી દબાવો અને સીધું ફાઇલનું નામ ટાઇપ કરો.',
    },
  },
  {
    id: 'win-settings-specs',
    title: {
      en: 'Display, Sleep, Privacy & Checking PC Specs',
      hi: 'Display, Sleep, Privacy aur PC Specs Check Karna',
      gu: 'ડિસ્પ્લે, સ્લીપ, પ્રાઇવસી અને કોમ્પ્યુટર સ્પેસિફિકેશન તપાસવું',
    },
    category: 'windows',
    durationMin: 5,
    steps: [
      {
        en: 'Press Windows + I to open Settings. Go to System -> Display to adjust brightness and Night Light.',
        hi: 'Settings kholne ke liye Windows + I dabao. Raat ko eyes safe rakhne ke liye System -> Display mein Night Light ON karo.',
        gu: 'Settings ખોલવા માટે Windows + I દબાવો. આંખોને આરામ આપવા System -> Display માં જઈને Night Light ચાલુ કરો.',
      },
      {
        en: 'Go to System -> About to verify your exact Processor, Installed RAM, and Windows version.',
        hi: 'System -> About mein jaakar apna exact Processor, Installed RAM aur Windows version check karo.',
        gu: 'તમારું ચોક્કસ Processor, Installed RAM અને Windows વર્ઝન જોવા માટે System -> About માં જાઓ.',
      },
      {
        en: 'Go to Accounts -> Sign-in options to add a PIN/password so strangers cannot open your laptop.',
        hi: 'Accounts -> Sign-in options mein PIN ya password set karo taaki koi aur aapka laptop na khol sake.',
        gu: 'કોઈ અજાણ્યું તમારું લેપટોપ ન ખોલે તે માટે Accounts -> Sign-in options માં જઈને PIN કે પાસવર્ડ સેટ કરો.',
      },
    ],
    practicalTask: {
      en: 'Open Settings (Windows + I) and write down your exact RAM and Windows edition.',
      hi: 'Windows + I kholo aur apne PC ki exact RAM aur Windows edition note karo.',
      gu: 'Windows + I થી Settings ખોલો અને તમારા PC ની ચોક્કસ RAM અને Windows એડિશન નોંધી લો.',
    },
    tip: {
      en: 'Turn on Night Light after 7 PM to reduce eye strain during evening coding.',
      hi: 'Shaam 7 baje ke baad coding karte waqt Night Light ON rakho, aankhon par strain kam padega.',
      gu: 'સાંજે કોડિંગ કરતી વખતે આંખોનો થાક ઘટાડવા સાંજે 7 વાગ્યા પછી Night Light ચાલુ રાખો.',
    },
  },
  {
    id: 'win-apps-troubleshoot',
    title: {
      en: 'Installing Apps Safely, Task Manager & Basic Troubleshooting',
      hi: 'Safe App Install, Task Manager aur Basic Troubleshooting',
      gu: 'સુરક્ષિત એપ ઇન્સ્ટોલેશન, ટાસ્ક મેનેજર અને બેઝિક ટ્રબલશૂટિંગ',
    },
    category: 'windows',
    durationMin: 5,
    steps: [
      {
        en: 'Only download software from official websites (like python.org or code.visualstudio.com) or Microsoft Store.',
        hi: 'Software hamesha official website (python.org, code.visualstudio.com) ya Microsoft Store se hi download karo.',
        gu: 'સોફ્ટવેર હંમેશા ઓફિશિયલ વેબસાઇટ (python.org કે code.visualstudio.com) અથવા Microsoft Store પરથી જ ડાઉનલોડ કરો.',
      },
      {
        en: 'Uninstall unused apps cleanly via Settings -> Apps -> Installed Apps (never just delete desktop icons).',
        hi: 'Bina kaam ki apps hatane ke liye Settings -> Apps -> Installed Apps se Uninstall karo — sirf icon delete karne se app nahi hat-ti.',
        gu: 'બિનજરૂરી એપ્સ દૂર કરવા Settings -> Apps -> Installed Apps માંથી Uninstall કરો — ફક્ત ડેસ્કટોપ આઇકન ડિલીટ કરવાથી એપ દૂર થતી નથી.',
      },
      {
        en: 'If an app freezes, press Ctrl + Shift + Esc -> select the app -> click End Task.',
        hi: 'Agar koi app hang ya freeze ho jaye, toh Ctrl + Shift + Esc dabao -> app select karo -> End Task par click karo.',
        gu: 'જો કોઈ એપ હેંગ થઈ જાય, તો Ctrl + Shift + Esc દબાવો -> એપ પસંદ કરો -> End Task પર ક્લિક કરો.',
      },
    ],
    practicalTask: {
      en: 'Open Installed Apps in Settings and check how much storage your largest app uses.',
      hi: 'Settings mein Installed Apps kholo aur dekho ki sabse badi app kitni storage le rahi hai.',
      gu: 'Settings માં Installed Apps ખોલો અને જુઓ કે તમારી સૌથી મોટી એપ કેટલી સ્ટોરેજ વાપરે છે.',
    },
    tip: {
      en: 'Restarting your PC (Start -> Power -> Restart) fixes 70% of temporary glitches!',
      hi: '70% chhoti-moti glitches PC ko Restart (Start -> Power -> Restart) karne se hi theek ho jati hain!',
      gu: '70% જેટલી નાની ટેકનિકલ ખામીઓ ફક્ત PC ને Restart (Start -> Power -> Restart) કરવાથી જ ઠીક થઈ જાય છે!',
    },
  },
  {
    id: 'safe-passwords-phishing',
    title: {
      en: 'Strong Passwords, Phishing Links & Avoiding Scams',
      hi: 'Strong Passwords, Fake Links aur Online Scams se Bachav',
      gu: 'મજબૂત પાસવર્ડ, ફિશિંગ લિંક્સ અને ઓનલાઇન સ્કેમથી બચાવ',
    },
    category: 'safety',
    durationMin: 5,
    steps: [
      {
        en: 'Never use "123456", your birth date, or phone number as a password. Use 12+ characters mixing words, numbers, and symbols (e.g., Chai@Code#2026).',
        hi: 'Kabhi bhi "123456", apni birth date ya phone number password mat rakho. Kam se kam 12 characters mein words, numbers aur symbols mix karo (jaise Chai@Code#2026).',
        gu: 'ક્યારેય "123456", જન્મતારીખ કે ફોન નંબર પાસવર્ડ ન રાખો. શબ્દો, નંબર અને ચિહ્નો મિક્સ કરીને 12+ અક્ષરનો પાસવર્ડ બનાવો (જેમ કે Chai@Code#2026).',
      },
      {
        en: 'Check the URL carefully before logging in: "paytm-free-bonus.xyz" is fake; real websites use exact official domains with https://.',
        hi: 'Login karne se pehle URL dhyan se dekho: "paytm-free-bonus.xyz" jaise links fake hote hain; asli sites par exact official domain aur https:// hota hai.',
        gu: 'લોગિન કરતા પહેલા URL ધ્યાનથી તપાસો: "paytm-free-bonus.xyz" જેવી લિંક નકલી હોય છે; સાચી વેબસાઇટ પર ચોક્કસ ઓફિશિયલ ડોમેન અને https:// હોય છે.',
      },
      {
        en: 'Never share OTP, UPI PIN, or remote-access codes (AnyDesk/TeamViewer) with unknown callers.',
        hi: 'Kisi anjaan caller ke saath kabhi bhi OTP, UPI PIN ya remote-access code (AnyDesk/TeamViewer) share mat karo.',
        gu: 'કોઈ અજાણ્યા કોલર સાથે ક્યારેય OTP, UPI PIN અથવા રિમોટ-એક્સેસ કોડ (AnyDesk/TeamViewer) શેર કરશો નહીં.',
      },
    ],
    practicalTask: {
      en: 'Check if your email password is unique and enable 2-Step Verification on your Google account.',
      hi: 'Check karo ki aapka email password unique hai aur Google account par 2-Step Verification ON kar lo.',
      gu: 'ખાતરી કરો કે તમારો ઇમેઇલ પાસવર્ડ અલગ અને મજબૂત છે અને તમારા Google એકાઉન્ટ પર 2-Step Verification ચાલુ કરો.',
    },
    tip: {
      en: 'Banks, internships, and genuine IT companies NEVER ask you to pay a security deposit for a job.',
      hi: 'Asli banks, internships aur IT companies kabhi bhi job ke liye "security deposit" ya paise nahi maangti.',
      gu: 'બેંકો, ઇન્ટર્નશિપ કે સાચી IT કંપનીઓ ક્યારેય નોકરી આપવા માટે સિક્યોરિટી ડિપોઝિટ કે પૈસા માંગતી નથી.',
    },
  },
  {
    id: 'safe-downloads-wifi',
    title: {
      en: 'Safe Downloading & Public Wi-Fi Habits',
      hi: 'Safe Downloading aur Public Wi-Fi ke Rules',
      gu: 'સુરક્ષિત ડાઉનલોડિંગ અને પબ્લિક Wi-Fi ના નિયમો',
    },
    category: 'safety',
    durationMin: 4,
    steps: [
      {
        en: 'Avoid "cracked" software sites — they often hide viruses that steal passwords and photos.',
        hi: 'Free "cracked" software wali sites se door raho — unme aksar malware aur viruses chhupe hote hain jo passwords chura lete hain.',
        gu: '"Cracked" સોફ્ટવેર આપતી વેબસાઇટથી દૂર રહો — તેમાં ઘણીવાર પાસવર્ડ અને ફોટા ચોરતા વાયરસ છુપાયેલા હોય છે.',
      },
      {
        en: 'On railway station or cafe public Wi-Fi, avoid banking/UPI apps or switch to mobile data for payments.',
        hi: 'Railway station ya cafe ke free public Wi-Fi par banking/UPI mat chalao — payment ke liye apna mobile data use karo.',
        gu: 'રેલવે સ્ટેશન કે કેફેના પબ્લિક Wi-Fi પર બેંકિંગ કે UPI એપ્સ વાપરવાનું ટાળો; પેમેન્ટ માટે મોબાઇલ ડેટાનો ઉપયોગ કરો.',
      },
      {
        en: 'Keep Windows Defender and your browser updated — updates patch security holes.',
        hi: 'Windows Defender aur browser hamesha update rakho — updates security loopholes ko band karte hain.',
        gu: 'Windows Defender અને તમારા બ્રાઉઝરને હંમેશા અપડેટ રાખો — અપડેટ્સ સુરક્ષાની ખામીઓ બંધ કરે છે.',
      },
    ],
    practicalTask: {
      en: 'Open Windows Security -> Virus & threat protection and run a Quick Scan.',
      hi: 'Windows Security -> Virus & threat protection kholo aur ek Quick Scan chalao.',
      gu: 'Windows Security -> Virus & threat protection ખોલો અને Quick Scan ચલાવો.',
    },
    tip: {
      en: 'A genuine PDF file ends in .pdf, never .pdf.exe! Turn on "File name extensions" in File Explorer.',
      hi: 'Ek asli PDF file hamesha .pdf par khatam hoti hai, .pdf.exe virus ho sakta hai! File Explorer mein "File name extensions" ON rakho.',
      gu: 'સાચી PDF ફાઇલ હંમેશા .pdf થી પૂરી થાય છે, .pdf.exe વાયરસ હોઈ શકે! File Explorer માં "File name extensions" ચાલુ રાખો.',
    },
  },
];

export const KEYBOARD_SHORTCUTS: ShortcutItem[] = [
  {
    id: 'sc-copy',
    keys: ['Ctrl', 'C'],
    action: { en: 'Copy selected text or file', hi: 'Select kiya hua text ya file copy karo', gu: 'પસંદ કરેલ ટેક્સ્ટ અથવા ફાઇલ કોપી કરો' },
    example: { en: 'Copy code snippet to paste in editor', hi: 'Code copy karke editor mein paste karna', gu: 'એડિટરમાં પેસ્ટ કરવા માટે કોડ કોપી કરવો' },
    category: 'editing',
  },
  {
    id: 'sc-paste',
    keys: ['Ctrl', 'V'],
    action: { en: 'Paste copied item', hi: 'Copy kiya hua item paste karo', gu: 'કોપી કરેલી વસ્તુ પેસ્ટ કરો' },
    example: { en: 'Paste copied text into Notepad', hi: 'Copy kiya text Notepad mein paste karna', gu: 'કોપી કરેલો ટેક્સ્ટ નોટપેડમાં પેસ્ટ કરવો' },
    category: 'editing',
  },
  {
    id: 'sc-cut',
    keys: ['Ctrl', 'X'],
    action: { en: 'Cut (move) selected item', hi: 'Cut (ek jagah se hata kar doosri jagah move karna)', gu: 'પસંદ કરેલી વસ્તુ કટ (મૂવ) કરો' },
    example: { en: 'Move a file from Desktop to Documents', hi: 'Desktop se file utha kar Documents mein rakhna', gu: 'ડેસ્કટોપ પરથી ફાઇલ Documents માં ખસેડવી' },
    category: 'editing',
  },
  {
    id: 'sc-undo',
    keys: ['Ctrl', 'Z'],
    action: { en: 'Undo last mistake', hi: 'Pichli galti turant wapas palto (Undo)', gu: 'છેલ્લી ભૂલ તરત પાછી ખેંચો (Undo)' },
    example: { en: 'Accidentally deleted a paragraph? Press Ctrl+Z!', hi: 'Galti se paragraph delete ho gaya? Turant Ctrl+Z dabao!', gu: 'ભૂલથી ફકરો ડિલીટ થઈ ગયો? તરત Ctrl+Z દબાવો!' },
    category: 'editing',
  },
  {
    id: 'sc-redo',
    keys: ['Ctrl', 'Y'],
    action: { en: 'Redo undone action', hi: 'Undo ki hui cheez wapas laao (Redo)', gu: 'Undo કરેલું કામ ફરી લાગુ કરો (Redo)' },
    example: { en: 'Bring back the step you just undid', hi: 'Jo step abhi undo kiya use wapas laana', gu: 'હમણાં જ Undo કરેલું સ્ટેપ ફરી લાવવું' },
    category: 'editing',
  },
  {
    id: 'sc-all',
    keys: ['Ctrl', 'A'],
    action: { en: 'Select everything', hi: 'Sab kuch ek saath select karo (Select All)', gu: 'બધું જ એકસાથે પસંદ કરો (Select All)' },
    example: { en: 'Select all code in editor before copying', hi: 'Copy karne se pehle editor ka poora code select karna', gu: 'કોપી કરતા પહેલા એડિટરનો આખો કોડ પસંદ કરવો' },
    category: 'editing',
  },
  {
    id: 'sc-save',
    keys: ['Ctrl', 'S'],
    action: { en: 'Save current file', hi: 'Abhi ki file save karo', gu: 'હાલની ફાઇલ સેવ કરો' },
    example: { en: 'Save your Python file before running it', hi: 'Run karne se pehle apni Python file save karna', gu: 'કોડ ચલાવતા પહેલા Python ફાઇલ સેવ કરવી' },
    category: 'editing',
  },
  {
    id: 'sc-find',
    keys: ['Ctrl', 'F'],
    action: { en: 'Find a word on page or in code', hi: 'Page ya code mein koi word dhoondho', gu: 'પેજ અથવા કોડમાં કોઈ શબ્દ શોધો' },
    example: { en: 'Search for a formula name in a webpage', hi: 'Webpage par koi formula ya word turant search karna', gu: 'વેબપેજ પર ફોર્મ્યુલા કે શબ્દ ઝડપથી શોધવો' },
    category: 'navigation',
  },
  {
    id: 'sc-alttab',
    keys: ['Alt', 'Tab'],
    action: { en: 'Switch quickly between open apps', hi: 'Khule apps ke beech fast switch karo', gu: 'ખુલેલી એપ્સ વચ્ચે ઝડપથી સ્વિચ કરો' },
    example: { en: 'Jump between Chrome and VS Code in 1 second', hi: 'Chrome aur VS Code ke beech 1 second mein jump karna', gu: 'Chrome અને VS Code વચ્ચે 1 સેકન્ડમાં જવું' },
    category: 'navigation',
  },
  {
    id: 'sc-wind',
    keys: ['Win', 'D'],
    action: { en: 'Minimize everything & show Desktop', hi: 'Sab windows minimize karke Desktop dikhao', gu: 'બધી વિન્ડો મિનિમાઇઝ કરીને ડેસ્કટોપ બતાવો' },
    example: { en: 'Quickly reach a desktop folder', hi: 'Turant Desktop folder tak pahunchna', gu: 'તરત જ ડેસ્કટોપ ફોલ્ડર સુધી પહોંચવું' },
    category: 'windows',
  },
  {
    id: 'sc-wine',
    keys: ['Win', 'E'],
    action: { en: 'Open File Explorer', hi: 'File Explorer kholo', gu: 'File Explorer ખોલો' },
    example: { en: 'Browse your folders without mouse clicks', hi: 'Bina mouse click ke folders browse karna', gu: 'માઉસ ક્લિક વગર ફોલ્ડર્સ જોવા' },
    category: 'windows',
  },
  {
    id: 'sc-winl',
    keys: ['Win', 'L'],
    action: { en: 'Lock your computer screen', hi: 'Computer screen turant lock karo', gu: 'કોમ્પ્યુટર સ્ક્રીન તરત લોક કરો' },
    example: { en: 'Always press Win+L before stepping away from desk', hi: 'Desk se uthne se pehle hamesha Win+L dabao', gu: 'ડેસ્ક પરથી ઉઠતા પહેલા હંમેશા Win+L દબાવો' },
    category: 'windows',
  },
  {
    id: 'sc-winshot',
    keys: ['Win', 'Shift', 'S'],
    action: { en: 'Capture custom screenshot', hi: 'Custom area ka screenshot lo', gu: 'મનપસંદ ભાગનો સ્ક્રીનશોટ લો' },
    example: { en: 'Screenshot an error to ask a mentor', hi: 'Error ka screenshot le kar mentor se poochhna', gu: 'મેન્ટરને પૂછવા માટે એરરનો સ્ક્રીનશોટ લેવો' },
    category: 'windows',
  },
  {
    id: 'sc-winv',
    keys: ['Win', 'V'],
    action: { en: 'Open Clipboard History', hi: 'Clipboard History (pichli copy list) kholo', gu: 'ક્લિપબોર્ડ હિસ્ટ્રી (પહેલા કોપી કરેલી વસ્તુઓ) ખોલો' },
    example: { en: 'Paste something you copied 3 steps ago', hi: '3 step pehle copy kiya text dobara paste karna', gu: '3 સ્ટેપ પહેલા કોપી કરેલી વસ્તુ ફરી પેસ્ટ કરવી' },
    category: 'windows',
  },
  {
    id: 'sc-taskmgr',
    keys: ['Ctrl', 'Shift', 'Esc'],
    action: { en: 'Open Task Manager directly', hi: 'Seedhe Task Manager kholo', gu: 'સીધું ટાસ્ક મેનેજર ખોલો' },
    example: { en: 'Close a frozen app or check RAM usage', hi: 'Hang app band karna ya RAM usage check karna', gu: 'હેંગ થયેલી એપ બંધ કરવી અથવા RAM વપરાશ તપાસવો' },
    category: 'windows',
  },
];

export const EXCEL_TEMPLATES: ExcelTemplateLesson[] = [
  {
    id: 'excel-marks-sheet',
    title: {
      en: 'Student Marks Sheet (SUM, AVERAGE, IF)',
      hi: 'Student Marks Sheet (SUM, AVERAGE, IF)',
      gu: 'સ્ટુડન્ટ માર્ક્સ શીટ (SUM, AVERAGE, IF)',
    },
    subtitle: {
      en: 'Calculate total marks, percentage, and Pass/Fail automatically',
      hi: 'Total marks, average aur Pass/Fail automatically calculate karo',
      gu: 'કુલ ગુણ, સરેરાશ અને Pass/Fail આપમેળે ગણો',
    },
    formulasCovered: ['SUM', 'AVERAGE', 'IF', 'MAX', 'MIN'],
    columns: ['Student', 'Math', 'Science', 'English'],
    rows: [
      ['Aarav Sharma', 78, 84, 72],
      ['Priya Verma', 92, 88, 95],
      ['Rohan Das', 31, 40, 35],
      ['Sneha Patel', 65, 74, 80],
    ],
    sampleFormula: '=IF(AVERAGE(B2:D2)>=40, "Pass", "Needs Help")',
    explanation: {
      en: 'Cells are named by Column Letter + Row Number (like B2). `=SUM(B2:D2)` adds scores from B2 through D2. `=IF(...)` checks a condition and prints "Pass" or "Needs Help".',
      hi: 'Har cell ka naam Column Letter + Row Number se banta hai (jaise B2). `=SUM(B2:D2)` B2 se D2 tak ke marks jodta hai aur `=IF(...)` check karta hai ki student Pass hai ya nahi.',
      gu: 'દરેક સેલનું નામ કોલમ અક્ષર + રો નંબરથી બને છે (જેમ કે B2). `=SUM(B2:D2)` B2 થી D2 સુધીના ગુણનો સરવાળો કરે છે અને `=IF(...)` શરત તપાસીને "Pass" કે "Needs Help" બતાવે છે.',
    },
    practicalTask: {
      en: 'Edit any mark in the interactive spreadsheet below and watch SUM, AVERAGE, and Pass/Fail update automatically!',
      hi: 'Neeche live sheet mein koi bhi mark change karo aur dekho SUM, AVERAGE aur Pass/Fail turant update hote hain!',
      gu: 'નીચેની લાઇવ શીટમાં કોઈપણ ગુણ બદલીને જુઓ કે SUM, AVERAGE અને Pass/Fail તરત જ કેવી રીતે અપડેટ થાય છે!',
    },
  },
  {
    id: 'excel-expense-tracker',
    title: {
      en: 'Monthly Expense & Budget Tracker',
      hi: 'Monthly Expense aur Budget Tracker',
      gu: 'માસિક ખર્ચ અને બજેટ ટ્રેકર',
    },
    subtitle: {
      en: 'Track hostel/home expenses with SUM, MAX, and Conditional Formatting',
      hi: 'SUM aur MAX se apne hostel/ghar ka monthly kharch track karo',
      gu: 'SUM અને MAX વડે હોસ્ટેલ કે ઘરનો માસિક ખર્ચ ટ્રેક કરો',
    },
    formulasCovered: ['SUM', 'MAX', 'MIN', 'COUNT'],
    columns: ['Category', 'Budget (₹)', 'Spent (₹)', 'Days'],
    rows: [
      ['Room Rent', 4500, 4500, 30],
      ['Food & Tiffin', 3200, 3650, 30],
      ['Mobile & Wi-Fi', 600, 599, 28],
      ['Books & Courses', 800, 450, 15],
    ],
    sampleFormula: '=SUM(C2:C5)',
    explanation: {
      en: 'Subtract Spent from Budget (`=B2-C2`) to see savings or overspending. Negative numbers highlight where to cut costs.',
      hi: 'Budget mein se Spent ghatao (`=B2-C2`) toh pata chalta hai kitni bachat hui ya kahan zyada kharch hua.',
      gu: 'બજેટમાંથી ખર્ચ બાદ કરવાથી (`=B2-C2`) બચત થઈ કે વધારે ખર્ચ થયો તે તરત સમજાય છે. નેગેટિવ નંબર બતાવે છે કે ખર્ચ ક્યાં ઘટાડવો.',
    },
    practicalTask: {
      en: 'Try lowering Food & Tiffin spent amount to 2900 in the interactive sheet and check total savings.',
      hi: 'Neeche sheet mein Food & Tiffin ka Spent 2900 karke dekho ki total bachat kitni badhti hai.',
      gu: 'નીચેની શીટમાં Food & Tiffin નો ખર્ચ 2900 કરીને જુઓ કે કુલ બચત કેટલી વધે છે.',
    },
  },
  {
    id: 'excel-attendance-sheet',
    title: {
      en: 'Attendance & Sales Record Sheet',
      hi: 'Attendance aur Sales Record Sheet',
      gu: 'હાજરી (Attendance) અને વેચાણ રેકોર્ડ શીટ',
    },
    subtitle: {
      en: 'Count attendance and find highest sales day using COUNT, MAX, MIN',
      hi: 'COUNT, MAX aur MIN se attendance aur top sales day nikalo',
      gu: 'COUNT, MAX અને MIN વડે હાજરી અને સૌથી વધુ વેચાણનો દિવસ શોધો',
    },
    formulasCovered: ['COUNT', 'SUM', 'MAX', 'MIN', 'AVERAGE'],
    columns: ['Item / Day', 'Units Sold', 'Price (₹)', 'Attendance %'],
    rows: [
      ['Monday', 18, 250, 92],
      ['Tuesday', 25, 250, 88],
      ['Wednesday', 14, 250, 76],
      ['Thursday', 32, 250, 95],
    ],
    sampleFormula: '=MAX(B2:B5)',
    explanation: {
      en: 'Small shopkeepers and HR teams use `=MAX(...)` to find peak sales days and `=AVERAGE(...)` to track weekly consistency.',
      hi: 'Shopkeepers aur HR teams `=MAX(...)` se sabse zyada bikri wala din aur `=AVERAGE(...)` se weekly performance dekhte hain.',
      gu: 'નાના દુકાનદારો અને HR ટીમો `=MAX(...)` વડે સૌથી વધુ વેચાણનો દિવસ અને `=AVERAGE(...)` વડે સાપ્તાહિક સરેરાશ તપાસે છે.',
    },
    practicalTask: {
      en: 'Change Thursday units sold to 45 and observe the new Maximum and Average values.',
      hi: 'Thursday ke Units Sold ko 45 karke dekho ki naya Maximum aur Average kitna aata hai.',
      gu: 'ગુરુવારના Units Sold ને 45 કરીને જુઓ કે નવું Maximum અને Average કેટલું આવે છે.',
    },
  },
];
