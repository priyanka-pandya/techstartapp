import { ComputerTopic } from '../types';

export const COMPUTER_TOPICS: ComputerTopic[] = [
  {
    id: 'comp-what-is-computer',
    order: 1,
    title: {
      en: 'What is a Computer?',
      hi: 'Computer Kya Hai?',
      gu: 'કોમ્પ્યુટર શું છે?',
    },
    category: 'hardware',
    durationMin: 4,
    diagramType: 'cpu',
    simpleDefinition: {
      en: 'A computer is an electronic machine that takes input, processes it, and gives useful output.',
      hi: 'Computer ek electronic machine hai jo input leti hai, use process karti hai aur useful output deti hai.',
      gu: 'કોમ્પ્યુટર એક ઇલેક્ટ્રોનિક મશીન છે જે ઇનપુટ લે છે, તેના પર પ્રોસેસ કરે છે અને ઉપયોગી આઉટપુટ આપે છે.',
    },
    realLifeExample: {
      en: 'Think of a mixer-grinder: you put raw spices in (Input), the motor grinds them (Processing), and you get masala powder out (Output).',
      hi: 'Mixer-grinder ki tarah socho: aap khade masale daalte ho (Input), motor unhe peesti hai (Processing), aur pise masale milte hain (Output).',
      gu: 'મિક્સર-ગ્રાઇન્ડરની જેમ વિચારો: તમે કાચા મસાલા નાખો છો (Input), મોટર તેને પીસે છે (Processing), અને તૈયાર મસાલો બહાર આવે છે (Output).',
    },
    whyItMatters: {
      en: 'Every IT job, office desk, bank counter, and smartphone uses this same Input -> Process -> Output rule.',
      hi: 'Har IT job, office desk, bank counter aur smartphone isi Input -> Process -> Output rule par chalta hai.',
      gu: 'દરેક IT નોકરી, ઓફિસ ડેસ્ક, બેંક કાઉન્ટર અને સ્માર્ટફોન આ જ Input -> Process -> Output નિયમ પર ચાલે છે.',
    },
    practicalTask: {
      en: 'Look around your home and list 3 devices that work like computers (e.g., phone, ATM, smart TV).',
      hi: 'Apne ghar ke aas-paas dekho aur 3 aise devices list karo jo computer ki tarah kaam karte hain (jaise phone, ATM, smart TV).',
      gu: 'તમારા ઘરની આસપાસ જુઓ અને કોમ્પ્યુટરની જેમ કામ કરતા 3 ઉપકરણોની યાદી બનાવો (દા.ત., ફોન, ATM, સ્માર્ટ ટીવી).',
    },
    videoScriptSummary: {
      en: '45s Visual Explainer: Watch how a single key press travels from keyboard (Input) to CPU (Process) to screen (Output).',
      hi: '45s Visual Explainer: Dekho kaise keyboard par dabayi ek key CPU se process hokar screen par output banti hai.',
      gu: '45 સેકન્ડ વિઝ્યુઅલ સમજ: જુઓ કે કીબોર્ડ પર દબાવેલી એક કી CPU માંથી પ્રોસેસ થઈને સ્ક્રીન પર આઉટપુટ તરીકે કેવી રીતે આવે છે.',
    },
    quiz: [
      {
        id: 'q1-1',
        question: {
          en: 'What are the 3 basic steps a computer follows?',
          hi: 'Computer kaun se 3 basic steps follow karta hai?',
          gu: 'કોમ્પ્યુટર કયા 3 મૂળભૂત પગલાં અનુસરે છે?',
        },
        options: [
          { en: 'Input -> Process -> Output', hi: 'Input -> Process -> Output', gu: 'ઇનપુટ -> પ્રોસેસ -> આઉટપુટ' },
          { en: 'Print -> Save -> Delete', hi: 'Print -> Save -> Delete', gu: 'પ્રિન્ટ -> સેવ -> ડિલીટ' },
          { en: 'Click -> Drag -> Drop', hi: 'Click -> Drag -> Drop', gu: 'ક્લિક -> ડ્રેગ -> ડ્રોપ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Every computer takes Input, Processes it, and shows Output.',
          hi: 'Har computer Input leta hai, use Process karta hai aur Output dikhata hai.',
          gu: 'દરેક કોમ્પ્યુટર ઇનપુટ લે છે, પ્રોસેસ કરે છે અને આઉટપુટ બતાવે છે.',
        },
      },
      {
        id: 'q1-2',
        question: {
          en: 'Which device gives Input to a computer?',
          hi: 'Inme se kaun sa device computer ko Input deta hai?',
          gu: 'નીચેનામાંથી કયું ડિવાઇસ કોમ્પ્યુટરને ઇનપુટ આપે છે?',
        },
        options: [
          { en: 'Keyboard', hi: 'Keyboard', gu: 'કીબોર્ડ' },
          { en: 'Monitor', hi: 'Monitor', gu: 'મોનિટર' },
          { en: 'Speaker', hi: 'Speaker', gu: 'સ્પીકર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'You type instructions using the keyboard.',
          hi: 'Aap keyboard se instructions type karke input dete ho.',
          gu: 'તમે કીબોર્ડની મદદથી સૂચનાઓ ટાઇપ કરીને ઇનપુટ આપો છો.',
        },
      },
      {
        id: 'q1-3',
        question: {
          en: 'Is a smartphone also a type of computer?',
          hi: 'Kya ek smartphone bhi ek tarah ka computer hai?',
          gu: 'શું સ્માર્ટફોન પણ એક પ્રકારનું કોમ્પ્યુટર છે?',
        },
        options: [
          {
            en: 'Yes, it has a processor, memory, and storage',
            hi: 'Haan, isme bhi processor, memory aur storage hota hai',
            gu: 'હા, તેમાં પ્રોસેસર, મેમરી અને સ્ટોરેજ હોય છે',
          },
          {
            en: 'No, only big desktops are computers',
            hi: 'Nahi, sirf bade desktops hi computer hote hain',
            gu: 'ના, ફક્ત મોટા ડેસ્કટોપ જ કોમ્પ્યુટર છે',
          },
          {
            en: 'Only when connected to a printer',
            hi: 'Sirf tab jab printer connect ho',
            gu: 'ફક્ત ત્યારે જ જ્યારે તે પ્રિન્ટર સાથે જોડાયેલ હોય',
          },
        ],
        correctIndex: 0,
        explanation: {
          en: 'A smartphone is a pocket-sized computer.',
          hi: 'Smartphone aapki pocket mein aane wala ek mini computer hi hai.',
          gu: 'સ્માર્ટફોન ખિસ્સામાં સમાઈ જતું એક નાનું કોમ્પ્યુટર જ છે.',
        },
      },
    ],
  },
  {
    id: 'comp-types-of-pcs',
    order: 2,
    title: {
      en: 'Desktop vs Laptop vs All-in-One vs Mini PC vs Tablet',
      hi: 'Desktop vs Laptop vs All-in-One vs Mini PC vs Tablet',
      gu: 'ડેસ્કટોપ, લેપટોપ, ઓલ-ઇન-વન, મિની PC અને ટેબ્લેટ વચ્ચે તફાવત',
    },
    category: 'hardware',
    durationMin: 5,
    diagramType: 'ports',
    image: '/src/assets/images/diagram_desktop_ports_1795003776211.jpg',
    simpleDefinition: {
      en: 'Computers come in different shapes based on whether you need power at one desk or portability on the go.',
      hi: 'Zaroorat ke hisaab se computers alag-alag shapes mein aate hain — kuch ek desk par zyada power ke liye aur kuch saath le jaane ke liye.',
      gu: 'જરૂરિયાત મુજબ કોમ્પ્યુટર અલગ-અલગ આકારમાં આવે છે — એક જ ટેબલ પર વધુ પાવર જોઈએ કે સાથે લઈ જવું છે તેના આધારે.',
    },
    realLifeExample: {
      en: 'A Desktop is like a home refrigerator (powerful, stays in one place); a Laptop is like a tiffin box (carry your work anywhere).',
      hi: 'Desktop ghar ke fridge jaisa hai (powerful aur ek jagah rehta hai); Laptop tiffin box jaisa hai (kaam kahin bhi saath le jao).',
      gu: 'ડેસ્કટોપ ઘરના ફ્રિજ જેવું છે (શક્તિશાળી, એક જગ્યાએ રહે); લેપટોપ ટિફિન બોક્સ જેવું છે (કામ ગમે ત્યાં સાથે લઈ જઈ શકાય).',
    },
    whyItMatters: {
      en: 'Helps you and your family buy the right computer without wasting money on the wrong form factor.',
      hi: 'Sahi computer choose karne mein help karta hai taaki aapka aur family ka paisa galat device par waste na ho.',
      gu: 'ખોટા ડિવાઇસ પાછળ પૈસા બગાડ્યા વિના તમારા અને પરિવાર માટે યોગ્ય કોમ્પ્યુટર ખરીદવામાં મદદ કરે છે.',
    },
    keySpecs: [
      {
        label: 'Desktop PC',
        detail: {
          en: 'Separate CPU tower + monitor; easiest to upgrade and repair.',
          hi: 'Alag CPU tower + monitor; upgrade aur repair karna sabse easy aur sasta hota hai.',
          gu: 'અલગ CPU ટાવર + મોનિટર; અપગ્રેડ અને રિપેર કરવું સૌથી સરળ.',
        },
      },
      {
        label: 'Laptop',
        detail: {
          en: 'Screen, keyboard, battery in one foldable unit; best for students.',
          hi: 'Screen, keyboard aur battery ek saath foldable unit mein; students ke liye best.',
          gu: 'સ્ક્રીન, કીબોર્ડ અને બેટરી એક જ ફોલ્ડેબલ ડિવાઇસમાં; વિદ્યાર્થીઓ માટે શ્રેષ્ઠ.',
        },
      },
      {
        label: 'All-in-One PC',
        detail: {
          en: 'Computer parts built behind the monitor; clean desk, fewer cables.',
          hi: 'Computer ke parts monitor ke peeche hi built hote hain; desk clean aur kam cables.',
          gu: 'કોમ્પ્યુટરના પાર્ટ્સ મોનિટરની પાછળ જ ફિટ હોય છે; સ્વચ્છ ડેસ્ક અને ઓછા કેબલ.',
        },
      },
      {
        label: 'Mini PC',
        detail: {
          en: 'Palm-sized box you plug into any TV or monitor.',
          hi: 'Hatheli jitna chhota box jise kisi bhi TV ya monitor se connect kar sakte ho.',
          gu: 'હથેળી જેટલું નાનું બોક્સ જેને તમે કોઈપણ ટીવી કે મોનિટર સાથે જોડી શકો.',
        },
      },
      {
        label: 'Tablet',
        detail: {
          en: 'Touchscreen slate great for reading and videos, limited for heavy coding.',
          hi: 'Touchscreen slate jo reading aur videos ke liye mast hai, par heavy coding ke liye limited.',
          gu: 'વાંચવા અને વીડિયો માટે ઉત્તમ ટચસ્ક્રીન ડિવાઇસ, પરંતુ ભારે કોડિંગ માટે મર્યાદિત.',
        },
      },
    ],
    practicalTask: {
      en: 'Decide which computer type fits a college student with a ₹30,000 budget and explain why in 2 lines.',
      hi: 'Socho ₹30,000 budget wale college student ke liye kaun sa computer best rahega aur 2 line mein reason likho.',
      gu: '₹30,000 ના બજેટવાળા કોલેજના વિદ્યાર્થી માટે કયા પ્રકારનું કોમ્પ્યુટર શ્રેષ્ઠ રહેશે અને કેમ તે 2 લીટીમાં વિચારો.',
    },
    videoScriptSummary: {
      en: '50s Comparison: Side-by-side look inside a desktop tower, a laptop, a mini PC, and a tablet.',
      hi: '50s Comparison: Desktop tower, laptop, mini PC aur tablet ke andar ka difference side-by-side dekho.',
      gu: '50 સેકન્ડ સરખામણી: ડેસ્કટોપ, લેપટોપ, મિની PC અને ટેબ્લેટની અંદરનો તફાવત સમજો.',
    },
    quiz: [
      {
        id: 'q2-1',
        question: {
          en: 'Which computer is easiest and cheapest to upgrade later?',
          hi: 'Baad mein kise upgrade karna sabse asaan aur sasta hota hai?',
          gu: 'પાછળથી કોને અપગ્રેડ કરવું સૌથી સરળ અને સસ્તું પડે છે?',
        },
        options: [
          { en: 'Desktop PC', hi: 'Desktop PC', gu: 'ડેસ્કટોપ PC' },
          { en: 'Tablet', hi: 'Tablet', gu: 'ટેબ્લેટ' },
          { en: 'All-in-One PC', hi: 'All-in-One PC', gu: 'ઓલ-ઇન-વન PC' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Desktop towers have standard open space for extra RAM, SSD, or graphics cards.',
          hi: 'Desktop tower mein extra RAM, SSD ya graphics card lagane ke liye open space hoti hai.',
          gu: 'ડેસ્કટોપ ટાવરમાં વધારાની RAM, SSD કે ગ્રાફિક્સ કાર્ડ ઉમેરવા માટે ખુલ્લી જગ્યા હોય છે.',
        },
      },
      {
        id: 'q2-2',
        question: {
          en: 'Where are the CPU and parts located in an All-in-One PC?',
          hi: 'All-in-One PC mein CPU aur parts kahan hote hain?',
          gu: 'All-in-One PC માં CPU અને પાર્ટ્સ ક્યાં લાગેલા હોય છે?',
        },
        options: [
          { en: 'Built right behind the monitor screen', hi: 'Seedhe monitor screen ke peeche', gu: 'સીધા મોનિટર સ્ક્રીનની પાછળ જ' },
          { en: 'Inside the mouse', hi: 'Mouse ke andar', gu: 'માઉસની અંદર' },
          { en: 'In the keyboard cable', hi: 'Keyboard cable mein', gu: 'કીબોર્ડના કેબલમાં' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'All-in-One integrates the system unit behind the display.',
          hi: 'All-in-One mein poora system display ke peeche hi integrated hota hai.',
          gu: 'ઓલ-ઇન-વનમાં આખું સિસ્ટમ યુનિટ ડિસ્પ્લેની પાછળ જ જોડાયેલું હોય છે.',
        },
      },
      {
        id: 'q2-3',
        question: {
          en: 'Which device works best if you travel daily between home and college?',
          hi: 'Agar aap roz ghar aur college ke beech travel karte ho toh kaun sa device best hai?',
          gu: 'જો તમે રોજ ઘર અને કોલેજ વચ્ચે મુસાફરી કરતા હોવ તો કયું ડિવાઇસ શ્રેષ્ઠ છે?',
        },
        options: [
          { en: 'Laptop', hi: 'Laptop', gu: 'લેપટોપ' },
          { en: 'Full Desktop Tower', hi: 'Bada Desktop Tower', gu: 'મોટું ડેસ્કટોપ ટાવર' },
          { en: 'Server Rack', hi: 'Server Rack', gu: 'સર્વર રેક' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Laptops include a battery and fold neatly into a backpack.',
          hi: 'Laptop mein battery hoti hai aur ye aaram se backpack mein fit ho jata hai.',
          gu: 'લેપટોપમાં બેટરી હોય છે અને તે બેગમાં સરળતાથી સમાઈ જાય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-cpu',
    order: 3,
    title: {
      en: 'What is a CPU? (And Desktop vs Laptop vs Built-in CPUs)',
      hi: 'CPU Kya Hai? (Desktop vs Laptop vs Built-in CPUs)',
      gu: 'CPU શું છે? (ડેસ્કટોપ, લેપટોપ અને ઇનબિલ્ટ CPU વચ્ચે તફાવત)',
    },
    category: 'hardware',
    durationMin: 5,
    diagramType: 'cpu',
    simpleDefinition: {
      en: 'CPU (Central Processing Unit) is the brain of the computer that follows instructions and does calculations.',
      hi: 'CPU (Central Processing Unit) computer ka brain hai jo saare instructions samajhta hai aur fast calculations karta hai.',
      gu: 'CPU (Central Processing Unit) એ કોમ્પ્યુટરનું મગજ છે જે સૂચનાઓનું પાલન કરે છે અને ગણતરીઓ કરે છે.',
    },
    realLifeExample: {
      en: 'In a restaurant kitchen, the head chef reads orders and prepares dishes fast — that head chef is the CPU.',
      hi: 'Restaurant kitchen mein head chef orders padh kar fatfat dishes banata hai — wahi head chef computer ka CPU hai.',
      gu: 'રેસ્ટોરન્ટના રસોડામાં મુખ્ય શેફ ઓર્ડર વાંચીને ઝડપથી વાનગી બનાવે છે — તે મુખ્ય શેફ એટલે CPU.',
    },
    whyItMatters: {
      en: 'A faster CPU makes opening apps, compiling Python code, and working on big Excel sheets smooth.',
      hi: 'Fast CPU hone se apps jaldi khulte hain, Python code tez chalta hai aur badi Excel sheets hang nahi hoti.',
      gu: 'ઝડપી CPU હોવાથી એપ્સ જલ્દી ખુલે છે, Python કોડ ઝડપથી ચાલે છે અને મોટી Excel શીટ્સ અટકતી નથી.',
    },
    keySpecs: [
      {
        label: 'Desktop CPU',
        detail: {
          en: 'Higher power & cooling; can be removed and upgraded.',
          hi: 'Zyada power aur cooling; ise nikaal kar upgrade bhi kar sakte ho.',
          gu: 'વધુ પાવર અને કૂલિંગ; તેને કાઢીને અપગ્રેડ કરી શકાય છે.',
        },
      },
      {
        label: 'Laptop CPU',
        detail: {
          en: 'Designed to save battery and stay cool (e.g., Intel Core i5-1235U).',
          hi: 'Battery bachane aur kam garam hone ke liye banaya jata hai (jaise Intel Core i5-1235U).',
          gu: 'બેટરી બચાવવા અને ઓછું ગરમ થાય તે માટે બનાવાયેલું (જેમ કે Intel Core i5-1235U).',
        },
      },
      {
        label: 'Built-in / SoC CPU',
        detail: {
          en: 'Soldered onto board in phones, tablets, or budget mini-laptops (cannot swap).',
          hi: 'Phones, tablets ya slim laptops ke board par soldered/fixed hota hai (swap nahi kar sakte).',
          gu: 'ફોન, ટેબ્લેટ કે બજેટ લેપટોપમાં બોર્ડ પર ફિક્સ (soldered) હોય છે — બદલી શકાતું નથી.',
        },
      },
    ],
    practicalTask: {
      en: 'Check your computer or phone processor name in Settings -> System -> About.',
      hi: 'Apne PC ya phone ke Settings -> System -> About mein jaakar processor ka exact naam check karo.',
      gu: 'તમારા કોમ્પ્યુટર કે ફોનમાં Settings -> System -> About માં જઈને પ્રોસેસરનું નામ તપાસો.',
    },
    videoScriptSummary: {
      en: '40s Animation: Inside a CPU showing cores working together like chefs in a kitchen.',
      hi: '40s Animation: CPU ke andar multiple cores kitchen chefs ki tarah ek saath kaise kaam karte hain.',
      gu: '40 સેકન્ડ એનિમેશન: CPU ની અંદરના કોર રસોડાના શેફની જેમ સાથે મળીને કેવી રીતે કામ કરે છે તે જુઓ.',
    },
    quiz: [
      {
        id: 'q3-1',
        question: { en: 'What does CPU stand for?', hi: 'CPU ka full form kya hai?', gu: 'CPU નું પૂરું નામ શું છે?' },
        options: [
          { en: 'Central Processing Unit', hi: 'Central Processing Unit', gu: 'સેન્ટ્રલ પ્રોસેસિંગ યુનિટ' },
          { en: 'Computer Power Unit', hi: 'Computer Power Unit', gu: 'કોમ્પ્યુટર પાવર યુનિટ' },
          { en: 'Central Program User', hi: 'Central Program User', gu: 'સેન્ટ્રલ પ્રોગ્રામ યુઝર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'CPU stands for Central Processing Unit.',
          hi: 'CPU ka matlab Central Processing Unit hota hai.',
          gu: 'CPU એટલે સેન્ટ્રલ પ્રોસેસિંગ યુનિટ.',
        },
      },
      {
        id: 'q3-2',
        question: {
          en: 'Why are laptop CPUs different from desktop CPUs?',
          hi: 'Laptop CPUs desktop CPUs se alag kyun hote hain?',
          gu: 'લેપટોપ CPU ડેસ્કટોપ CPU કરતાં અલગ કેમ હોય છે?',
        },
        options: [
          {
            en: 'They use less power so battery lasts longer',
            hi: 'Ye kam power use karte hain taaki battery zyada chale',
            gu: 'તે ઓછી વીજળી વાપરે છે જેથી બેટરી વધુ સમય ચાલે',
          },
          { en: 'They cannot run Python', hi: 'Ye Python nahi chala sakte', gu: 'તે Python ચલાવી શકતા નથી' },
          { en: 'They have no cores', hi: 'Inme koi cores nahi hote', gu: 'તેમાં કોઈ કોર હોતા નથી' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Laptop CPUs balance speed with battery efficiency and lower heat.',
          hi: 'Laptop CPUs speed ke saath battery backup aur kam heat par focus karte hain.',
          gu: 'લેપટોપ CPU સ્પીડની સાથે બેટરી બચત અને ઓછી ગરમી વચ્ચે સંતુલન જાળવે છે.',
        },
      },
      {
        id: 'q3-3',
        question: {
          en: 'Can you easily upgrade a soldered built-in phone/tablet SoC processor?',
          hi: 'Kya phone ya tablet ke built-in SoC processor ko easily upgrade kar sakte ho?',
          gu: 'શું ફોન કે ટેબ્લેટના ઇનબિલ્ટ SoC પ્રોસેસરને સરળતાથી અપગ્રેડ કરી શકાય?',
        },
        options: [
          {
            en: 'No, it is permanently attached to the main board',
            hi: 'Nahi, ye permanently main board par soldered hota hai',
            gu: 'ના, તે મુખ્ય બોર્ડ પર કાયમી ધોરણે જોડાયેલું (soldered) હોય છે',
          },
          { en: 'Yes, via a USB pendrive', hi: 'Haan, USB pendrive laga kar', gu: 'હા, USB પેનડ્રાઇવ દ્વારા' },
          { en: 'Yes, by updating Chrome', hi: 'Haan, Chrome update karke', gu: 'હા, Chrome અપડેટ કરીને' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Built-in/SoC chips are soldered directly onto the board.',
          hi: 'Built-in SoC chips seedhe board par fixed hoti hain.',
          gu: 'ઇનબિલ્ટ/SoC ચિપ્સ સીધી મધરબોર્ડ પર સોલ્ડર કરેલી હોય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-motherboard',
    order: 4,
    title: {
      en: 'What is a Motherboard?',
      hi: 'Motherboard Kya Hai?',
      gu: 'મધરબોર્ડ (Motherboard) શું છે?',
    },
    category: 'hardware',
    durationMin: 4,
    diagramType: 'motherboard',
    image: '/src/assets/images/diagram_motherboard_parts_1795003777031.jpg',
    simpleDefinition: {
      en: 'The motherboard is the main green/dark circuit board inside a computer that connects CPU, RAM, storage, and USB ports together.',
      hi: 'Motherboard computer ke andar ka main circuit board hai jo CPU, RAM, storage aur USB ports sabko aapas mein connect karta hai.',
      gu: 'મધરબોર્ડ કોમ્પ્યુટરની અંદરનું મુખ્ય સર્કિટ બોર્ડ છે જે CPU, RAM, સ્ટોરેજ અને USB પોર્ટ્સ બધાને એકસાથે જોડે છે.',
    },
    realLifeExample: {
      en: 'Like railway tracks connecting different cities in India so trains (data) can travel between them.',
      hi: 'India ke railway network ki tarah jo alag-alag cities ko jodta hai taaki trains (data) ek jagah se dusri jagah ja sakein.',
      gu: 'ભારતના અલગ-અલગ શહેરોને જોડતા રેલવે પાટાની જેમ — જેના દ્વારા ટ્રેનો (ડેટા) એક જગ્યાએથી બીજી જગ્યાએ મુસાફરી કરે છે.',
    },
    whyItMatters: {
      en: 'Every part must match the motherboard slots (like DDR4 vs DDR5 RAM or M.2 SSD).',
      hi: 'Har naya part motherboard ke slots se match hona zaroori hai (jaise DDR4 vs DDR5 RAM ya M.2 SSD).',
      gu: 'દરેક નવો પાર્ટ (જેમ કે DDR4 vs DDR5 RAM કે M.2 SSD) મધરબોર્ડના સ્લોટ સાથે બંધબેસતો હોવો જરૂરી છે.',
    },
    practicalTask: {
      en: 'Inspect the labeled motherboard diagram above and locate the CPU socket, RAM slots, and M.2 SSD slot.',
      hi: 'Upar diye motherboard diagram ko dekho aur CPU socket, RAM slots aur M.2 SSD slot locate karo.',
      gu: 'ઉપર આપેલ મધરબોર્ડની આકૃતિ જુઓ અને તેમાં CPU સોકેટ, RAM સ્લોટ અને M.2 SSD સ્લોટ ઓળખો.',
    },
    videoScriptSummary: {
      en: '45s Visual Tour: Pointing to every major socket on a real motherboard.',
      hi: '45s Visual Tour: Ek real motherboard ke har zaroori slot aur socket ki pehchan.',
      gu: '45 સેકન્ડ વિઝ્યુઅલ ટૂર: અસલી મધરબોર્ડ પરના દરેક મુખ્ય સોકેટની ઓળખ.',
    },
    quiz: [
      {
        id: 'q4-1',
        question: {
          en: 'What is the main job of the motherboard?',
          hi: 'Motherboard ka main kaam kya hota hai?',
          gu: 'મધરબોર્ડનું મુખ્ય કામ શું છે?',
        },
        options: [
          {
            en: 'Connect CPU, RAM, storage, and ports so they talk to each other',
            hi: 'CPU, RAM, storage aur ports ko connect karna taaki sab saath kaam karein',
            gu: 'CPU, RAM, સ્ટોરેજ અને પોર્ટ્સને જોડવું જેથી તે એકબીજા સાથે કામ કરી શકે',
          },
          { en: 'Cool down the monitor', hi: 'Monitor ko thanda rakhna', gu: 'મોનિટરને ઠંડુ રાખવું' },
          { en: 'Store family photos permanently', hi: 'Family photos permanently save karna', gu: 'ફોટા કાયમ માટે સેવ કરવા' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The motherboard is the central highway connecting all hardware.',
          hi: 'Motherboard saare hardware parts ko jodne wala central highway hai.',
          gu: 'મધરબોર્ડ બધા હાર્ડવેરને જોડતો મુખ્ય હાઇવે છે.',
        },
      },
      {
        id: 'q4-2',
        question: {
          en: 'Which slot holds the temporary working memory?',
          hi: 'Temporary working memory kis slot mein lagti hai?',
          gu: 'કામચલાઉ વર્કિંગ મેમરી કયા સ્લોટમાં લાગે છે?',
        },
        options: [
          { en: 'RAM (DIMM) slots', hi: 'RAM (DIMM) slots', gu: 'RAM (DIMM) સ્લોટ્સ' },
          { en: 'Audio jack', hi: 'Audio jack', gu: 'ઓડિયો જેક' },
          { en: 'HDMI port', hi: 'HDMI port', gu: 'HDMI પોર્ટ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'RAM sticks plug into the long memory slots next to the CPU.',
          hi: 'RAM sticks CPU ke paas wale lambe memory slots mein lagti hain.',
          gu: 'RAM સ્ટિક્સ CPU ની બાજુમાં આવેલા લાંબા મેમરી સ્લોટમાં લાગે છે.',
        },
      },
      {
        id: 'q4-3',
        question: {
          en: 'Can you plug a desktop motherboard into a laptop?',
          hi: 'Kya desktop ka motherboard laptop mein fit ho sakta hai?',
          gu: 'શું ડેસ્કટોપનું મધરબોર્ડ લેપટોપમાં લગાવી શકાય?',
        },
        options: [
          {
            en: 'No, laptops use custom compact motherboards',
            hi: 'Nahi, laptops mein custom compact motherboards hote hain',
            gu: 'ના, લેપટોપમાં નાના અને ખાસ પ્રકારના મધરબોર્ડ હોય છે',
          },
          { en: 'Yes, they are identical in size', hi: 'Haan, dono same size ke hote hain', gu: 'હા, બંનેનું માપ સરખું હોય છે' },
          { en: 'Only if you use tape', hi: 'Sirf tape lagane par', gu: 'ફક્ત ટેપ લગાવવાથી' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Desktop boards follow standard sizes (ATX/mATX), while laptops have custom shapes.',
          hi: 'Desktop boards standard ATX/mATX size ke hote hain, jabki laptops ka shape custom hota hai.',
          gu: 'ડેસ્કટોપ બોર્ડ સ્ટાન્ડર્ડ માપના હોય છે, જ્યારે લેપટોપના બોર્ડ કસ્ટમ આકારના હોય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-ram',
    order: 5,
    title: {
      en: 'What is RAM? (Study Desk Analogy)',
      hi: 'RAM Kya Hai? (Study Desk Example)',
      gu: 'RAM શું છે? (સ્ટડી ડેસ્કનું ઉદાહરણ)',
    },
    category: 'hardware',
    durationMin: 4,
    diagramType: 'ram',
    image: '/src/assets/images/diagram_ram_desk_1795003775852.jpg',
    simpleDefinition: {
      en: 'RAM means Random Access Memory. In simple words: RAM is your computer’s temporary working memory.',
      hi: 'RAM ka matlab Random Access Memory hai. Simple words mein: RAM aapke computer ki temporary working memory hoti hai.',
      gu: 'RAM એટલે Random Access Memory. સરળ શબ્દોમાં: RAM એ તમારા કોમ્પ્યુટરની કામચલાઉ વર્કિંગ મેમરી છે.',
    },
    realLifeExample: {
      en: 'RAM is like your study desk. The bigger your desk, the more books and notes you can keep open at the same time.',
      hi: 'RAM aapki study desk jaisi hai. Jitni badi desk hogi, utni zyada books aur notes ek saath khol kar padh paoge.',
      gu: 'RAM તમારા ભણવાના ટેબલ (Study Desk) જેવી છે. ટેબલ જેટલું મોટું હશે, તેટલી વધુ ચોપડીઓ તમે એકસાથે ખુલ્લી રાખી શકશો.',
    },
    whyItMatters: {
      en: 'When RAM fills up, your computer becomes slow and apps freeze. Turning off the PC clears RAM completely.',
      hi: 'Jab RAM full ho jati hai toh PC slow aur hang hone lagta hai. PC shut down karne par RAM poori tarah clear ho jati hai.',
      gu: 'જ્યારે RAM ભરાઈ જાય ત્યારે કોમ્પ્યુટર ધીમું પડી જાય છે અને એપ્સ હેંગ થાય છે. PC બંધ કરતા જ RAM ખાલી થઈ જાય છે.',
    },
    keySpecs: [
      {
        label: '4 GB RAM',
        detail: {
          en: 'Good for basic browsing, documents, and light work.',
          hi: 'Basic browsing, documents aur light study work ke liye.',
          gu: 'સામાન્ય બ્રાઉઝિંગ, ડોક્યુમેન્ટ્સ અને હળવા કામ માટે યોગ્ય.',
        },
      },
      {
        label: '8 GB RAM',
        detail: {
          en: 'Good for normal multitasking, browsing, Excel, and coding.',
          hi: 'Normal multitasking, Chrome tabs, Excel aur coding seekhne ke liye mast.',
          gu: 'સામાન્ય મલ્ટિટાસ્કિંગ, બ્રાઉઝિંગ, Excel અને કોડિંગ માટે ઉત્તમ.',
        },
      },
      {
        label: '16 GB RAM',
        detail: {
          en: 'Good for heavy multitasking, programming, designing, and gaming.',
          hi: 'Heavy multitasking, bade coding projects, editing aur gaming ke liye best.',
          gu: 'ભારે મલ્ટિટાસ્કિંગ, પ્રોગ્રામિંગ, ડિઝાઇનિંગ અને ગેમિંગ માટે શ્રેષ્ઠ.',
        },
      },
    ],
    practicalTask: {
      en: 'Open Task Manager (Ctrl + Shift + Esc) on your Windows PC and check how much RAM is currently being used.',
      hi: 'Apne Windows PC par Task Manager (Ctrl + Shift + Esc) kholo aur dekho abhi kitni RAM use ho rahi hai.',
      gu: 'તમારા Windows PC પર Task Manager (Ctrl + Shift + Esc) ખોલો અને જુઓ કે અત્યારે કેટલી RAM વપરાઈ રહી છે.',
    },
    videoScriptSummary: {
      en: '45s Explainer: Watching a student work on a tiny desk (4GB) vs a wide desk (16GB).',
      hi: '45s Explainer: Chhoti desk (4GB) vs badi desk (16GB) par multitasking ka real difference.',
      gu: '45 સેકન્ડ સમજૂતી: નાના ટેબલ (4GB) અને મોટા ટેબલ (16GB) પર કામ કરવાનો તફાવત.',
    },
    quiz: [
      {
        id: 'q5-1',
        question: {
          en: 'What happens to data in RAM when you switch off your computer?',
          hi: 'Computer band karne par RAM ke data ka kya hota hai?',
          gu: 'કોમ્પ્યુટર બંધ કરવા પર RAM માં રહેલા ડેટાનું શું થાય છે?',
        },
        options: [
          { en: 'It gets cleared completely', hi: 'Woh poori tarah clear/erase ho jata hai', gu: 'તે સંપૂર્ણપણે ભૂંસાઈ (clear) જાય છે' },
          { en: 'It stays saved forever', hi: 'Woh hamesha save rehta hai', gu: 'તે કાયમ માટે સેવ રહે છે' },
          { en: 'It moves to the printer', hi: 'Woh printer mein chala jata hai', gu: 'તે પ્રિન્ટરમાં જતો રહે છે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'RAM is temporary memory — always save files (Ctrl+S) to permanent storage!',
          hi: 'RAM temporary memory hai — isliye kaam hamesha Ctrl+S se save kiya karo!',
          gu: 'RAM કામચલાઉ મેમરી છે — એટલે હંમેશા Ctrl+S દબાવીને ફાઇલ સેવ કરવી જોઈએ!',
        },
      },
      {
        id: 'q5-2',
        question: {
          en: 'Which RAM size is recommended for comfortable Excel and Python coding?',
          hi: 'Excel aur Python coding aaram se karne ke liye kitni RAM recommend hoti hai?',
          gu: 'Excel અને Python કોડિંગ સરળતાથી કરવા માટે કેટલી RAM યોગ્ય ગણાય છે?',
        },
        options: [
          { en: '8 GB or higher', hi: '8 GB ya usse zyada', gu: '8 GB અથવા તેનાથી વધુ' },
          { en: '512 MB', hi: '512 MB', gu: '512 MB' },
          { en: '1 GB', hi: '1 GB', gu: '1 GB' },
        ],
        correctIndex: 0,
        explanation: {
          en: '8 GB RAM handles browser tabs, VS Code, and Excel smoothly.',
          hi: '8 GB RAM browser tabs, VS Code aur Excel ko smoothly chala leti hai.',
          gu: '8 GB RAM બ્રાઉઝર ટેબ્સ, VS Code અને Excel ને સરળતાથી ચલાવે છે.',
        },
      },
      {
        id: 'q5-3',
        question: {
          en: 'In the study desk analogy, what represents your permanent bookshelf?',
          hi: 'Study desk example mein permanent bookshelf kiske barabar hai?',
          gu: 'સ્ટડી ડેસ્કના ઉદાહરણમાં કાયમી બુકશેલ્ફ (કબાટ) કોને દર્શાવે છે?',
        },
        options: [
          { en: 'Storage (SSD / HDD)', hi: 'Storage (SSD / HDD)', gu: 'સ્ટોરેજ (SSD / HDD)' },
          { en: 'Cooling Fan', hi: 'Cooling Fan', gu: 'કૂલિંગ ફેન' },
          { en: 'Mouse', hi: 'Mouse', gu: 'માઉસ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Books stay on the shelf (Storage) until you open them onto the desk (RAM).',
          hi: 'Books bookshelf (Storage) mein save rehti hain aur kaam karte waqt desk (RAM) par aati hain.',
          gu: 'ચોપડીઓ કબાટ (Storage) માં સચવાય છે અને વાંચતી વખતે ટેબલ (RAM) પર આવે છે.',
        },
      },
    ],
  },
  {
    id: 'comp-rom-storage-ssd',
    order: 6,
    title: {
      en: 'ROM, Storage & HDD vs SSD',
      hi: 'ROM, Storage aur HDD vs SSD',
      gu: 'ROM, સ્ટોરેજ અને HDD વિરુદ્ધ SSD',
    },
    category: 'hardware',
    durationMin: 6,
    diagramType: 'storage',
    simpleDefinition: {
      en: 'ROM holds permanent startup instructions; Storage (HDD/SSD) keeps your OS, apps, and files even when power is off.',
      hi: 'ROM startup ke permanent instructions rakhta hai; Storage (HDD/SSD) mein OS, apps aur files power off hone ke baad bhi safe rehti hain.',
      gu: 'ROM કોમ્પ્યુટર ચાલુ કરવાની કાયમી સૂચનાઓ રાખે છે; સ્ટોરેજ (HDD/SSD) પાવર બંધ હોય ત્યારે પણ OS, એપ્સ અને ફાઇલો સાચવી રાખે છે.',
    },
    realLifeExample: {
      en: 'HDD is like a spinning record player (moving parts, slower). SSD is like an electronic chip memory card (no moving parts, super fast).',
      hi: 'HDD ghoomne wali disk jaisa hai (moving parts, slow). SSD electronic chip memory jaisa hai (bina moving parts, super fast).',
      gu: 'HDD એ ફરતી ડિસ્ક જેવું છે (હલતા ભાગો, ધીમું). SSD એ ઇલેક્ટ્રોનિક ચિપ મેમરી કાર્ડ જેવું છે (હલતા ભાગ વગરનું, સુપર ફાસ્ટ).',
    },
    whyItMatters: {
      en: 'Upgrading an old slow laptop from HDD to SSD makes it boot in 10 seconds instead of 2 minutes!',
      hi: 'Purane slow laptop mein HDD ki jagah SSD lagane se woh 2 minute ke bajay 10 seconds mein ON ho jata hai!',
      gu: 'જૂના ધીમા લેપટોપમાં HDD ની જગ્યાએ SSD લગાવવાથી તે 2 મિનિટને બદલે 10 સેકન્ડમાં ચાલુ થઈ જાય છે!',
    },
    keySpecs: [
      {
        label: 'ROM',
        detail: {
          en: 'Read-Only Memory; starts the computer (BIOS/UEFI) when you press power.',
          hi: 'Read-Only Memory; power button dabate hi computer boot (BIOS/UEFI) karta hai.',
          gu: 'Read-Only Memory; પાવર બટન દબાવતા જ કોમ્પ્યુટરને બૂટ (BIOS/UEFI) કરે છે.',
        },
      },
      {
        label: 'HDD (Hard Disk Drive)',
        detail: {
          en: 'Cheaper per GB, spinning magnetic platter; slower and fragile if dropped.',
          hi: 'Sasta milta hai, andar spinning disk hoti hai; slow hai aur girne par damage ka risk.',
          gu: 'પ્રતિ GB સસ્તું, અંદર ફરતી ડિસ્ક હોય છે; ધીમું અને પડી જાય તો નુકસાનનું જોખમ.',
        },
      },
      {
        label: 'SSD (Solid State Drive)',
        detail: {
          en: '5x–10x faster, silent, durable; must-have for Windows 11 & coding.',
          hi: '5x se 10x fast, silent aur durable; Windows 11 aur coding ke liye must-have hai.',
          gu: '5x થી 10x વધુ ઝડપી, શાંત અને ટકાઉ; Windows 11 અને કોડિંગ માટે અનિવાર્ય.',
        },
      },
    ],
    practicalTask: {
      en: 'Check whether your PC uses an SSD or HDD by opening Task Manager -> Performance tab -> Disk 0.',
      hi: 'Task Manager -> Performance tab -> Disk 0 mein check karo ki aapke PC mein SSD lagi hai ya HDD.',
      gu: 'Task Manager -> Performance tab -> Disk 0 ખોલીને જુઓ કે તમારા PC માં SSD છે કે HDD.',
    },
    videoScriptSummary: {
      en: '50s Speed Test: Comparing boot time of Windows on an HDD vs an NVMe SSD.',
      hi: '50s Speed Test: HDD vs NVMe SSD par Windows boot hone ki speed ka live comparison.',
      gu: '50 સેકન્ડ સ્પીડ ટેસ્ટ: HDD અને NVMe SSD પર Windows ચાલુ થવાના સમયની સરખામણી.',
    },
    quiz: [
      {
        id: 'q6-1',
        question: {
          en: 'Which storage drive makes a laptop noticeably faster?',
          hi: 'Kaun si storage drive laptop ko kaafi fast bana deti hai?',
          gu: 'કઈ સ્ટોરેજ ડ્રાઇવ લેપટોપને ઘણું ઝડપી બનાવે છે?',
        },
        options: [
          { en: 'SSD (Solid State Drive)', hi: 'SSD (Solid State Drive)', gu: 'SSD (સોલિડ સ્ટેટ ડ્રાઇવ)' },
          { en: 'HDD (Hard Disk Drive)', hi: 'HDD (Hard Disk Drive)', gu: 'HDD (હાર્ડ ડિસ્ક ડ્રાઇવ)' },
          { en: 'DVD Drive', hi: 'DVD Drive', gu: 'DVD ડ્રાઇવ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'SSDs have no moving parts and read data many times faster than HDDs.',
          hi: 'SSD mein koi moving part nahi hota aur woh HDD se kai guna tez data read karta hai.',
          gu: 'SSD માં કોઈ ફરતા ભાગો હોતા નથી અને તે HDD કરતાં અનેક ગણી ઝડપે ડેટા વાંચે છે.',
        },
      },
      {
        id: 'q6-2',
        question: { en: 'What does ROM stand for?', hi: 'ROM ka full form kya hai?', gu: 'ROM નું પૂરું નામ શું છે?' },
        options: [
          { en: 'Read-Only Memory', hi: 'Read-Only Memory', gu: 'રીડ-ઓનલી મેમરી' },
          { en: 'Random Output Memory', hi: 'Random Output Memory', gu: 'રેન્ડમ આઉટપુટ મેમરી' },
          { en: 'Run On Monitor', hi: 'Run On Monitor', gu: 'રન ઓન મોનિટર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'ROM stands for Read-Only Memory.',
          hi: 'ROM ka matlab Read-Only Memory hota hai.',
          gu: 'ROM એટલે રીડ-ઓનલી મેમરી.',
        },
      },
      {
        id: 'q6-3',
        question: {
          en: 'If you have 500 GB storage and 8 GB RAM, which number stores your movies and code files?',
          hi: 'Agar aapke paas 500 GB storage aur 8 GB RAM hai, toh movies aur code files kahan save hoti hain?',
          gu: 'જો તમારી પાસે 500 GB સ્ટોરેજ અને 8 GB RAM હોય, તો મૂવીઝ અને કોડ ફાઇલો ક્યાં સેવ થાય છે?',
        },
        options: [
          { en: '500 GB Storage (SSD/HDD)', hi: '500 GB Storage (SSD/HDD)', gu: '500 GB સ્ટોરેજ (SSD/HDD)' },
          { en: '8 GB RAM', hi: '8 GB RAM', gu: '8 GB RAM' },
          { en: 'CPU Cache', hi: 'CPU Cache', gu: 'CPU કેશ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Files and folders live in permanent storage (SSD/HDD).',
          hi: 'Saari files aur folders permanent storage (SSD/HDD) mein save rehte hain.',
          gu: 'બધી ફાઇલો અને ફોલ્ડર્સ કાયમી સ્ટોરેજ (SSD/HDD) માં સચવાય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-gen-gpu-psu-fan',
    order: 7,
    title: {
      en: 'Processor Generation, Graphics Card, Power Supply & Cooling Fan',
      hi: 'Processor Generation, GPU, Power Supply aur Cooling Fan',
      gu: 'પ્રોસેસર જનરેશન, ગ્રાફિક્સ કાર્ડ, પાવર સપ્લાય અને કૂલિંગ ફેન',
    },
    category: 'hardware',
    durationMin: 6,
    diagramType: 'motherboard',
    simpleDefinition: {
      en: 'Processor generation tells how new a CPU is; GPU draws visuals/AI math; PSU supplies safe electricity; Fan prevents overheating.',
      hi: 'Generation batati hai CPU kitna latest hai; GPU graphics aur AI math chalata hai; PSU safe electricity deta hai; Fan overheat hone se bachata hai.',
      gu: 'પ્રોસેસર જનરેશન બતાવે છે CPU કેટલું નવું છે; GPU ગ્રાફિક્સ/AI ગણતરી કરે છે; PSU સુરક્ષિત વીજળી આપે છે; ફેન વધુ ગરમી અટકાવે છે.',
    },
    realLifeExample: {
      en: 'In a car: Generation is the model year, GPU is the turbo for tough roads, PSU is the fuel tank, and Fan is the radiator cooling the engine.',
      hi: 'Car ki tarah: Generation model year hai, GPU tough roads ka turbo hai, PSU fuel tank hai, aur Fan engine thanda rakhne wala radiator hai.',
      gu: 'કારની જેમ: જનરેશન એટલે મોડલનું વર્ષ, GPU એટલે ટર્બો એન્જિન, PSU એટલે ફ્યુઅલ ટેન્ક અને ફેન એટલે એન્જિન ઠંડું રાખતું રેડિયેટર.',
    },
    whyItMatters: {
      en: 'Never buy an "i7" laptop without checking generation! An i3 12th Gen is often faster than an i7 4th Gen.',
      hi: 'Bina generation check kiye kabhi purana i7 laptop mat kharido! Naya i3 (12th Gen) purane i7 (4th Gen) se fast ho sakta hai.',
      gu: 'જનરેશન તપાસ્યા વિના ક્યારેય જૂનું "i7" લેપટોપ ન ખરીદો! નવું i3 (12th Gen) ઘણીવાર જૂના i7 (4th Gen) કરતાં ઝડપી હોય છે.',
    },
    keySpecs: [
      {
        label: 'Generation',
        detail: {
          en: 'In Intel Core i5-1235U, the "12" after the dash means 12th Generation.',
          hi: 'Intel Core i5-1235U mein dash ke baad "12" ka matlab 12th Generation hai.',
          gu: 'Intel Core i5-1235U માં ડેશ પછીનો "12" આંકડો 12th જનરેશન દર્શાવે છે.',
        },
      },
      {
        label: 'Graphics Card (GPU)',
        detail: {
          en: 'Integrated GPU handles normal coding/video; Dedicated GPU helps 3D, video editing, AI.',
          hi: 'Integrated GPU normal coding/video ke liye kaafi hai; Dedicated GPU 3D, editing aur AI mein help karta hai.',
          gu: 'ઇન્ટિગ્રેટેડ GPU સામાન્ય કોડિંગ/વીડિયો માટે પૂરતું છે; ડેડિકેટેડ GPU 3D, વીડિયો એડિટિંગ અને AI માટે જરૂરી છે.',
        },
      },
      {
        label: 'Power Supply & Cooling',
        detail: {
          en: 'Never block laptop air vents on a bed/pillow; dust & heat slow down your CPU.',
          hi: 'Laptop ko bed ya pillow par rakh kar air vents block mat karo — heat aur dust se speed slow ho jati hai.',
          gu: 'લેપટોપને પથારી કે ઓશીકા પર મૂકીને હવાના છિદ્રો બંધ ન કરો; ગરમી અને ધૂળથી CPU ધીમું પડી જાય છે.',
        },
      },
    ],
    practicalTask: {
      en: 'Look at a laptop ad online and decode the processor generation (e.g., i5-1335U -> 13th Gen).',
      hi: 'Online kisi laptop listing mein processor ka naam padho aur uski exact generation decode karo (jaise i5-1335U -> 13th Gen).',
      gu: 'ઓનલાઇન કોઈ લેપટોપની જાહેરાત જુઓ અને તેમાં પ્રોસેસરની જનરેશન ઓળખો (દા.ત., i5-1335U -> 13th Gen).',
    },
    videoScriptSummary: {
      en: '55s Guide: How to read Intel/AMD processor numbers so you never get fooled by shopkeepers.',
      hi: '55s Guide: Intel/AMD processor numbers padhna seekho taaki shopkeeper aapko purana model na chipka sake.',
      gu: '55 સેકન્ડ ગાઇડ: Intel/AMD પ્રોસેસર નંબર વાંચતા શીખો જેથી દુકાનદાર તમને જૂનું મોડલ ન પધરાવી દે.',
    },
    quiz: [
      {
        id: 'q7-1',
        question: {
          en: 'In "Intel Core i5-1240P", which generation is the processor?',
          hi: '"Intel Core i5-1240P" kaun si generation ka processor hai?',
          gu: '"Intel Core i5-1240P" કઈ જનરેશનનું પ્રોસેસર છે?',
        },
        options: [
          { en: '12th Generation', hi: '12th Generation', gu: '12મી જનરેશન' },
          { en: '5th Generation', hi: '5th Generation', gu: '5મી જનરેશન' },
          { en: '40th Generation', hi: '40th Generation', gu: '40મી જનરેશન' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The digits right after "i5-" (12) tell you it is 12th Generation.',
          hi: 'Dash ke baad ke digits (12) batate hain ki ye 12th Generation hai.',
          gu: '"i5-" પછીના અંકો (12) બતાવે છે કે આ 12મી જનરેશનનું પ્રોસેસર છે.',
        },
      },
      {
        id: 'q7-2',
        question: {
          en: 'Why shouldn’t you keep a running laptop directly on a soft bedsheet or pillow?',
          hi: 'Chalte hue laptop ko seedhe bedsheet ya takiye par kyun nahi rakhna chahiye?',
          gu: 'ચાલુ લેપટોપને સીધું પથારી કે ઓશીકા પર કેમ ન રાખવું જોઈએ?',
        },
        options: [
          {
            en: 'It blocks the cooling fan vents and causes overheating',
            hi: 'Isse cooling fan vents block ho jate hain aur laptop overheat hota hai',
            gu: 'તે કૂલિંગ ફેનની હવાના રસ્તા બંધ કરે છે અને ઓવરહિટિંગ થાય છે',
          },
          { en: 'It deletes Python files', hi: 'Isse Python files delete ho jati hain', gu: 'તેનાથી Python ફાઇલો ડિલીટ થઈ જાય છે' },
          { en: 'It changes the wallpaper', hi: 'Isse wallpaper badal jata hai', gu: 'તેનાથી વોલપેપર બદલાઈ જાય છે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Airflow is required to keep the CPU cool.',
          hi: 'CPU ko thanda rakhne ke liye neeche se clean airflow zaroori hota hai.',
          gu: 'CPU ને ઠંડું રાખવા માટે યોગ્ય હવાની અવરજવર જરૂરી છે.',
        },
      },
      {
        id: 'q7-3',
        question: {
          en: 'What does a Power Supply Unit (PSU) do in a desktop PC?',
          hi: 'Desktop PC mein Power Supply Unit (PSU) kya kaam karta hai?',
          gu: 'ડેસ્કટોપ PC માં પાવર સપ્લાય યુનિટ (PSU) શું કામ કરે છે?',
        },
        options: [
          {
            en: 'Converts wall electricity into safe low-voltage power for PC parts',
            hi: 'Wall socket ki bijli ko PC parts ke liye safe low-voltage power mein convert karta hai',
            gu: 'દીવાલની વીજળીને PC ના પાર્ટ્સ માટે સુરક્ષિત લો-વોલ્ટેજ પાવરમાં ફેરવે છે',
          },
          { en: 'Connects to Wi-Fi', hi: 'Wi-Fi se connect karta hai', gu: 'Wi-Fi સાથે જોડે છે' },
          { en: 'Draws graphics on screen', hi: 'Screen par graphics draw karta hai', gu: 'સ્ક્રીન પર ગ્રાફિક્સ બનાવે છે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'PSU regulates and delivers clean electrical power to every component.',
          hi: 'PSU har part ko balanced aur safe electrical power pahunchata hai.',
          gu: 'PSU દરેક કોમ્પોનન્ટને નિયંત્રિત અને સુરક્ષિત ઇલેક્ટ્રિક પાવર પહોંચાડે છે.',
        },
      },
    ],
  },
  {
    id: 'comp-os-win-mac-linux',
    order: 8,
    title: {
      en: 'Operating System: Windows vs macOS vs Linux',
      hi: 'Operating System: Windows vs macOS vs Linux',
      gu: 'ઓપરેટિંગ સિસ્ટમ: Windows vs macOS vs Linux',
    },
    category: 'software',
    durationMin: 5,
    diagramType: 'os',
    simpleDefinition: {
      en: 'An Operating System (OS) is the master software that manages hardware and lets humans use apps easily.',
      hi: 'Operating System (OS) master software hai jo hardware ko manage karta hai aur humans ko apps chalane deta hai.',
      gu: 'ઓપરેટિંગ સિસ્ટમ (OS) એ મુખ્ય સોફ્ટવેર છે જે હાર્ડવેરનું સંચાલન કરે છે અને માણસોને એપ્સ સરળતાથી વાપરવા દે છે.',
    },
    realLifeExample: {
      en: 'Hardware is a car engine and wheels; the Operating System is the steering wheel, pedals, and dashboard that let you drive it.',
      hi: 'Hardware car ka engine aur wheels hai; Operating System steering wheel, pedals aur dashboard hai jisse aap car chalate ho.',
      gu: 'હાર્ડવેર એ કારનું એન્જિન અને પૈડાં છે; ઓપરેટિંગ સિસ્ટમ એ સ્ટીયરિંગ વ્હીલ અને ડેશબોર્ડ છે જેનાથી તમે કાર ચલાવો છો.',
    },
    whyItMatters: {
      en: 'Windows powers most Indian offices, Linux powers cloud servers & cybersecurity, and macOS runs on Apple laptops.',
      hi: 'India ke mostly offices mein Windows, cloud servers & cybersecurity mein Linux, aur Apple MacBooks par macOS chalta hai.',
      gu: 'ભારતની મોટાભાગની ઓફિસોમાં Windows, ક્લાઉડ સર્વર્સ અને સાયબર સિક્યોરિટીમાં Linux, અને Apple લેપટોપમાં macOS વપરાય છે.',
    },
    keySpecs: [
      {
        label: 'Windows',
        detail: {
          en: 'Most popular for beginners, Excel, offices, and college laptops.',
          hi: 'Beginners, Excel, offices aur college laptops ke liye sabse common OS.',
          gu: 'શરૂઆત કરનારા, Excel, ઓફિસો અને કોલેજ લેપટોપ માટે સૌથી વધુ લોકપ્રિય.',
        },
      },
      {
        label: 'Linux (Ubuntu/Mint)',
        detail: {
          en: 'Free, open-source, lightweight, loved by developers & servers.',
          hi: 'Bilkul free, open-source, lightweight aur developers & servers ka favorite.',
          gu: 'ફ્રી, ઓપન-સોર્સ, હલકું અને ડેવલપર્સ તથા સર્વર્સનું પ્રિય.',
        },
      },
      {
        label: 'macOS',
        detail: {
          en: 'Apple’s smooth OS found only on MacBooks and iMacs.',
          hi: 'Apple ka smooth OS jo sirf MacBooks aur iMacs par aata hai.',
          gu: 'Apple ની સ્મૂધ OS જે ફક્ત MacBook અને iMac પર જ મળે છે.',
        },
      },
    ],
    practicalTask: {
      en: 'Check which OS and version your computer or phone is running right now.',
      hi: 'Check karo ki aapka laptop ya phone abhi kaun sa OS aur version chala raha hai.',
      gu: 'તમારું કોમ્પ્યુટર કે ફોન અત્યારે કઈ OS અને કયું વર્ઝન ચલાવી રહ્યું છે તે તપાસો.',
    },
    videoScriptSummary: {
      en: '45s Overview: Comparing Windows 11, Ubuntu Linux, and macOS desktops side by side.',
      hi: '45s Overview: Windows 11, Ubuntu Linux aur macOS desktops ka side-by-side tour.',
      gu: '45 સેકન્ડ ઝલક: Windows 11, Ubuntu Linux અને macOS ડેસ્કટોપની સાથે સરખામણી.',
    },
    quiz: [
      {
        id: 'q8-1',
        question: {
          en: 'Which operating system is completely free and open-source?',
          hi: 'Inme se kaun sa Operating System bilkul free aur open-source hai?',
          gu: 'નીચેનામાંથી કઈ ઓપરેટિંગ સિસ્ટમ સંપૂર્ણપણે ફ્રી અને ઓપન-સોર્સ છે?',
        },
        options: [
          { en: 'Linux', hi: 'Linux', gu: 'લિનક્સ (Linux)' },
          { en: 'Windows 11 Pro', hi: 'Windows 11 Pro', gu: 'Windows 11 Pro' },
          { en: 'macOS', hi: 'macOS', gu: 'macOS' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Linux is free, open-source, and runs most of the world’s web servers.',
          hi: 'Linux free hai, open-source hai aur duniya ke mostly web servers chalata hai.',
          gu: 'Linux ફ્રી અને ઓપન-સોર્સ છે અને દુનિયાના મોટાભાગના વેબ સર્વર્સ ચલાવે છે.',
        },
      },
      {
        id: 'q8-2',
        question: {
          en: 'Can an app run on a computer without an Operating System?',
          hi: 'Kya bina Operating System ke koi normal app computer par chal sakta hai?',
          gu: 'શું ઓપરેટિંગ સિસ્ટમ વગર કોમ્પ્યુટરમાં કોઈ એપ ચાલી શકે?',
        },
        options: [
          {
            en: 'No, apps need the OS to talk to hardware',
            hi: 'Nahi, apps ko hardware se baat karne ke liye OS chahiye',
            gu: 'ના, એપ્સને હાર્ડવેર સાથે કામ કરવા માટે OS ની જરૂર હોય છે',
          },
          { en: 'Yes, Excel works without an OS', hi: 'Haan, Excel bina OS ke chalta hai', gu: 'હા, Excel OS વગર ચાલે છે' },
          { en: 'Only on Tuesdays', hi: 'Sirf Tuesday ko', gu: 'ફક્ત મંગળવારે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The OS gives apps access to screen, memory, keyboard, and storage.',
          hi: 'OS hi apps ko screen, memory, keyboard aur storage ka access deta hai.',
          gu: 'OS જ એપ્સને સ્ક્રીન, મેમરી, કીબોર્ડ અને સ્ટોરેજ વાપરવાની સુવિધા આપે છે.',
        },
      },
      {
        id: 'q8-3',
        question: {
          en: 'Android on smartphones is built on top of which OS kernel?',
          hi: 'Smartphones ka Android kis OS kernel ke upar bana hai?',
          gu: 'સ્માર્ટફોનનું Android કઈ OS કર્નેલ પર આધારિત છે?',
        },
        options: [
          { en: 'Linux', hi: 'Linux', gu: 'Linux' },
          { en: 'MS-DOS', hi: 'MS-DOS', gu: 'MS-DOS' },
          { en: 'macOS', hi: 'macOS', gu: 'macOS' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Android uses the Linux kernel underneath!',
          hi: 'Android bhi andar se Linux kernel par hi chalta hai!',
          gu: 'Android અંદરથી Linux કર્નેલનો જ ઉપયોગ કરે છે!',
        },
      },
    ],
  },
  {
    id: 'comp-peripherals-ports',
    order: 9,
    title: {
      en: 'Peripherals, Mice Types & Ports (USB, HDMI, Audio, Charging)',
      hi: 'Monitor, Keyboard, Mouse, Printer aur Ports (USB, HDMI, Audio)',
      gu: 'પેરિફેરલ્સ, માઉસના પ્રકાર અને પોર્ટ્સ (USB, HDMI, ઓડિયો, ચાર્જિંગ)',
    },
    category: 'hardware',
    durationMin: 6,
    diagramType: 'ports',
    image: '/src/assets/images/diagram_desktop_ports_1795003776211.jpg',
    simpleDefinition: {
      en: 'Peripherals are outside devices plugged into your computer through ports like USB, HDMI, and audio jacks.',
      hi: 'Peripherals woh bahari devices hain (mouse, keyboard, monitor, printer) jinhe USB, HDMI aur audio ports ke through connect karte hain.',
      gu: 'પેરિફેરલ્સ એ બહારના ઉપકરણો છે (માઉસ, કીબોર્ડ, મોનિટર, પ્રિન્ટર) જેને USB, HDMI અને ઓડિયો જેક દ્વારા કોમ્પ્યુટર સાથે જોડવામાં આવે છે.',
    },
    realLifeExample: {
      en: 'Ports are like wall electrical sockets — each socket has a specific shape so only the matching plug fits.',
      hi: 'Ports ghar ke electric sockets jaise hote hain — har port ka alag shape hota hai taaki sahi cable sahi jagah lage.',
      gu: 'પોર્ટ્સ દીવાલના ઇલેક્ટ્રિક સોકેટ જેવા હોય છે — દરેક સોકેટનો ચોક્કસ આકાર હોય છે જેથી માત્ર મેચિંગ પ્લગ જ ફિટ થાય.',
    },
    whyItMatters: {
      en: 'Knowing wired vs wireless (2.4GHz USB dongle) vs Bluetooth mouse and USB-C vs HDMI saves confusion during interviews or office setup.',
      hi: 'Wired vs wireless dongle vs Bluetooth mouse aur USB-C vs HDMI ka farq jaanne se office setup ya interview mein confusion nahi hota.',
      gu: 'વાયર્ડ vs વાયરલેસ (2.4GHz ડોંગલ) vs બ્લૂટૂથ માઉસ અને USB-C vs HDMI ની સમજ ઓફિસ સેટઅપ અને ઇન્ટરવ્યુમાં ખૂબ ઉપયોગી છે.',
    },
    keySpecs: [
      {
        label: 'Wired vs Wireless vs Bluetooth Mouse',
        detail: {
          en: 'Wired uses USB cable (no battery needed); Wireless uses a tiny USB receiver; Bluetooth connects directly without taking a USB port.',
          hi: 'Wired cable se lagta hai (no battery); Wireless mein chhota USB dongle lagta hai; Bluetooth bina dongle seedha connect hota hai.',
          gu: 'વાયર્ડમાં USB કેબલ વપરાય; વાયરલેસમાં નાનું USB રિસીવર લાગે; બ્લૂટૂથ USB પોર્ટ રોક્યા વગર સીધું જોડાય.',
        },
      },
      {
        label: 'USB-A & USB-C',
        detail: {
          en: 'USB-A is rectangular; USB-C is small, oval, reversible, used for fast data and charging.',
          hi: 'USB-A rectangular hota hai; USB-C chhota, oval aur reversible (dono side se lagne wala) fast port hai.',
          gu: 'USB-A ચોરસ હોય છે; USB-C નાનો, બંને બાજુથી લાગી શકે તેવો અને ફાસ્ટ ડેટા તથા ચાર્જિંગ માટે વપરાય છે.',
        },
      },
      {
        label: 'HDMI & Audio Jack',
        detail: {
          en: 'HDMI sends video + sound to TVs/monitors; 3.5mm jack connects wired earphones.',
          hi: 'HDMI TV/monitor par video aur audio dono bhejta hai; 3.5mm jack wired earphones ke liye hota hai.',
          gu: 'HDMI ટીવી/મોનિટર પર વીડિયો અને અવાજ બંને મોકલે છે; 3.5mm જેકમાં વાયર્ડ ઇયરફોન લાગે છે.',
        },
      },
    ],
    practicalTask: {
      en: 'Inspect the sides of a laptop or phone and name every port you see.',
      hi: 'Kisi laptop ya phone ke sides check karo aur har port ka naam pehchano.',
      gu: 'લેપટોપ કે ફોનની બાજુઓ તપાસો અને દરેક પોર્ટનું નામ ઓળખો.',
    },
    videoScriptSummary: {
      en: '50s Walkthrough: Plugging in HDMI, USB-A, USB-C, and pairing a Bluetooth mouse.',
      hi: '50s Walkthrough: HDMI, USB-A, USB-C connect karna aur Bluetooth mouse pair karna.',
      gu: '50 સેકન્ડ ગાઇડ: HDMI, USB-A, USB-C લગાવવું અને બ્લૂટૂથ માઉસ પેર કરવું.',
    },
    quiz: [
      {
        id: 'q9-1',
        question: {
          en: 'Which cable sends BOTH HD video and audio to a TV or projector?',
          hi: 'TV ya projector par HD video aur audio dono bhejne ke liye kaun si cable lagti hai?',
          gu: 'ટીવી કે પ્રોજેક્ટર પર HD વીડિયો અને ઓડિયો બંને મોકલવા કયો કેબલ વપરાય છે?',
        },
        options: [
          { en: 'HDMI cable', hi: 'HDMI cable', gu: 'HDMI કેબલ' },
          { en: '3.5mm audio cable', hi: '3.5mm audio cable', gu: '3.5mm ઓડિયો કેબલ' },
          { en: 'Power cord', hi: 'Power cord', gu: 'પાવર કોર્ડ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'HDMI carries high-definition video and sound in a single cable.',
          hi: 'HDMI ek hi cable mein HD video aur sound dono le jata hai.',
          gu: 'HDMI એક જ કેબલમાં હાઇ-ડેફિનિશન વીડિયો અને અવાજ બંને લઈ જાય છે.',
        },
      },
      {
        id: 'q9-2',
        question: {
          en: 'Which mouse needs NO cable and NO USB dongle?',
          hi: 'Kaun se mouse ko na cable chahiye na hi USB dongle?',
          gu: 'કયા માઉસને ન કેબલની જરૂર પડે છે કે ન USB ડોંગલની?',
        },
        options: [
          { en: 'Bluetooth mouse', hi: 'Bluetooth mouse', gu: 'બ્લૂટૂથ માઉસ' },
          { en: 'Wired USB mouse', hi: 'Wired USB mouse', gu: 'વાયર્ડ USB માઉસ' },
          { en: '2.4GHz dongle mouse', hi: '2.4GHz dongle mouse', gu: '2.4GHz ડોંગલ માઉસ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Bluetooth mice connect directly to your laptop’s built-in Bluetooth radio.',
          hi: 'Bluetooth mouse seedhe laptop ke built-in Bluetooth se connect hota hai.',
          gu: 'બ્લૂટૂથ માઉસ સીધું જ લેપટોપના ઇનબિલ્ટ બ્લૂટૂથ સાથે જોડાય છે.',
        },
      },
      {
        id: 'q9-3',
        question: {
          en: 'Which USB port can be plugged in either way up?',
          hi: 'Kaun sa USB port dono side se (seedha ya ulta) lag jata hai?',
          gu: 'કયો USB પોર્ટ બંને બાજુથી સરળતાથી લગાવી શકાય છે?',
        },
        options: [
          { en: 'USB-C', hi: 'USB-C', gu: 'USB-C' },
          { en: 'USB-A', hi: 'USB-A', gu: 'USB-A' },
          { en: 'HDMI', hi: 'HDMI', gu: 'HDMI' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'USB-C is symmetric and reversible.',
          hi: 'USB-C symmetric aur reversible hota hai.',
          gu: 'USB-C સમપ્રમાણ (symmetric) અને રિવર્સિબલ હોય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-connectivity-net',
    order: 10,
    title: {
      en: 'Bluetooth, Wi-Fi, The Internet & Web Browsers',
      hi: 'Bluetooth, Wi-Fi, Internet aur Web Browsers',
      gu: 'બ્લૂટૂથ, Wi-Fi, ઇન્ટરનેટ અને વેબ બ્રાઉઝર્સ',
    },
    category: 'connectivity',
    durationMin: 5,
    diagramType: 'network',
    simpleDefinition: {
      en: 'Bluetooth connects nearby devices (10m); Wi-Fi connects to a router wirelessly; the Internet connects computers worldwide; a Browser opens websites.',
      hi: 'Bluetooth paas ke devices connect karta hai; Wi-Fi router se wireless network deta hai; Internet duniya bhar ke PCs ko jodta hai; Browser websites kholta hai.',
      gu: 'બ્લૂટૂથ નજીકના ઉપકરણોને જોડે છે; Wi-Fi રાઉટરથી વાયરલેસ કનેક્શન આપે છે; ઇન્ટરનેટ દુનિયાના કોમ્પ્યુટરોને જોડે છે; બ્રાઉઝર વેબસાઇટ્સ ખોલે છે.',
    },
    realLifeExample: {
      en: 'Bluetooth is whispering to a friend next to you; Wi-Fi is talking across your home; the Internet is the national highway network; a Browser is the car you drive on websites.',
      hi: 'Bluetooth paas baithe dost se baat hai; Wi-Fi ghar ke andar ka network hai; Internet desh ki highways hain; aur Browser (Chrome/Edge) aapki car hai.',
      gu: 'બ્લૂટૂથ એટલે બાજુમાં બેઠેલા મિત્ર સાથે વાત; Wi-Fi એટલે ઘરનું નેટવર્ક; ઇન્ટરનેટ એટલે હાઇવે નેટવર્ક; અને બ્રાઉઝર એટલે વેબસાઇટ પર ફરવાની કાર.',
    },
    whyItMatters: {
      en: 'Knowing the difference between "No Wi-Fi" and "Website is down" lets you troubleshoot internet problems calmly.',
      hi: '"No Wi-Fi" aur "Website down" ke beech ka farq samajhne se aap net issue aaram se fix kar sakte ho.',
      gu: '"No Wi-Fi" અને "વેબસાઇટ બંધ છે" વચ્ચેનો તફાવત જાણવાથી તમે ઇન્ટરનેટની સમસ્યા શાંતિથી ઉકેલી શકો છો.',
    },
    practicalTask: {
      en: 'Open your browser (Chrome or Edge), type https://docs.python.org, and bookmark it with Ctrl + D.',
      hi: 'Apna browser kholo, https://docs.python.org open karo aur Ctrl + D se bookmark save karo.',
      gu: 'તમારું બ્રાઉઝર ખોલો, https://docs.python.org લખો અને Ctrl + D વડે તેને બુકમાર્ક કરો.',
    },
    videoScriptSummary: {
      en: '45s Animation: How a website request travels from your laptop -> Wi-Fi router -> Internet -> Server and back.',
      hi: '45s Animation: Kaise aapki website request laptop -> Wi-Fi router -> Internet -> Server tak jaakar wapas aati hai.',
      gu: '45 સેકન્ડ એનિમેશન: વેબસાઇટની વિનંતી લેપટોપ -> Wi-Fi રાઉટર -> ઇન્ટરનેટ -> સર્વર સુધી કેવી રીતે પહોંચે છે.',
    },
    quiz: [
      {
        id: 'q10-1',
        question: {
          en: 'Which technology is best for connecting wireless earphones to your phone?',
          hi: 'Phone se wireless earphones connect karne ke liye kya best hai?',
          gu: 'ફોન સાથે વાયરલેસ ઇયરફોન જોડવા માટે કઈ ટેક્નોલોજી વપરાય છે?',
        },
        options: [
          { en: 'Bluetooth', hi: 'Bluetooth', gu: 'બ્લૂટૂથ (Bluetooth)' },
          { en: 'HDMI', hi: 'HDMI', gu: 'HDMI' },
          { en: 'Task Manager', hi: 'Task Manager', gu: 'ટાસ્ક મેનેજર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Bluetooth is built for short-range low-power audio and accessories.',
          hi: 'Bluetooth short-range audio aur accessories ke liye bana hota hai.',
          gu: 'બ્લૂટૂથ ઓછા અંતરના ઓડિયો અને એક્સેસરીઝ માટે બનેલું છે.',
        },
      },
      {
        id: 'q10-2',
        question: {
          en: 'What is Google Chrome or Microsoft Edge?',
          hi: 'Google Chrome ya Microsoft Edge kya hote hain?',
          gu: 'Google Chrome અને Microsoft Edge શું છે?',
        },
        options: [
          { en: 'Web Browsers', hi: 'Web Browsers', gu: 'વેબ બ્રાઉઝર્સ' },
          { en: 'Operating Systems', hi: 'Operating Systems', gu: 'ઓપરેટિંગ સિસ્ટમ્સ' },
          { en: 'Antivirus hardware', hi: 'Antivirus hardware', gu: 'એન્ટિવાયરસ હાર્ડવેર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Browsers are apps that fetch and display web pages.',
          hi: 'Web Browsers woh apps hain jo websites fetch karke dikhati hain.',
          gu: 'બ્રાઉઝર્સ એવી એપ્સ છે જે વેબ પેજ લાવે છે અને સ્ક્રીન પર બતાવે છે.',
        },
      },
      {
        id: 'q10-3',
        question: {
          en: 'If Wi-Fi shows "Connected, No Internet", where is the issue usually?',
          hi: 'Agar Wi-Fi "Connected, No Internet" dikhaye, toh problem mostly kahan hoti hai?',
          gu: 'જો Wi-Fi "Connected, No Internet" બતાવે, તો સામાન્ય રીતે સમસ્યા ક્યાં હોય છે?',
        },
        options: [
          {
            en: 'Between the router and your internet provider (ISP)',
            hi: 'Router aur aapke internet provider (ISP) ke beech',
            gu: 'રાઉટર અને તમારા ઇન્ટરનેટ પ્રોવાઇડર (ISP) ની વચ્ચે',
          },
          { en: 'Your keyboard is broken', hi: 'Aapka keyboard kharab hai', gu: 'તમારું કીબોર્ડ ખરાબ છે' },
          { en: 'Your monitor needs cleaning', hi: 'Monitor clean karne ki zaroorat hai', gu: 'મોનિટર સાફ કરવાની જરૂર છે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Your laptop reaches the router fine, but the router has no outside internet connection.',
          hi: 'Laptop router se connected hai, par router ke aage ISP se internet nahi aa raha.',
          gu: 'તમારું લેપટોપ રાઉટર સુધી જોડાયેલું છે, પણ રાઉટરમાં આગળથી ઇન્ટરનેટ આવતું નથી.',
        },
      },
    ],
  },
  {
    id: 'comp-apps-files-folders',
    order: 11,
    title: {
      en: 'Apps, Files, Folders & File Extensions',
      hi: 'Apps, Files, Folders aur File Extensions',
      gu: 'એપ્સ, ફાઇલો, ફોલ્ડર્સ અને ફાઇલ એક્સટેન્શન',
    },
    category: 'daily-use',
    durationMin: 5,
    diagramType: 'os',
    simpleDefinition: {
      en: 'An App is a tool that performs a job; a File is a saved document/photo/code; a Folder is a box that organizes files.',
      hi: 'App ek software tool hai; File aapka saved data (photo, code, notes) hai; Folder files ko organize rakhne wala box hai.',
      gu: 'એપ એક કામ કરતું ટૂલ છે; ફાઇલ તમારો સેવ કરેલો ડેટા (ફોટો, કોડ) છે; ફોલ્ડર ફાઇલોને વ્યવસ્થિત રાખવાનું બોક્સ છે.',
    },
    realLifeExample: {
      en: 'A Folder is a school bag, Files are individual notebooks inside it, and file extensions (.pdf, .xlsx, .py) are subject labels on the notebook cover.',
      hi: 'Folder ek school bag jaisa hai, Files uske andar ki notebooks hain, aur extensions (.pdf, .xlsx, .py) cover par likhe subject ke naam hain.',
      gu: 'ફોલ્ડર એ સ્કૂલ બેગ જેવું છે, ફાઇલો તેની અંદરની નોટબુક છે અને એક્સટેન્શન (.pdf, .xlsx, .py) નોટબુક પર લખેલું વિષયનું નામ છે.',
    },
    whyItMatters: {
      en: 'Every Python file ends with `.py`, Excel with `.xlsx`, PDF with `.pdf`. Messy files cause lost assignments!',
      hi: 'Har Python file `.py` se aur Excel file `.xlsx` se end hoti hai. Clean folders rakhne se assignments kabhi nahi khote!',
      gu: 'દરેક Python ફાઇલ `.py` થી અને Excel ફાઇલ `.xlsx` થી પૂરી થાય છે. ફાઇલો વ્યવસ્થિત રાખવાથી કામ ક્યારેય ખોવાતું નથી!',
    },
    practicalTask: {
      en: 'Create a folder named "TechStart_Practice" on your Desktop and save a text file inside it.',
      hi: 'Apne Desktop par "TechStart_Practice" naam ka folder banao aur uske andar ek text file save karo.',
      gu: 'તમારા ડેસ્કટોપ પર "TechStart_Practice" નામનું ફોલ્ડર બનાવો અને તેમાં એક ટેક્સ્ટ ફાઇલ સેવ કરો.',
    },
    videoScriptSummary: {
      en: '40s Demo: Organizing messy downloads into clean Folders and reading `.py` vs `.exe` extensions.',
      hi: '40s Demo: Messy downloads ko clean folders mein set karna aur `.py` vs `.exe` extension pehchanna.',
      gu: '40 સેકન્ડ ડેમો: અસ્તવ્યસ્ત ડાઉનલોડ્સને સ્વચ્છ ફોલ્ડરમાં ગોઠવવું અને `.py` vs `.exe` ઓળખવું.',
    },
    quiz: [
      {
        id: 'q11-1',
        question: {
          en: 'What extension does a Python file have?',
          hi: 'Python program file ke end mein kaun sa extension hota hai?',
          gu: 'Python ફાઇલના અંતે કયું એક્સટેન્શન હોય છે?',
        },
        options: [
          { en: '.py', hi: '.py', gu: '.py' },
          { en: '.xlsx', hi: '.xlsx', gu: '.xlsx' },
          { en: '.jpg', hi: '.jpg', gu: '.jpg' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Python source files always end with .py.',
          hi: 'Python source files hamesha .py par end hoti hain.',
          gu: 'Python સોર્સ ફાઇલો હંમેશા .py થી પૂરી થાય છે.',
        },
      },
      {
        id: 'q11-2',
        question: {
          en: 'Can a folder contain other folders inside it?',
          hi: 'Kya ek folder ke andar aur folders ban sakte hain?',
          gu: 'શું એક ફોલ્ડરની અંદર બીજા ફોલ્ડર્સ બનાવી શકાય?',
        },
        options: [
          { en: 'Yes, they are called subfolders', hi: 'Haan, unhe subfolders kehte hain', gu: 'હા, તેને સબ-ફોલ્ડર્સ (subfolders) કહેવાય છે' },
          { en: 'No, only 1 level is allowed', hi: 'Nahi, sirf 1 level allowed hai', gu: 'ના, ફક્ત 1 જ લેવલ ચાલે' },
          { en: 'Only for music files', hi: 'Sirf music files ke liye', gu: 'ફક્ત ગીતોની ફાઇલો માટે' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Subfolders help organize projects cleanly.',
          hi: 'Subfolders se bade projects bhi super clean rehte hain.',
          gu: 'સબ-ફોલ્ડર્સ મોટા પ્રોજેક્ટ્સને વ્યવસ્થિત રાખવામાં મદદ કરે છે.',
        },
      },
      {
        id: 'q11-3',
        question: {
          en: 'Which file extension is used by Microsoft Excel?',
          hi: 'Microsoft Excel file ka extension kya hota hai?',
          gu: 'Microsoft Excel માં કયું ફાઇલ એક્સટેન્શન વપરાય છે?',
        },
        options: [
          { en: '.xlsx', hi: '.xlsx', gu: '.xlsx' },
          { en: '.mp3', hi: '.mp3', gu: '.mp3' },
          { en: '.png', hi: '.png', gu: '.png' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Modern Excel workbooks end with .xlsx.',
          hi: 'Modern Excel workbooks .xlsx se end hoti hain.',
          gu: 'આધુનિક Excel વર્કબુક .xlsx થી પૂરી થાય છે.',
        },
      },
    ],
  },
  {
    id: 'comp-taskmgr-antivirus-shot-keys',
    order: 12,
    title: {
      en: 'Task Manager, Antivirus, Screenshots & Shortcut Keys',
      hi: 'Task Manager, Antivirus, Screenshots aur Shortcut Keys',
      gu: 'ટાસ્ક મેનેજર, એન્ટિવાયરસ, સ્ક્રીનશોટ્સ અને શોર્ટકટ કીઝ',
    },
    category: 'daily-use',
    durationMin: 5,
    diagramType: 'os',
    simpleDefinition: {
      en: 'Task Manager shows what is slowing down your PC; Antivirus protects against malware; Screenshots capture your screen; Shortcuts save hours.',
      hi: 'Task Manager batata hai kaun sa app PC slow kar raha hai; Antivirus malware se bachata hai; Screenshot screen capture karta hai; Shortcuts hours bachate hain.',
      gu: 'ટાસ્ક મેનેજર બતાવે છે કે PC ને શું ધીમું પાડે છે; એન્ટિવાયરસ માલવેરથી બચાવે છે; સ્ક્રીનશોટ સ્ક્રીનનો ફોટો પાડે છે; શોર્ટકટ્સ સમય બચાવે છે.',
    },
    realLifeExample: {
      en: 'Task Manager is like a car mechanic checking which engine belt is stuck; Antivirus is your home security guard.',
      hi: 'Task Manager car mechanic jaisa hai jo check karta hai kya hang hua; Antivirus ghar ka security guard hai.',
      gu: 'ટાસ્ક મેનેજર કાર મિકેનિક જેવું છે જે તપાસે છે કે કયું એન્જિન અટક્યું છે; એન્ટિવાયરસ ઘરના સિક્યોરિટી ગાર્ડ જેવું છે.',
    },
    whyItMatters: {
      en: 'Instead of pulling the power plug when an app freezes, you can calmly close that single app with Task Manager!',
      hi: 'App freeze hone par power plug nikalne ke bajay aap Task Manager se sirf usi app ko calmly close kar sakte ho!',
      gu: 'કોઈ એપ હેંગ થઈ જાય ત્યારે સીધું પાવર પ્લગ કાઢવાને બદલે તમે ટાસ્ક મેનેજરથી શાંતિથી ફક્ત તે એપને બંધ કરી શકો છો!',
    },
    practicalTask: {
      en: 'Press Windows + Shift + S to capture a screenshot of part of your screen, then paste it into Paint or Word.',
      hi: 'Windows + Shift + S dabakar screen ke kisi part ka screenshot lo, phir Paint ya Word mein paste karo.',
      gu: 'Windows + Shift + S દબાવીને સ્ક્રીનના કોઈ ભાગનો સ્ક્રીનશોટ લો અને Paint કે Word માં પેસ્ટ કરો.',
    },
    videoScriptSummary: {
      en: '45s Demo: Closing a frozen app via Ctrl+Shift+Esc and taking a fast partial screenshot.',
      hi: '45s Demo: Ctrl+Shift+Esc se frozen app close karna aur fast screenshot lena.',
      gu: '45 સેકન્ડ ડેમો: Ctrl+Shift+Esc વડે અટકેલી એપ બંધ કરવી અને ઝડપી સ્ક્રીનશોટ લેવો.',
    },
    quiz: [
      {
        id: 'q12-1',
        question: {
          en: 'Which shortcut opens Task Manager directly on Windows?',
          hi: 'Windows mein seedhe Task Manager kholne ka shortcut kya hai?',
          gu: 'Windows માં સીધું ટાસ્ક મેનેજર ખોલવાનો શોર્ટકટ કયો છે?',
        },
        options: [
          { en: 'Ctrl + Shift + Esc', hi: 'Ctrl + Shift + Esc', gu: 'Ctrl + Shift + Esc' },
          { en: 'Ctrl + B', hi: 'Ctrl + B', gu: 'Ctrl + B' },
          { en: 'Alt + F1', hi: 'Alt + F1', gu: 'Alt + F1' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Ctrl + Shift + Esc launches Task Manager immediately.',
          hi: 'Ctrl + Shift + Esc se turant Task Manager open ho jata hai.',
          gu: 'Ctrl + Shift + Esc તરત જ ટાસ્ક મેનેજર ખોલે છે.',
        },
      },
      {
        id: 'q12-2',
        question: {
          en: 'Which built-in antivirus comes free with Windows 10 and 11?',
          hi: 'Windows 10 aur 11 mein kaun sa built-in antivirus free aata hai?',
          gu: 'Windows 10 અને 11 સાથે કયું ઇનબિલ્ટ એન્ટિવાયરસ મફતમાં આવે છે?',
        },
        options: [
          {
            en: 'Windows Security (Microsoft Defender)',
            hi: 'Windows Security (Microsoft Defender)',
            gu: 'Windows Security (Microsoft Defender)',
          },
          { en: 'Notepad', hi: 'Notepad', gu: 'નોટપેડ' },
          { en: 'Calculator', hi: 'Calculator', gu: 'કેલ્ક્યુલેટર' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Microsoft Defender protects Windows automatically without buying extra software.',
          hi: 'Microsoft Defender bina extra paise kharch kiye Windows ko safe rakhta hai.',
          gu: 'Microsoft Defender વધારાનું સોફ્ટવેર ખરીદ્યા વિના આપમેળે Windows ને સુરક્ષિત રાખે છે.',
        },
      },
      {
        id: 'q12-3',
        question: {
          en: 'Which shortcut opens the Snipping Tool for taking a custom screenshot?',
          hi: 'Custom area ka screenshot lene ke liye Snipping Tool ka shortcut kya hai?',
          gu: 'મનપસંદ ભાગનો સ્ક્રીનશોટ લેવા Snipping Tool નો શોર્ટકટ કયો છે?',
        },
        options: [
          { en: 'Windows + Shift + S', hi: 'Windows + Shift + S', gu: 'Windows + Shift + S' },
          { en: 'Ctrl + P', hi: 'Ctrl + P', gu: 'Ctrl + P' },
          { en: 'Ctrl + Z', hi: 'Ctrl + Z', gu: 'Ctrl + Z' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Windows + Shift + S lets you drag and copy any region of your screen.',
          hi: 'Windows + Shift + S se aap screen ka koi bhi part drag karke capture kar sakte ho.',
          gu: 'Windows + Shift + S થી તમે સ્ક્રીનનો કોઈપણ ભાગ પસંદ કરીને કોપી કરી શકો છો.',
        },
      },
    ],
  },
];
