import { BadgeItem, CareerTrack, NewsItem, ProjectSpec, SuccessStory, UserProgress } from '../types';

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'proj-calculator',
    title: {
      en: 'Smart CLI Calculator',
      hi: 'Smart CLI Calculator',
      gu: 'સ્માર્ટ CLI કેલ્ક્યુલેટર',
    },
    level: 'Beginner',
    duration: '45 mins',
    topicsUsed: ['Variables', 'Input/Output', 'if/elif/else', 'try/except'],
    goal: {
      en: 'Build a crash-proof calculator supporting +, -, *, / with clear error messages.',
      hi: 'Ek crash-proof calculator banao jo +, -, *, / support kare aur 0 se divide karne par crash na ho.',
      gu: 'એક ક્રેશ-પ્રૂફ કેલ્ક્યુલેટર બનાવો જે +, -, *, / સપોર્ટ કરે અને 0 વડે ભાગવાથી ક્રેશ ન થાય.',
    },
    features: [
      {
        en: 'Reads two numbers and an operator',
        hi: 'Do numbers aur ek operator (+, -, *, /) input leta hai',
        gu: 'બે સંખ્યાઓ અને એક ઓપરેટર (+, -, *, /) વાંચે છે',
      },
      {
        en: 'Safely catches division by zero',
        hi: '0 se divide hone par safe error message dikhata hai',
        gu: '0 વડે ભાગાકાર થાય ત્યારે સુરક્ષિત એરર મેસેજ બતાવે છે',
      },
      {
        en: 'Handles invalid non-numeric inputs cleanly',
        hi: 'Galat non-numeric input aane par crash nahi hota',
        gu: 'ખોટું નોન-ન્યુમેરિક ઇનપુટ આવે તો પણ ક્રેશ થતું નથી',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Ask the user for two numbers using float(input()).',
        hi: 'float(input()) se user se do numbers lo.',
        gu: 'float(input()) વાપરીને યુઝર પાસેથી બે સંખ્યાઓ લો.',
      },
      {
        en: 'Ask for the operation (+, -, *, /).',
        hi: 'User se operator (+, -, *, /) pucho.',
        gu: 'ઓપરેશન (+, -, *, /) પૂછો.',
      },
      {
        en: 'Use if/elif/else to compute the result and check divisor != 0.',
        hi: 'if/elif/else se calculate karo aur check karo ki divisor != 0 ho.',
        gu: 'if/elif/else વડે પરિણામ ગણો અને તપાસો કે ભાજક != 0 છે.',
      },
    ],
    starterCode: 'def calculate(a, op, b):\n    if op == "+": return a + b\n    if op == "-": return a - b\n    if op == "*": return a * b\n    if op == "/":\n        return "Cannot divide by zero" if b == 0 else a / b\n    return "Unknown operator"\n\nprint(calculate(24, "+", 16))\nprint(calculate(10, "/", 0))',
    codeExplanation: {
      en: 'Separating calculation into a `calculate()` function makes it reusable and easy to test with automated inputs.',
      hi: 'Calculation ko `calculate()` function mein rakhne se code reusable aur test karne mein easy banta hai.',
      gu: 'ગણતરીને `calculate()` ફંક્શનમાં અલગ રાખવાથી તે ફરી વાપરી શકાય છે અને ટેસ્ટ કરવું સરળ બને છે.',
    },
    commonBugs: [
      {
        en: 'Forgetting `float()` causes `"5" + "3"` to return `"53"` instead of `8`.',
        hi: '`float()` lagana bhoolne se `"5" + "3"` ka output `8` ki jagah `"53"` aa jata hai.',
        gu: '`float()` લખવાનું ભૂલી જવાથી `"5" + "3"` નો જવાબ `8` ને બદલે `"53"` આવે છે.',
      },
      {
        en: 'Dividing by zero crashes the script if not checked first.',
        hi: 'Pehle zero check na karne par 0 se divide karte hi script crash ho jati hai.',
        gu: 'પહેલા શૂન્યની તપાસ ન કરવાથી 0 વડે ભાગતા જ પ્રોગ્રામ ક્રેશ થઈ જાય છે.',
      },
    ],
    testCases: [
      { input: '24, "+", 16', output: '40' },
      { input: '10, "/", 0', output: 'Cannot divide by zero' },
    ],
    improvementIdeas: [
      {
        en: 'Add percentage (%) and power (**) operations',
        hi: 'Percentage (%) aur power (**) operations add karo',
        gu: 'ટકાવારી (%) અને ઘાત (**) ઓપરેશન્સ ઉમેરો',
      },
      {
        en: 'Store a history list of past calculations',
        hi: 'Past calculations ki ek history list save karo',
        gu: 'જૂની ગણતરીઓની હિસ્ટ્રી લિસ્ટ સેવ કરો',
      },
    ],
    githubGuide: {
      en: 'Create repo `python-smart-calculator`, add `calculator.py` and a `README.md` with sample screenshots.',
      hi: 'GitHub par `python-smart-calculator` repo banao, `calculator.py` aur sample output ke saath `README.md` add karo.',
      gu: 'GitHub પર `python-smart-calculator` રેપો બનાવો, તેમાં `calculator.py` અને સેમ્પલ સ્ક્રીનશોટ્સ સાથે `README.md` ઉમેરો.',
    },
  },
  {
    id: 'proj-number-guess',
    title: {
      en: 'Number Guessing Game',
      hi: 'Number Guessing Game',
      gu: 'નંબર ગેસિંગ ગેમ',
    },
    level: 'Beginner',
    duration: '1 hour',
    topicsUsed: ['Loops', 'Conditions', 'Variables'],
    goal: {
      en: 'Create a game where players guess a secret number with "Too High" / "Too Low" hints.',
      hi: 'Ek game banao jahan player secret number guess kare aur har guess par "Too High" / "Too Low" hint mile.',
      gu: 'એવી ગેમ બનાવો જ્યાં ખેલાડી છુપાયેલો નંબર ધારે અને "Too High" / "Too Low" હિન્ટ મળે.',
    },
    features: [
      {
        en: 'Counts total attempts taken',
        hi: 'Total kitne attempts lage woh count karta hai',
        gu: 'કુલ કેટલા પ્રયાસો થયા તેની ગણતરી રાખે છે',
      },
      {
        en: 'Gives warm/cold feedback after each guess',
        hi: 'Har guess ke baad turant warm/cold direction batata hai',
        gu: 'દરેક અંદાજ પછી તરત જ સાચી દિશાનું માર્ગદર્શન આપે છે',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Set a secret target number (or use random.randint(1, 50)).',
        hi: '1 se 50 ke beech ek secret number set karo.',
        gu: '1 થી 50 ની વચ્ચે એક સિક્રેટ ટાર્ગેટ નંબર નક્કી કરો.',
      },
      {
        en: 'Run a while loop until guess == secret.',
        hi: 'Jab tak guess == secret na ho, while loop chalao.',
        gu: 'જ્યાં સુધી guess == secret ન થાય ત્યાં સુધી while લૂપ ચલાવો.',
      },
      {
        en: 'Print attempts count when solved.',
        hi: 'Sahi guess milne par total attempts count print karo.',
        gu: 'સાચો જવાબ મળે ત્યારે પ્રયાસોની સંખ્યા પ્રિન્ટ કરો.',
      },
    ],
    starterCode: 'secret = 27\nguesses = [15, 35, 27]\nfor attempt, g in enumerate(guesses, 1):\n    if g < secret:\n        print(f"Attempt {attempt}: {g} is Too Low")\n    elif g > secret:\n        print(f"Attempt {attempt}: {g} is Too High")\n    else:\n        print(f"Correct in {attempt} attempts!")\n        break',
    codeExplanation: {
      en: 'Using `enumerate(..., 1)` tracks attempt numbers cleanly without a manual counter.',
      hi: '`enumerate(..., 1)` bina manual counter ke attempt number 1, 2, 3 clean tarike se track karta hai.',
      gu: '`enumerate(..., 1)` મેન્યુઅલ કાઉન્ટર વગર પ્રયાસ નંબર 1, 2, 3 સરળતાથી ટ્રેક કરે છે.',
    },
    commonBugs: [
      {
        en: 'Infinite loop when forgetting `break` after winning.',
        hi: 'Jeetne ke baad `break` lagana bhoolne se loop infinite chalta rehta hai.',
        gu: 'જીત્યા પછી `break` મૂકવાનું ભૂલી જવાથી લૂપ અનંત ચાલ્યા કરે છે.',
      },
    ],
    testCases: [{ input: 'guesses = [15, 35, 27]', output: 'Correct in 3 attempts!' }],
    improvementIdeas: [
      {
        en: 'Add Easy (1-20) and Hard (1-100) difficulty modes',
        hi: 'Easy (1-20) aur Hard (1-100) difficulty modes add karo',
        gu: 'Easy (1-20) અને Hard (1-100) મુશ્કેલીના લેવલ ઉમેરો',
      },
    ],
    githubGuide: {
      en: 'Push to GitHub with a short GIF or terminal output example in README.',
      hi: 'README mein terminal output example ke saath GitHub par push karo.',
      gu: 'README માં ટર્મિનલ આઉટપુટના ઉદાહરણ સાથે GitHub પર અપલોડ કરો.',
    },
  },
  {
    id: 'proj-password-gen',
    title: {
      en: 'Strong Password Generator',
      hi: 'Strong Password Generator',
      gu: 'મજબૂત પાસવર્ડ જનરેટર',
    },
    level: 'Beginner',
    duration: '1 hour',
    topicsUsed: ['Strings', 'Loops', 'Lists', 'Functions'],
    goal: {
      en: 'Generate strong, non-guessable passwords mixing letters, digits, and symbols.',
      hi: 'Letters, digits aur symbols mix karke strong aur uncrackable passwords generate karne wala tool banao.',
      gu: 'અક્ષરો, અંકો અને ચિહ્નો મિક્સ કરીને મજબૂત અને સુરક્ષિત પાસવર્ડ બનાવવાનું ટૂલ બનાવો.',
    },
    features: [
      {
        en: 'Custom password length',
        hi: 'Apni marzi ki password length choose karne ka option',
        gu: 'મનપસંદ પાસવર્ડ લંબાઈ પસંદ કરવાની સુવિધા',
      },
      {
        en: 'Checks password strength score',
        hi: 'Password kitna strong hai uska strength score check karta hai',
        gu: 'પાસવર્ડની મજબૂતાઈનો સ્કોર તપાસે છે',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Combine uppercase, lowercase, digits, and special characters.',
        hi: 'Capital letters, small letters, digits aur special symbols combine karo.',
        gu: 'કેપિટલ અક્ષરો, સ્મોલ અક્ષરો, અંકો અને ખાસ ચિહ્નો ભેગા કરો.',
      },
      {
        en: 'Pick characters deterministically or via `random.choice()`.',
        hi: 'Loop ke through characters pick karke jodte jao.',
        gu: 'લૂપ દ્વારા અક્ષરો પસંદ કરીને પાસવર્ડમાં ઉમેરો.',
      },
    ],
    starterCode: 'def check_strength(pw):\n    has_digit = any(c.isdigit() for c in pw)\n    has_upper = any(c.isupper() for c in pw)\n    if len(pw) >= 10 and has_digit and has_upper:\n        return "Strong Password"\n    return "Weak — add length, digits & capitals"\n\nprint(check_strength("ChaiCode2026!"))',
    codeExplanation: {
      en: '`any(...)` checks efficiently if at least one character satisfies a rule.',
      hi: '`any(...)` fast check karta hai ki kam se kam ek character rule follow kar raha hai ya nahi.',
      gu: '`any(...)` ઝડપથી તપાસે છે કે ઓછામાં ઓછો એક અક્ષર નિયમ મુજબ છે કે નહીં.',
    },
    commonBugs: [
      {
        en: 'Creating passwords shorter than 8 characters.',
        hi: '8 characters se chhote passwords easily hack ho sakte hain.',
        gu: '8 અક્ષરથી નાના પાસવર્ડ સરળતાથી તૂટી શકે છે (નબળા હોય છે).',
      },
    ],
    testCases: [{ input: '"ChaiCode2026!"', output: 'Strong Password' }],
    improvementIdeas: [
      {
        en: 'Exclude confusing characters like 0/O and 1/l',
        hi: '0/O aur 1/l jaise confusing characters exclude karo',
        gu: '0/O અને 1/l જેવા ગૂંચવણભર્યા અક્ષરો દૂર કરો',
      },
    ],
    githubGuide: {
      en: 'Include safety tips in README so beginners learn cybersecurity too.',
      hi: 'README mein password safety tips likho taaki beginners cybersecurity bhi seekhein.',
      gu: 'README માં પાસવર્ડ સુરક્ષા ટિપ્સ પણ લખો જેથી બિગિનર્સ સાયબર સુરક્ષા શીખી શકે.',
    },
  },
  {
    id: 'proj-todo-list',
    title: {
      en: 'Daily Study To-Do List Manager',
      hi: 'Daily Study To-Do List Manager',
      gu: 'દૈનિક અભ્યાસ ટુ-ડુ લિસ્ટ મેનેજર',
    },
    level: 'Beginner',
    duration: '1 hour',
    topicsUsed: ['Lists', 'Dictionaries', 'Loops', 'Functions'],
    goal: {
      en: 'Add, complete, and view daily study tasks in a clean terminal list.',
      hi: 'Daily study tasks add karo, complete mark karo aur clean terminal list mein dekho.',
      gu: 'સ્વચ્છ ટર્મિનલ લિસ્ટમાં દૈનિક અભ્યાસના કાર્યો ઉમેરો, પૂર્ણ માર્ક કરો અને જુઓ.',
    },
    features: [
      {
        en: 'Add tasks with status (Pending/Done)',
        hi: 'Tasks ko Pending/Done status ke saath add karo',
        gu: 'કાર્યોને Pending/Done સ્ટેટસ સાથે ઉમેરો',
      },
      {
        en: 'Summary count of remaining tasks',
        hi: 'Bache hue tasks ka summary count dikhata hai',
        gu: 'બાકી રહેલા કાર્યોની ગણતરીનો સારાંશ બતાવે છે',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Store tasks as a list of dictionaries `{"title": ..., "done": False}`.',
        hi: 'Har task ko list ke andar dictionary mein store karo: `{"title": ..., "done": False}`.',
        gu: 'દરેક કાર્યને ડિક્શનરીના લિસ્ટમાં સ્ટોર કરો: `{"title": ..., "done": False}`.',
      },
      {
        en: 'Write functions `add_task`, `mark_done`, and `show_tasks`.',
        hi: '`add_task`, `mark_done` aur `show_tasks` jaise alag functions banao.',
        gu: '`add_task`, `mark_done` અને `show_tasks` ફંક્શન્સ લખો.',
      },
    ],
    starterCode: 'tasks = [{"title": "Learn RAM", "done": True}, {"title": "Solve 1 Python challenge", "done": False}]\nfor idx, t in enumerate(tasks, 1):\n    mark = "[x]" if t["done"] else "[ ]"\n    print(f"{idx}. {mark} {t[\'title\']}")',
    codeExplanation: {
      en: 'Representing each task as a dictionary makes extending with due dates effortless.',
      hi: 'Har task ko dictionary mein rakhne se baad mein due date ya priority add karna super easy hota hai.',
      gu: 'દરેક કાર્યને ડિક્શનરીમાં રાખવાથી આગળ જતાં ડ્યુ ડેટ ઉમેરવી ખૂબ સરળ બને છે.',
    },
    commonBugs: [
      {
        en: 'Forgetting to subtract 1 when user types task number 1 (index 0).',
        hi: 'Jab user task number 1 type kare toh index 0 ke liye 1 minus karna bhool jana.',
        gu: 'યુઝર ટાસ્ક નંબર 1 લખે ત્યારે ઇન્ડેક્સ 0 માટે 1 બાદ કરવાનું ભૂલી જવું.',
      },
    ],
    testCases: [{ input: '2 tasks', output: '1. [x] Learn RAM\n2. [ ] Solve 1 Python challenge' }],
    improvementIdeas: [
      {
        en: 'Save tasks into a JSON file so they persist after closing',
        hi: 'Tasks ko JSON file mein save karo taaki app band karne par bhi data rahe',
        gu: 'કાર્યોને JSON ફાઇલમાં સેવ કરો જેથી પ્રોગ્રામ બંધ કર્યા પછી પણ સચવાય',
      },
    ],
    githubGuide: {
      en: 'Add `todo.py` and sample `tasks.json` in your repo.',
      hi: 'Apne repo mein `todo.py` ke saath sample `tasks.json` bhi upload karo.',
      gu: 'તમારા રેપોમાં `todo.py` અને સેમ્પલ `tasks.json` ઉમેરો.',
    },
  },
  {
    id: 'proj-expense-tracker',
    title: {
      en: 'Hostel Monthly Expense Tracker',
      hi: 'Hostel Monthly Expense Tracker',
      gu: 'હોસ્ટેલ માસિક ખર્ચ ટ્રેકર',
    },
    level: 'Intermediate',
    duration: '2 hours',
    topicsUsed: ['Dictionaries', 'List Comprehensions', 'CSV/JSON', 'Functions'],
    goal: {
      en: 'Categorize expenses (Food, Travel, Study), compute category totals, and alert if budget exceeds.',
      hi: 'Kharch ko categories (Food, Travel, Study) mein baanto, category-wise total nikalo aur budget exceed hone par alert do.',
      gu: 'ખર્ચને કેટેગરી (ખોરાક, મુસાફરી, અભ્યાસ) માં વહેંચો, કુલ ગણો અને બજેટ વધે તો એલર્ટ બતાવો.',
    },
    features: [
      {
        en: 'Category-wise total aggregation',
        hi: 'Har category ka alag total calculation',
        gu: 'દરેક કેટેગરી મુજબ કુલ ખર્ચની ગણતરી',
      },
      {
        en: 'Highest expense detection & budget warning',
        hi: 'Sabse bada kharch detect karna aur budget warning dena',
        gu: 'સૌથી મોટો ખર્ચ શોધવો અને બજેટ વોર્નિંગ આપવી',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Store entries as `{"item": ..., "cat": ..., "amount": ...}`.',
        hi: 'Entries ko `{"item": ..., "cat": ..., "amount": ...}` ke form mein store karo.',
        gu: 'એન્ટ્રીઓને `{"item": ..., "cat": ..., "amount": ...}` તરીકે સ્ટોર કરો.',
      },
      {
        en: 'Aggregate totals per category using a dictionary.',
        hi: 'Ek dictionary use karke har category ka total sum nikalo.',
        gu: 'ડિક્શનરીની મદદથી દરેક કેટેગરીનો કુલ સરવાળો કરો.',
      },
      {
        en: 'Compare grand total with monthly budget.',
        hi: 'Grand total ko apne monthly budget se compare karo.',
        gu: 'કુલ ખર્ચની સરખામણી માસિક બજેટ સાથે કરો.',
      },
    ],
    starterCode: 'expenses = [\n    {"cat": "Food", "amt": 120},\n    {"cat": "Books", "amt": 350},\n    {"cat": "Food", "amt": 80}\n]\nsummary = {}\nfor e in expenses:\n    c = e["cat"]\n    summary[c] = summary.get(c, 0) + e["amt"]\nprint(summary)\nprint("Total:", sum(summary.values()))',
    codeExplanation: {
      en: '`summary.get(c, 0)` avoids KeyError when seeing a category for the first time.',
      hi: '`summary.get(c, 0)` pehli baar nayi category aane par KeyError se bachata hai.',
      gu: 'જ્યારે કોઈ કેટેગરી પહેલીવાર આવે ત્યારે `summary.get(c, 0)` KeyError આવતા અટકાવે છે.',
    },
    commonBugs: [
      {
        en: 'Trying `summary[c] += amt` before checking if `c` exists in `summary`.',
        hi: 'Bina `.get()` ya check kiye seedhe `summary[c] += amt` karne par KeyError aata hai.',
        gu: '`c` પહેલેથી છે કે નહીં તે તપાસ્યા વિના `summary[c] += amt` કરવાથી KeyError આવે છે.',
      },
    ],
    testCases: [{ input: 'Food 120, Books 350, Food 80', output: "{'Food': 200, 'Books': 350}\nTotal: 550" }],
    improvementIdeas: [
      {
        en: 'Export monthly report to CSV for Excel charts',
        hi: 'Monthly report ko CSV mein export karo taaki Excel charts bana sako',
        gu: 'Excel ચાર્ટ્સ બનાવવા માટે માસિક રિપોર્ટ CSV માં એક્સપોર્ટ કરો',
      },
    ],
    githubGuide: {
      en: 'Great portfolio project! Add a table of sample monthly output in README.',
      hi: 'Resume mein lagane ke liye mast project! README mein sample monthly output table add karo.',
      gu: 'પોર્ટફોલિયો માટે ઉત્તમ પ્રોજેક્ટ! README માં માસિક આઉટપુટનું સેમ્પલ ટેબલ ઉમેરો.',
    },
  },
  {
    id: 'proj-student-record',
    title: {
      en: 'Student Record & Marks Analyzer',
      hi: 'Student Record & Marks Analyzer',
      gu: 'સ્ટુડન્ટ રેકોર્ડ અને માર્ક્સ એનાલાઇઝર',
    },
    level: 'Intermediate',
    duration: '2.5 hours',
    topicsUsed: ['OOP / Dictionaries', 'Sorting', 'Error Handling', 'Files'],
    goal: {
      en: 'Manage student roll numbers, marks, class topper, and subject averages.',
      hi: 'Students ke roll numbers, marks, class topper aur subject averages calculate aur manage karo.',
      gu: 'વિદ્યાર્થીઓના રોલ નંબર, ગુણ, ક્લાસ ટોપર અને વિષય મુજબ સરેરાશનું સંચાલન કરો.',
    },
    features: [
      {
        en: 'Calculates percentage & grade automatically',
        hi: 'Percentage aur grade automatically calculate karta hai',
        gu: 'ટકાવારી અને ગ્રેડ આપમેળે ગણે છે',
      },
      {
        en: 'Ranks topper and flags students needing extra coaching',
        hi: 'Class topper rank karta hai aur weak subjects pehchanta hai',
        gu: 'ટોપર નક્કી કરે છે અને વધુ મદદની જરૂર હોય તેવા વિદ્યાર્થીઓ ઓળખે છે',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Model each student record cleanly with roll, name, and scores list.',
        hi: 'Har student ka record roll, name aur scores list ke saath clean model karo.',
        gu: 'દરેક વિદ્યાર્થીનો રેકોર્ડ રોલ નંબર, નામ અને ગુણના લિસ્ટ સાથે બનાવો.',
      },
      {
        en: 'Compute average per student and sort descending to find topper.',
        hi: 'Har student ka average nikal kar highest topper find karo.',
        gu: 'દરેક વિદ્યાર્થીની સરેરાશ ગણીને ટોપર શોધો.',
      },
    ],
    starterCode: 'students = [\n    {"name": "Ananya", "marks": [88, 92, 84]},\n    {"name": "Vikram", "marks": [70, 65, 75]},\n    {"name": "Meera", "marks": [95, 91, 94]}\n]\nbest_name = ""\nbest_avg = 0\nfor s in students:\n    avg = sum(s["marks"]) / len(s["marks"])\n    if avg > best_avg:\n        best_avg = avg\n        best_name = s["name"]\nprint(f"Topper: {best_name} ({round(best_avg, 1)}%)")',
    codeExplanation: {
      en: 'Tracking `best_avg` and `best_name` in a single pass finds the topper cleanly.',
      hi: 'Ek hi loop mein `best_avg` aur `best_name` track karne se topper easily mil jata hai.',
      gu: 'એક જ લૂપમાં `best_avg` અને `best_name` ટ્રેક કરવાથી ટોપર સરળતાથી મળી જાય છે.',
    },
    commonBugs: [
      {
        en: 'Dividing by zero if a student has an empty marks list.',
        hi: 'Agar kisi student ki marks list empty ho toh 0 se divide hone ka bug aa sakta hai.',
        gu: 'જો કોઈ વિદ્યાર્થીના ગુણનું લિસ્ટ ખાલી હોય તો 0 વડે ભાગાકારની એરર આવી શકે છે.',
      },
    ],
    testCases: [{ input: '3 students', output: 'Topper: Meera (93.3%)' }],
    improvementIdeas: [
      {
        en: 'Add search by roll number & CSV import/export',
        hi: 'Roll number search aur CSV import/export add karo',
        gu: 'રોલ નંબરથી સર્ચ અને CSV ઇમ્પોર્ટ/એક્સપોર્ટ ઉમેરો',
      },
    ],
    githubGuide: {
      en: 'Document all functions and include 3 unit tests in `test_records.py`.',
      hi: 'Sabhi functions document karo aur `test_records.py` mein 3 unit tests daal kar GitHub par upload karo.',
      gu: 'બધા ફંક્શન્સ સમજાવો અને `test_records.py` માં 3 યુનિટ ટેસ્ટ ઉમેરી GitHub પર અપલોડ કરો.',
    },
  },
  {
    id: 'proj-weather-api',
    title: {
      en: 'Indian City Weather CLI (API + JSON)',
      hi: 'Indian City Weather CLI (API + JSON)',
      gu: 'ભારતીય શહેર વેધર CLI (API + JSON)',
    },
    level: 'Intermediate',
    duration: '2 hours',
    topicsUsed: ['requests', 'JSON', 'try/except', 'Clean Code'],
    goal: {
      en: 'Fetch and format real-time weather JSON data cleanly without crashing offline.',
      hi: 'API se live weather JSON data fetch aur format karo bina offline hone par crash hue.',
      gu: 'ઓફલાઇન હોય ત્યારે ક્રેશ થયા વિના API માંથી રિયલ-ટાઇમ હવામાન JSON ડેટા મેળવો અને ફોર્મેટ કરો.',
    },
    features: [
      {
        en: 'Parses nested JSON response',
        hi: 'Nested JSON response se temperature aur weather details nikalta hai',
        gu: 'નેસ્ટેડ JSON રિસ્પોન્સમાંથી તાપમાન અને હવામાનની વિગતો કાઢે છે',
      },
      {
        en: 'Graceful offline error handling',
        hi: 'Internet na hone par bhi crash nahi hota, clean fallback dikhata hai',
        gu: 'ઇન્ટરનેટ ન હોય ત્યારે પણ ક્રેશ થતું નથી',
      },
    ],
    stepByStepPlan: [
      {
        en: 'Use Open-Meteo free no-key API URL in real Python (`requests.get`).',
        hi: 'Real Python mein free no-key Open-Meteo API URL (`requests.get`) use karo.',
        gu: 'અસલી Python માં ફ્રી Open-Meteo API URL (`requests.get`) નો ઉપયોગ કરો.',
      },
      {
        en: 'Extract temperature, windspeed, and condition code from JSON.',
        hi: 'JSON se temperature, windspeed aur sky status extract karo.',
        gu: 'JSON માંથી તાપમાન, પવનની ગતિ અને હવામાનની સ્થિતિ મેળવો.',
      },
    ],
    starterCode: '# Simulated API JSON response (works offline!)\napi_response = {\n    "city": "Lucknow",\n    "current": {"temp_c": 27.5, "humidity": 48, "sky": "Clear"}\n}\nc = api_response["current"]\nprint(f"{api_response[\'city\']}: {c[\'temp_c\']}C, Humidity {c[\'humidity\']}%, {c[\'sky\']}")',
    codeExplanation: {
      en: 'Practicing JSON parsing with a mock response prepares you directly for live `requests.get(url).json()`.',
      hi: 'Sample JSON ke saath practice karne se aap live `requests.get(url).json()` handle karne ke liye ready ho jate ho.',
      gu: 'સેમ્પલ JSON સાથે પ્રેક્ટિસ કરવાથી તમે લાઇવ `requests.get(url).json()` વાપરવા માટે તૈયાર થઈ જાઓ છો.',
    },
    commonBugs: [
      {
        en: 'Forgetting `response.status_code == 200` check before parsing JSON.',
        hi: 'JSON parse karne se pehle `status_code == 200` check karna bhool jana.',
        gu: 'JSON વાંચતા પહેલા `status_code == 200` તપાસવાનું ભૂલી જવું.',
      },
    ],
    testCases: [{ input: 'Lucknow JSON', output: 'Lucknow: 27.5C, Humidity 48%, Clear' }],
    improvementIdeas: [
      {
        en: 'Compare 3 cities side-by-side and suggest umbrella if rain > 50%',
        hi: '3 cities compare karo aur rain > 50% ho toh umbrella suggestion do',
        gu: '3 શહેરોની સરખામણી કરો અને વરસાદ > 50% હોય તો છત્રી રાખવાની સલાહ આપો',
      },
    ],
    githubGuide: {
      en: 'Add `requirements.txt` listing `requests` so others can install and run easily.',
      hi: '`requirements.txt` mein `requests` likho taaki koi bhi easily run kar sake.',
      gu: '`requirements.txt` ફાઇલમાં `requests` ઉમેરો જેથી બીજા લોકો સરળતાથી ચલાવી શકે.',
    },
  },
];

export const ALL_PROJECT_TITLES = {
  beginner: [
    'Calculator', 'Number Guessing Game', 'Password Generator', 'To-Do List',
    'Unit Converter', 'Simple Quiz App', 'Rock Paper Scissors Game', 'Dice Roller',
    'Age Calculator', 'Simple Billing Calculator',
  ],
  intermediate: [
    'Expense Tracker', 'Password Manager Concept', 'File Organizer', 'Web Scraper',
    'Weather App using API', 'QR Code Generator', 'PDF Merger', 'Email Automation Concept',
    'Student Record System', 'Library Management System', 'Inventory Management System',
    'Simple Data Analysis Project',
  ],
};

const TODAY_IST_LABEL = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date());

export const TECH_NEWS: NewsItem[] = [
  {
    id: 'news-starlink-jio',
    category: 'Telecom & Satellite',
    highlightStat: `Telecom & Space · ${TODAY_IST_LABEL}`,
    title: {
      en: 'Ambani’s Reliance Jio vs Elon Musk’s Starlink: Satellite Internet Battle in India',
      hi: 'Mukesh Ambani ki Reliance Jio vs Elon Musk ka Starlink: Bharat mein Satellite Internet ki badi jung',
      gu: 'અંબાણીની Reliance Jio વિરુદ્ધ એલોન મસ્કની Starlink: ભારતમાં સેટેલાઇટ ઇન્ટરનેટની મોટી સ્પર્ધા',
    },
    summary: {
      en: 'Reliance Jio and Airtel are challenging satellite spectrum rules as Elon Musk’s Starlink pushes to launch high-speed space internet directly to Indian homes and rural areas.',
      hi: 'Reliance Jio aur Airtel ne maang ki hai ki Elon Musk ki Starlink company ko spectrum nilami ke zariye mile, taaki Bharat ke gaon aur shahron mein fair internet competition rahe.',
      gu: 'એલોન મસ્કની Starlink ભારતીય ઘરો અને ગ્રામીણ વિસ્તારોમાં હાઇ-સ્પીડ સેટેલાઇટ ઇન્ટરનેટ લાવવા જઈ રહી છે ત્યારે Reliance Jio અને Airtel સ્પેક્ટ્રમ નિયમો પર સ્પર્ધા કરી રહ્યા છે.',
    },
    companySummary: {
      en: 'What is Starlink & Jio? Starlink is SpaceX’s satellite broadband network (thousands of low-orbit satellites beaming internet without cables). Reliance Jio is India’s largest 4G/5G telecom network led by Mukesh Ambani.',
      hi: 'Starlink aur Jio kya hai? Starlink, Elon Musk ki SpaceX company ka satellite internet project hai jo bina mobile tower ke seedha space se internet deta hai. Reliance Jio Bharat ki sabse badi 5G network company hai.',
      gu: 'Starlink અને Jio શું છે? Starlink એ SpaceX નું સેટેલાઇટ બ્રોડબેન્ડ નેટવર્ક છે જે કેબલ વગર સીધા અંતરિક્ષમાંથી ઇન્ટરનેટ આપે છે. Reliance Jio ભારતનું સૌથી મોટું 4G/5G ટેલિકોમ નેટવર્ક છે.',
    },
    whyItMatters: {
      en: 'Affordable broadband in Tier-2/3 cities and villages unlocks remote software jobs and cloud learning for millions of Indian students.',
      hi: 'Chhote shahron aur gaon tak fast internet pahunchne se har student ghar baithe coding aur remote IT job kar sakega.',
      gu: 'નાના શહેરો અને ગામડાં સુધી સસ્તું ફાસ્ટ ઇન્ટરનેટ પહોંચવાથી લાખો વિદ્યાર્થીઓ માટે રિમોટ સોફ્ટવેર નોકરીઓ અને ઓનલાઇન લર્નિંગના રસ્તા ખુલશે.',
    },
    date: TODAY_IST_LABEL,
    readTime: '1 min read',
    sourceName: 'India Telecom Desk',
    externalUrl: 'https://www.trai.gov.in/',
  },
  {
    id: 'news-gta6',
    category: 'Gaming & Gadgets',
    highlightStat: `Rockstar Games · GTA 6 Tech · ${TODAY_IST_LABEL}`,
    title: {
      en: 'GTA 6 Latest Updates: How Next-Gen Graphics & AI Simulation Power the Biggest Game Launch',
      hi: 'GTA 6 Latest Updates: Kaise AI characters aur 3D graphics duniya ka sabse bada game bana rahe hain',
      gu: 'GTA 6 તાજા અપડેટ્સ: નેક્સ્ટ-જેન ગ્રાફિક્સ અને AI સિમ્યુલેશન કેવી રીતે સૌથી મોટી ગેમ બનાવી રહ્યા છે',
    },
    summary: {
      en: 'Gaming tech fans are tracking Grand Theft Auto VI (GTA 6) milestones as Rockstar Games pushes PS5/Xbox Series GPUs, real-time lighting, and autonomous NPC behavior.',
      hi: 'Grand Theft Auto VI (GTA 6) ke updates tech world mein chhaye hue hain — isme real-time ray-tracing graphics aur smart AI NPCs use ho rahe hain.',
      gu: 'Rockstar Games PS5/Xbox Series GPUs, રિયલ-ટાઇમ લાઇટિંગ અને સ્માર્ટ AI પાત્રો સાથે GTA 6 ને આગળ વધારી રહી છે.',
    },
    companySummary: {
      en: 'About Rockstar Games & GTA 6: Rockstar Games builds the Grand Theft Auto series—a multi-billion-dollar software engineering feat blending C++, Python automation tools, 3D shaders, and GPU physics.',
      hi: 'Rockstar Games & GTA 6 kya hai? Rockstar Games woh studio hai jo GTA banati hai. Isme C++, Python tools, 3D math aur advanced GPUs ka istemal hota hai.',
      gu: 'Rockstar Games અને GTA 6 વિશે: Rockstar Games C++, Python ઓટોમેશન ટૂલ્સ, 3D શેડર્સ અને GPU ફિઝિક્સના ઉપયોગથી GTA સીરિઝ બનાવે છે.',
    },
    whyItMatters: {
      en: 'Behind hit games are thousands of software, graphics, QA testing, and Python tool engineers.',
      hi: 'Gaming industry mein bhi coding, bug testing aur Python automation tools ke liye badi opportunities hoti hain.',
      gu: 'દરેક સુપરહિટ ગેમ પાછળ હજારો સોફ્ટવેર, ગ્રાફિક્સ, QA ટેસ્ટિંગ અને Python ટૂલ એન્જિનિયર્સ કામ કરતા હોય છે.',
    },
    date: TODAY_IST_LABEL,
    readTime: '45s read',
    sourceName: 'Gaming & Hardware Watch',
    externalUrl: 'https://www.rockstargames.com/',
  },
  {
    id: 'news-1',
    category: 'AI & Automation',
    highlightStat: `AI Agents · Coding & Sheets · ${TODAY_IST_LABEL}`,
    title: {
      en: 'Personal AI Agents Now Handle Multi-Step App & Sheet Tasks',
      hi: 'Personal AI Agents ab multi-step coding aur Excel workflows khud handle kar rahe hain',
      gu: 'પર્સનલ AI એજન્ટ્સ હવે મલ્ટિ-સ્ટેપ કોડિંગ અને Excel ના કામ જાતે સંભાળી રહ્યા છે',
    },
    summary: {
      en: 'Major AI labs are shifting from simple chatbots to agents that browse, test code, and summarize files while humans verify the final step.',
      hi: 'Badi AI companies ab simple chatbots se aage badh kar aise agents bana rahi hain jo code test aur data summarize karte hain.',
      gu: 'મોટી AI લેબ્સ હવે સાદા ચેટબોટથી આગળ વધીને એવા એજન્ટ્સ બનાવી રહી છે જે કોડ ટેસ્ટ કરે અને ફાઇલોની સમરી બનાવે.',
    },
    companySummary: {
      en: 'About AI Agents: Labs like OpenAI, Google DeepMind, and Anthropic train models that can execute Python tools and verify results step by step.',
      hi: 'AI Agents kya hain? OpenAI, Google aur Anthropic ke models jo tools aur Python code chala kar kaam complete karte hain.',
      gu: 'AI એજન્ટ્સ શું છે? OpenAI, Google DeepMind અને Anthropic ના મોડેલ્સ જે સ્ટેપ-બાય-સ્ટેપ Python ટૂલ્સ ચલાવી પરિણામ ચકાસી શકે છે.',
    },
    whyItMatters: {
      en: 'Learn Python basics + debugging so you can inspect and control AI-written code instead of guessing.',
      hi: 'Python aur debugging seekh kar aap AI ke likhe code ko khud verify aur fix kar sakte hain.',
      gu: 'Python અને ડિબગિંગ શીખવાથી તમે AI એ લખેલા કોડને જાતે તપાસી અને સુધારી શકશો.',
    },
    date: TODAY_IST_LABEL,
    readTime: '30s read',
    sourceName: 'Tech Flash · AI',
    externalUrl: 'https://docs.python.org/3/',
  },
  {
    id: 'news-4',
    category: 'Big Tech & Startups',
    highlightStat: `Indian SaaS & Startups · ${TODAY_IST_LABEL}`,
    title: {
      en: 'Big Tech Deals & Indian Startups Focus on Skill-First Practical Hiring',
      hi: 'Indian Startups aur Big Tech mein degree se zyada Practical Projects dekh kar hiring ho rahi hai',
      gu: 'ભારતીય સ્ટાર્ટઅપ્સ અને બિગ ટેકમાં ડિગ્રી કરતાં પ્રેક્ટિકલ સ્કિલ્સના આધારે ભરતી પર ભાર',
    },
    summary: {
      en: 'Amid multibillion-dollar AI investments and hardware shifts, Indian startups are hiring problem-solvers who can ship clean Python scripts and Excel dashboards fast.',
      hi: 'Bade tech investments ke beech Indian startups aise freshers ko hire kar rahe hain jo real Python projects aur Excel reports bana sakte hain.',
      gu: 'મોટા AI રોકાણો વચ્ચે ભારતીય સ્ટાર્ટઅપ્સ એવા ફ્રેશર્સને હાયર કરી રહ્યા છે જે ઝડપથી સ્વચ્છ Python સ્ક્રિપ્ટ્સ અને Excel ડેશબોર્ડ બનાવી શકે.',
    },
    whyItMatters: {
      en: 'Even 3 clean projects on GitHub carry more weight in startup interviews than memorizing theory.',
      hi: 'Startup interviews mein ratne se zyada aapke 3 clean GitHub projects aur Skill Cards ka asar hota hai.',
      gu: 'ગોખેલી થિયરી કરતાં GitHub પરના 3 સ્વચ્છ પ્રોજેક્ટ્સ ઇન્ટરવ્યુમાં વધુ મહત્વ ધરાવે છે.',
    },
    date: TODAY_IST_LABEL,
    readTime: '40s read',
    sourceName: 'Startup & Tech Biz',
    externalUrl: 'https://www.skillindiadigital.gov.in/',
  },
  {
    id: 'news-5',
    category: 'Cybersecurity',
    highlightStat: `CERT-In Alert · Deepfake & UPI Scams · ${TODAY_IST_LABEL}`,
    title: {
      en: 'Security Alert: Spot AI Voice-Cloning, Fake APKs & Phishing UPI Links',
      hi: 'Security Alert: Fake AI voice calls, nakli APK files aur phishing UPI links se bachein',
      gu: 'સુરક્ષા એલર્ટ: AI વોઇસ ક્લોનિંગ, નકલી APK અને ફિશિંગ UPI લિંક્સથી સાવધાન રહો',
    },
    summary: {
      en: 'Scammers are using short voice clips and lookalike URLs to trick students. Always verify caller identity and remember UPI PIN is only to SEND money.',
      hi: 'Scammers nakli links aur AI voice se thagi kar rahe hain. Yaad rakhein: UPI PIN sirf paise BHEJNE ke liye hota hai, receive karne ke liye kabhi nahi.',
      gu: 'સ્કેમર્સ નકલી અવાજ અને સરખા દેખાતા URL થી છેતરપિંડી કરે છે. હંમેશા કોલરની ખાતરી કરો અને યાદ રાખો કે UPI PIN ફક્ત પૈસા મોકલવા માટે જ છે.',
    },
    companySummary: {
      en: 'About CERT-In: CERT-In is India’s national cybersecurity agency tracking online fraud, malware, and data breaches to protect citizens.',
      hi: 'CERT-In kya hai? Ye Bharat sarkar ki cyber security agency hai jo digital scams aur hacking se logon ko bachati hai.',
      gu: 'CERT-In વિશે: તે ભારત સરકારની રાષ્ટ્રીય સાયબર સુરક્ષા એજન્સી છે જે ઓનલાઇન છેતરપિંડી અને માલવેર પર નજર રાખે છે.',
    },
    whyItMatters: {
      en: 'Cyber hygiene protects your bank account, college documents, and social media accounts.',
      hi: 'Basic cyber hygiene aapke bank account aur personal data ko hamesha safe rakhti hai.',
      gu: 'સાયબર સુરક્ષાની આદતો તમારા બેંક એકાઉન્ટ, કોલેજ દસ્તાવેજો અને સોશિયલ મીડિયા એકાઉન્ટને સુરક્ષિત રાખે છે.',
    },
    date: TODAY_IST_LABEL,
    readTime: '30s read',
    sourceName: 'CERT-In Cyber Hygiene',
    externalUrl: 'https://www.cert-in.org.in/',
  },
  {
    id: 'news-6',
    category: 'ISRO & Space',
    highlightStat: `INSAT Satellites · Weather & Telecom · ${TODAY_IST_LABEL}`,
    title: {
      en: 'How India’s INSAT Satellites Power Real-Time Cyclone Alerts & Telecom',
      hi: 'Bharat ke INSAT satellites kaise dete hain real-time cyclone warnings aur telecom signals',
      gu: 'ભારતના INSAT સેટેલાઇટ્સ કેવી રીતે રિયલ-ટાઇમ વાવાઝોડાની ચેતવણી અને ટેલિકોમ ચલાવે છે',
    },
    summary: {
      en: 'ISRO’s INSAT meteorological satellites capture high-resolution cloud and ocean data every few minutes, helping disaster teams save thousands of lives.',
      hi: 'ISRO ke INSAT satellites har kuch minute mein weather aur ocean data bhejte hain jisse samay par alert milta hai.',
      gu: 'ISRO ના INSAT હવામાન સેટેલાઇટ્સ દર થોડી મિનિટે વાદળો અને સમુદ્રનો ડેટા મોકલીને હજારો જીવ બચાવવામાં મદદ કરે છે.',
    },
    companySummary: {
      en: 'About ISRO & INSAT: Indian Space Research Organisation builds rockets (PSLV, LVM3) and satellites powering weather, GPS (NavIC), and banking sync across India.',
      hi: 'ISRO & INSAT kya hai? ISRO Bharat ke rockets aur satellites banati hai jo weather alerts, navigation aur telecom chalate hain.',
      gu: 'ISRO અને INSAT વિશે: ISRO રોકેટ (PSLV, LVM3) અને સેટેલાઇટ્સ બનાવે છે જે હવામાન, NavIC GPS અને ટેલિકોમને પાવર આપે છે.',
    },
    whyItMatters: {
      en: 'Behind every weather forecast is satellite sensor data processed by Python and automated scripts!',
      hi: 'Har weather forecast ke peeche satellite sensor data ko Python scripts se process kiya jata hai.',
      gu: 'દરેક હવામાન આગાહી પાછળ Python અને ઓટોમેશન સ્ક્રિપ્ટ્સ દ્વારા પ્રોસેસ થયેલો સેટેલાઇટ ડેટા હોય છે!',
    },
    date: TODAY_IST_LABEL,
    readTime: '35s read',
    sourceName: 'ISRO Space & Tech',
    externalUrl: 'https://www.isro.gov.in/',
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'st-1',
    name: 'Ravi Kushwaha',
    city: 'Satna, MP',
    role: 'Junior Python & Support Engineer',
    background: {
      en: 'B.Com graduate who had never owned a computer until age 21.',
      hi: 'B.Com graduate jinhone 21 saal ki umar tak kabhi khud ka computer nahi chalaya tha.',
      gu: 'B.Com ગ્રેજ્યુએટ જેમણે 21 વર્ષની ઉંમર સુધી ક્યારેય પોતાનું કોમ્પ્યુટર ચલાવ્યું ન હતું.',
    },
    journey: {
      en: 'Started at a local cyber cafe learning Windows shortcuts and Excel, then practiced Python loops 45 minutes daily on a second-hand ₹14,000 laptop and uploaded 4 small GitHub projects.',
      hi: 'Local cyber cafe se Windows shortcuts aur Excel seekhna shuru kiya, phir ₹14,000 ke second-hand laptop par roz 45 minute Python practice karke 4 chhote projects GitHub par daale.',
      gu: 'લોકલ સાયબર કાફેમાં Windows શોર્ટકટ્સ અને Excel શીખ્યા, પછી ₹14,000 ના સેકન્ડ-હેન્ડ લેપટોપ પર રોજ 45 મિનિટ Python પ્રેક્ટિસ કરીને 4 નાના પ્રોજેક્ટ્સ GitHub પર મૂક્યા.',
    },
    advice: {
      en: 'Do not wait to buy an expensive laptop. Start with what you have and write 10 lines of code every single day.',
      hi: 'Mehnge laptop ka wait mat karo. Jo hai usi se start karo aur roz kam se kam 10 line code likho.',
      gu: 'મોંઘું લેપટોપ લેવાની રાહ ન જુઓ. તમારી પાસે જે છે તેનાથી શરૂઆત કરો અને રોજ ઓછામાં ઓછી 10 લાઇન કોડ લખો.',
    },
  },
  {
    id: 'st-2',
    name: 'Pooja Deshmukh',
    city: 'Amravati, Maharashtra',
    role: 'Data Operations Analyst',
    background: {
      en: 'Arts stream student who feared English technical jargon.',
      hi: 'Arts stream ki student jinhe English technical terms se darr lagta tha.',
      gu: 'આર્ટ્સ સ્ટ્રીમની વિદ્યાર્થિની જેને અંગ્રેજી ટેકનિકલ શબ્દોથી ડર લાગતો હતો.',
    },
    journey: {
      en: 'Learned Excel SUM/IF formulas first to help her father’s shop accounts, then automated weekly CSV reports in Python.',
      hi: 'Pehle apne papa ki shop ke hisab ke liye Excel SUM/IF formulas seekhe, phir Python se weekly CSV reports automate karna seekha.',
      gu: 'પહેલા પિતાની દુકાનના હિસાબ માટે Excel ના SUM/IF ફોર્મ્યુલા શીખ્યા અને પછી Python થી અઠવાડિયાના CSV રિપોર્ટ્સ ઓટોમેટ કર્યા.',
    },
    advice: {
      en: 'Build tools for real problems in your own home or college — interviewers love genuine stories.',
      hi: 'Apne ghar ya college ki real problem ke liye chhote tools banao — interviewers ko real stories pasand aati hain.',
      gu: 'તમારા પોતાના ઘર કે કોલેજની વાસ્તવિક સમસ્યા માટે ટૂલ્સ બનાવો — ઇન્ટરવ્યુમાં અસલી કહાનીઓ ખૂબ ગમે છે.',
    },
  },
];

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'career-python',
    title: {
      en: 'Python Backend / Automation Developer',
      hi: 'Python Backend / Automation Developer',
      gu: 'Python બેકએન્ડ / ઓટોમેશન ડેવલપર',
    },
    entryRoles: ['Junior Python Developer', 'Automation Engineer', 'QA SDET'],
    coreSkills: ['Python', 'Git & GitHub', 'SQL Basics', 'APIs & JSON', 'FastAPI / Django'],
    timelineMonths: '4–6 Months',
    firstSteps: [
      {
        en: 'Finish all 120 Python lessons (Zero to Advanced OOP & DSA) + 12 coding challenges',
        hi: 'Sabhi 120 Python lessons (OOP & DSA sahit) aur 12 coding challenges poore karein',
        gu: 'બધા 120 Python પાઠ (OOP અને DSA સહિત) અને 12 કોડિંગ ચેલેન્જ પૂર્ણ કરો',
      },
      {
        en: 'Build Expense Tracker & Weather API CLI on GitHub',
        hi: 'GitHub par Expense Tracker aur Weather API project dalein',
        gu: 'GitHub પર Expense Tracker અને Weather API CLI પ્રોજેક્ટ્સ બનાવો',
      },
      {
        en: 'Learn basic SQL (SELECT, WHERE, JOIN) and FastAPI',
        hi: 'Basic SQL (SELECT, WHERE, JOIN) aur FastAPI ki shuruat karein',
        gu: 'મૂળભૂત SQL (SELECT, WHERE, JOIN) અને FastAPI શીખો',
      },
    ],
    freeCerts: ['freeCodeCamp Scientific Computing with Python', 'Kaggle Python Certificate', 'CS50P (audit free)'],
  },
  {
    id: 'career-data',
    title: {
      en: 'Data Analyst (Excel + Python + SQL)',
      hi: 'Data Analyst (Excel + Python + SQL)',
      gu: 'ડેટા એનાલિસ્ટ (Excel + Python + SQL)',
    },
    entryRoles: ['MIS Executive', 'Junior Data Analyst', 'Operations Analyst'],
    coreSkills: ['Advanced Excel', 'SQL', 'Python (CSV/Pandas)', 'Charts & Dashboards'],
    timelineMonths: '3–4 Months',
    firstSteps: [
      {
        en: 'Master Excel Marks Sheet, Sales Tracker, Pivot Tables',
        hi: 'Excel mein Marks Sheet, Sales Tracker aur Pivot Tables seekhein',
        gu: 'Excel માં Marks Sheet, Sales Tracker અને Pivot Tables માસ્ટર કરો',
      },
      {
        en: 'Learn Python CSV reading and data cleaning',
        hi: 'Python se CSV files padhna aur data clean karna seekhein',
        gu: 'Python વડે CSV ફાઇલો વાંચવી અને ડેટા સાફ કરવો શીખો',
      },
      {
        en: 'Publish 2 data analysis notebooks on GitHub/Kaggle',
        hi: 'GitHub ya Kaggle par 2 data projects share karein',
        gu: 'GitHub અથવા Kaggle પર 2 ડેટા એનાલિસિસ નોટબુક્સ પબ્લિશ કરો',
      },
    ],
    freeCerts: ['Kaggle Pandas & Data Cleaning', 'Microsoft Learn Excel Basics'],
  },
  {
    id: 'career-cyber',
    title: {
      en: 'Cybersecurity & IT Support Beginner',
      hi: 'Cybersecurity & IT Support Beginner',
      gu: 'સાયબર સિક્યોરિટી અને IT સપોર્ટ બિગિનર',
    },
    entryRoles: ['IT Helpdesk Associate', 'SOC Analyst L1 Trainee', 'System Admin Trainee'],
    coreSkills: ['Windows & Linux Basics', 'Networking (Wi-Fi/DNS/IP)', 'Cyber Hygiene', 'Python Scripting'],
    timelineMonths: '4–6 Months',
    firstSteps: [
      {
        en: 'Master Module 1 & 2 (Hardware, OS, Task Manager, Troubleshooting)',
        hi: 'Module 1 & 2 (Hardware, OS, Task Manager) pakka karein',
        gu: 'મોડ્યુલ 1 અને 2 (હાર્ડવેર, OS, ટાસ્ક મેનેજર) પાક્કા કરો',
      },
      {
        en: 'Try Ubuntu Linux in a virtual machine or live USB',
        hi: 'Ubuntu Linux chalana seekhein',
        gu: 'વર્ચ્યુઅલ મશીન કે લાઇવ USB માં Ubuntu Linux ચલાવતા શીખો',
      },
      {
        en: 'Practice Python scripts for log checking and password auditing',
        hi: 'Log check karne wali chhoti Python scripts likhein',
        gu: 'લોગ ચેકિંગ અને પાસવર્ડ ઓડિટિંગ માટે Python સ્ક્રિપ્ટ્સની પ્રેક્ટિસ કરો',
      },
    ],
    freeCerts: ['Cisco Networking Academy Intro to Cybersecurity (Free)', 'Google IT Support (Audit Free)'],
  },
  {
    id: 'career-freelance',
    title: {
      en: 'Web Development & Freelancing Path',
      hi: 'Web Development & Freelancing Path',
      gu: 'વેબ ડેવલપમેન્ટ અને ફ્રીલાન્સિંગ પાથ',
    },
    entryRoles: ['Junior Web Developer', 'Freelance Automation Helper', 'Technical VA'],
    coreSkills: ['HTML & CSS', 'JavaScript or Python Flask', 'Excel Cleanup', 'Client Communication'],
    timelineMonths: '4–5 Months',
    firstSteps: [
      {
        en: 'Build 3 clean static sites + 2 Excel/Python automation scripts for local shops',
        hi: 'Local shops ke liye 2 Excel/Python tools aur 3 clean websites banayein',
        gu: 'સ્થાનિક દુકાનો માટે 3 સ્વચ્છ વેબસાઇટ્સ + 2 Excel/Python ઓટોમેશન સ્ક્રિપ્ટ્સ બનાવો',
      },
      {
        en: 'Create a simple 1-page GitHub portfolio showcasing before/after results',
        hi: 'Apna kaam dikhane ke liye clean GitHub portfolio banayein',
        gu: 'તમારું કામ બતાવવા માટે સરળ 1-પેજ GitHub પોર્ટફોલિયો બનાવો',
      },
    ],
    freeCerts: ['freeCodeCamp Responsive Web Design', 'GitHub Foundations Learning Path'],
  },
];

export const JOB_READY_CHECKLIST = [
  {
    id: 'chk-resume',
    text: {
      en: '1-page clean PDF Resume (no photo clutter, measurable projects listed)',
      hi: '1 page ka clean PDF Resume (GitHub project links ke saath)',
      gu: '1-પેજનું સ્વચ્છ PDF રિઝ્યુમ (GitHub પ્રોજેક્ટ લિંક્સ સાથે)',
    },
  },
  {
    id: 'chk-github',
    text: {
      en: 'GitHub profile with 3+ original projects & clear README files',
      hi: 'GitHub par kam se kam 3 projects aur clear README files',
      gu: '3+ ઓરિજિનલ પ્રોજેક્ટ્સ અને સ્પષ્ટ README ફાઇલો સાથે GitHub પ્રોફાઇલ',
    },
  },
  {
    id: 'chk-linkedin',
    text: {
      en: 'Updated LinkedIn headline ("Aspiring Python & Data Learner | Excel, Git")',
      hi: 'Updated LinkedIn headline aur clean profile',
      gu: 'અપડેટેડ LinkedIn હેડલાઇન ("Aspiring Python & Data Learner | Excel, Git")',
    },
  },
  {
    id: 'chk-debug',
    text: {
      en: 'Can explain your project code line-by-line without reading notes',
      hi: 'Interview mein bina dekhe apna code line-by-line samjha sakna',
      gu: 'નોટ્સ વાંચ્યા વિના તમારા પ્રોજેક્ટનો કોડ લાઇન-બાય-લાઇન સમજાવી શકવું',
    },
  },
  {
    id: 'chk-interview',
    text: {
      en: 'Solved 10+ coding & Bug Hunter problems independently',
      hi: 'Khud se 10+ coding aur Bug Hunter sawal solve kiye hain',
      gu: 'જાતે 10+ કોડિંગ અને બગ હન્ટર પ્રશ્નો સોલ્વ કર્યા છે',
    },
  },
];

export const BADGES: BadgeItem[] = [
  {
    id: 'badge-first-code',
    title: { en: 'First Code', hi: 'First Code', gu: 'પ્રથમ કોડ' },
    description: {
      en: 'Completed your first Python lesson',
      hi: 'Pehla Python lesson complete kiya',
      gu: 'તમારો પહેલો Python પાઠ પૂર્ણ કર્યો',
    },
    requirementText: {
      en: 'Complete 1 Python lesson',
      hi: '1 Python lesson complete karein',
      gu: '1 Python પાઠ પૂર્ણ કરો',
    },
    techHistory: {
      person: 'Guido van Rossum',
      year: '1989',
      story: {
        en: 'Guido started building Python as a hobby project during a quiet holiday week because he wanted a language simple enough for anyone to read like plain English. Today, your first line of Python connects you to that exact same idea!',
        hi: 'Guido ne 1989 ki holidays mein hobby ke taur par Python banana shuru kiya taaki koi bhi aam student English jaisi asaan language mein coding seekh sake. Aaj aapka pehla code usi safar ki shuruat hai!',
        gu: 'ગુઇડોએ 1989 ના વેકેશનમાં શોખ ખાતર Python બનાવવાની શરૂઆત કરી હતી જેથી કોઈપણ વ્યક્તિ અંગ્રેજી જેવી સરળ ભાષામાં કોડિંગ કરી શકે. આજે તમારી પહેલી Python લાઇન એ જ વિચાર સાથે જોડાય છે!',
      },
    },
  },
  {
    id: 'badge-hw-explorer',
    title: { en: 'Hardware Hero', hi: 'Hardware Hero', gu: 'હાર્ડવેર હીરો' },
    description: {
      en: 'Mastered 3+ Computer Basics topics',
      hi: '3+ Computer Basics topics poore kiye',
      gu: '3+ કોમ્પ્યુટર બેઝિક્સ વિષયો પૂર્ણ કર્યા',
    },
    requirementText: {
      en: 'Complete 3 Computer Basics lessons',
      hi: '3 Computer Basics lessons poore karein',
      gu: '3 કોમ્પ્યુટર બેઝિક્સ પાઠ પૂર્ણ કરો',
    },
    techHistory: {
      person: 'Vinod Dham',
      year: '1993',
      story: {
        en: 'Born in Pune and raised in a modest home, Vinod Dham studied engineering in Delhi and went on to lead the creation of the Intel Pentium chip—called the "Father of Pentium"—powering millions of personal computers worldwide.',
        hi: 'Pune mein janme Vinod Dham ne Delhi se padhai kar ke Intel Pentium chip banayi — jinhe "Father of Pentium" kaha jata hai. Simple shuruat se bhi aap hardware ki duniya samajh sakte hain!',
        gu: 'પુણેમાં જન્મેલા વિનોદ ધામે દિલ્હીમાં એન્જિનિયરિંગ કરીને Intel Pentium ચિપનું નિર્માણ કર્યું — જેમને "Father of Pentium" કહેવામાં આવે છે!',
      },
    },
  },
  {
    id: 'badge-excel-explorer',
    title: { en: 'Excel Explorer', hi: 'Excel Explorer', gu: 'Excel એક્સપ્લોરર' },
    description: {
      en: 'Completed Windows & Excel practice',
      hi: 'Windows aur Excel practice poori ki',
      gu: 'Windows અને Excel ની પ્રેક્ટિસ પૂર્ણ કરી',
    },
    requirementText: {
      en: 'Complete 2 Windows/Excel lessons',
      hi: '2 Windows/Excel lessons complete karein',
      gu: '2 Windows/Excel પાઠ પૂર્ણ કરો',
    },
    techHistory: {
      person: 'Dan Bricklin',
      year: '1979',
      story: {
        en: 'Tired of erasing and recalculating entire paper ledgers when one number changed, student Dan Bricklin invented the first electronic spreadsheet (VisiCalc)—proving simple tools that save time change the world.',
        hi: 'Ek number badalne par poora paper ledger dobara likhne se pareshan ho kar student Dan Bricklin ne pehla electronic spreadsheet banaya — aaj Excel har office ki jaan hai.',
        gu: 'એક નંબર બદલતા આખો કાગળનો હિસાબ ફરીથી ગણવાની ઝંઝટથી કંટાળીને વિદ્યાર્થી ડેન બ્રિકલિને પહેલી ઇલેક્ટ્રોનિક સ્પ્રેડશીટ (VisiCalc) બનાવી હતી!',
      },
    },
  },
  {
    id: 'badge-bug-hunter',
    title: { en: 'Bug Hunter', hi: 'Bug Hunter', gu: 'બગ હન્ટર' },
    description: {
      en: 'Fixed 2+ buggy Python programs',
      hi: '2+ buggy Python programs fix kiye',
      gu: '2+ બગવાળા Python પ્રોગ્રામ્સ સુધાર્યા',
    },
    requirementText: {
      en: 'Solve 2 Bug Hunter levels',
      hi: '2 Bug Hunter levels solve karein',
      gu: '2 બગ હન્ટર લેવલ સોલ્વ કરો',
    },
    techHistory: {
      person: 'Grace Hopper',
      year: '1947',
      story: {
        en: 'When an early computer stopped working, engineer Grace Hopper opened it and found a real moth trapped inside a switch! She taped it into her logbook as the "first actual bug"—teaching programmers to stay curious when errors happen.',
        hi: '1947 mein jab ek computer ruka, toh Grace Hopper ne andar ek asli keeda (moth) fasa paya aur tab se "Debugging" word mashhoor hua. Error dekh kar ghabrayein nahi, detective banein!',
        gu: '1947 માં એક કોમ્પ્યુટર અટકી પડ્યું ત્યારે એન્જિનિયર ગ્રેસ હોપરને અંદર એક અસલી ફૂદું (moth) ફસાયેલું મળ્યું — ત્યારથી "Debugging" શબ્દ પ્રખ્યાત થયો!',
      },
    },
  },
  {
    id: 'badge-loop-master',
    title: { en: 'Challenge Solver', hi: 'Challenge Solver', gu: 'ચેલેન્જ સોલ્વર' },
    description: {
      en: 'Passed all test cases on 3+ coding problems',
      hi: '3+ coding problems ke sabhi test cases pass kiye',
      gu: '3+ કોડિંગ પ્રશ્નોના બધા ટેસ્ટ કેસ પાસ કર્યા',
    },
    requirementText: {
      en: 'Solve 3 Coding Challenges',
      hi: '3 Coding Challenges solve karein',
      gu: '3 કોડિંગ ચેલેન્જ સોલ્વ કરો',
    },
    techHistory: {
      person: 'Dr. Vijay Bhatkar',
      year: '1991',
      story: {
        en: 'When India was denied foreign supercomputers, Dr. Vijay Bhatkar and his small team built PARAM 8000 right in Pune in just 3 years. Step-by-step problem solving always beats big obstacles!',
        hi: 'Jab Bharat ko supercomputer nahi mila, toh Dr. Vijay Bhatkar aur unki team ne Pune mein sirf 3 saal mein PARAM 8000 bana dikhaya. Step-by-step logic har mushkil solve karta hai!',
        gu: 'જ્યારે ભારતને વિદેશી સુપરકોમ્પ્યુટર ન મળ્યું ત્યારે ડો. વિજય ભાટકરે પુણેમાં માત્ર 3 વર્ષમાં ભારતનું પ્રથમ સુપરકોમ્પ્યુટર PARAM 8000 બનાવ્યું હતું!',
      },
    },
  },
  {
    id: 'badge-streak-3',
    title: { en: '3-Day Streak', hi: '3-Day Streak', gu: '3-દિવસની સ્ટ્રીક' },
    description: {
      en: 'Consistent daily tech practice',
      hi: 'Lagatar 3 din daily practice',
      gu: 'સતત 3 દિવસ દૈનિક ટેક પ્રેક્ટિસ',
    },
    requirementText: {
      en: 'Maintain a 3-day streak',
      hi: '3 din lagatar practice karein',
      gu: '3 દિવસની સતત સ્ટ્રીક જાળવી રાખો',
    },
    techHistory: {
      person: 'Linus Torvalds',
      year: '1991',
      story: {
        en: 'Linus started Linux in his bedroom as a student writing a little bit of code every single day. Today Linux runs Android phones, space rockets, and the internet—all from daily consistency.',
        hi: 'Linus ne student rehte apne kamre se roz thoda-thoda code likh kar Linux banaya. Aaj wahi Linux duniya ke Android phones aur internet ko chalata hai!',
        gu: 'લિનસ ટોરવાલ્ડ્સે વિદ્યાર્થી અવસ્થામાં પોતાના રૂમમાંથી રોજ થોડો-થોડો કોડ લખીને Linux બનાવ્યું. આજે Android ફોનથી લઈને ઇન્ટરનેટ સુધી Linux ચાલે છે!',
      },
    },
  },
];

export function getEarnedBadgeIds(progress: UserProgress): string[] {
  const earned: string[] = [];
  if (progress.completedPythonIds.length >= 1) earned.push('badge-first-code');
  if (progress.completedComputerIds.length >= 3) earned.push('badge-hw-explorer');
  if (progress.completedWindowsIds.length >= 2) earned.push('badge-excel-explorer');
  if (progress.solvedBugIds.length >= 2) earned.push('badge-bug-hunter');
  if (progress.solvedChallengeIds.length >= 3) earned.push('badge-loop-master');
  if (progress.streakDays >= 3) earned.push('badge-streak-3');
  return earned;
}

export const SAMPLE_LEADERBOARD = [
  { name: 'Ananya_Jaipur', xp: 480, streak: 9 },
  { name: 'Vikram_Patna', xp: 410, streak: 7 },
  { name: 'Meera_Indore', xp: 345, streak: 6 },
  { name: 'Suresh_Nagpur', xp: 290, streak: 4 },
];

export const DAILY_TECH_FACTS = [
  {
    en: 'Python was named after the comedy group "Monty Python", not the snake — its creator wanted coding to feel fun and approachable.',
    hi: 'Python ka naam saanp par nahi balki "Monty Python" comedy show par rakha gaya tha taaki coding boring na lage.',
    gu: 'Python નું નામ સાપ પરથી નહીં પણ "Monty Python" કોમેડી શો પરથી રાખવામાં આવ્યું હતું જેથી કોડિંગ મજેદાર લાગે.',
  },
  {
    en: 'India’s UPI processes billions of real-time transactions every month using clean APIs, queues, and strict verification checks.',
    hi: 'Bharat ka UPI har mahine karodon instant transactions APIs, queues aur strong security checks ki madad se chalata hai.',
    gu: 'ભારતનું UPI દર મહિને કરોડો રિયલ-ટાઇમ ટ્રાન્ઝેક્શન સ્વચ્છ APIs, ક્યૂ અને મજબૂત સુરક્ષા ચેક્સ વડે ચલાવે છે.',
  },
  {
    en: 'Your 8 GB RAM smartphone today has thousands of times more memory than the Apollo 11 computer that landed humans on the Moon!',
    hi: 'Aaj aapke 8 GB RAM wale phone mein Apollo 11 Moon rocket computer se hazaron guna zyada memory hai!',
    gu: 'આજે તમારા 8 GB RAM વાળા સ્માર્ટફોનમાં માણસને ચંદ્ર પર લઈ જનાર Apollo 11 કોમ્પ્યુટર કરતાં હજારો ગણી વધુ મેમરી છે!',
  },
  {
    en: 'Dictionaries in Python use Hash Tables so looking up a key takes constant O(1) time even inside 1 million records.',
    hi: 'Python Dictionary Hash Table use karti hai, isliye 10 lakh items mein se bhi koi key O(1) instant time mein mil jati hai.',
    gu: 'Python ની Dictionary હેશ ટેબલ વાપરે છે એટલે 10 લાખ રેકોર્ડમાંથી પણ કોઈ કી O(1) સમયમાં તરત મળી જાય છે.',
  },
  {
    en: 'Pune-born engineer Vinod Dham led the team that built the Intel Pentium processor in 1993, earning the title "Father of the Pentium".',
    hi: 'Pune mein janme Indian engineer Vinod Dham ne 1993 mein Intel Pentium processor banaya, jinhe "Father of the Pentium" kaha jata hai.',
    gu: 'પુણેમાં જન્મેલા ભારતીય એન્જિનિયર વિનોદ ધામે 1993 માં Intel Pentium પ્રોસેસર બનાવ્યું હતું.',
  },
  {
    en: 'In 1991, Dr. Vijay Bhatkar and his Pune team built India’s first supercomputer PARAM 8000 in 3 years after foreign exports were denied.',
    hi: '1991 mein Dr. Vijay Bhatkar aur Pune ki team ne sirf 3 saal mein Bharat ka pehla supercomputer PARAM 8000 banaya tha.',
    gu: '1991 માં ડો. વિજય ભાટકર અને પુણેની ટીમે માત્ર 3 વર્ષમાં ભારતનું પ્રથમ સુપરકોમ્પ્યુટર PARAM 8000 બનાવ્યું હતું.',
  },
  {
    en: 'The word "bug" in programming became famous in 1947 when Grace Hopper’s team found a real moth stuck inside a relay switch.',
    hi: 'Coding mein "Bug" shabd 1947 mein mashhoor hua jab Grace Hopper ki team ko computer ke andar ek asli keeda (moth) fasa mila.',
    gu: 'કોડિંગમાં "bug" શબ્દ 1947 માં પ્રખ્યાત થયો જ્યારે ગ્રેસ હોપરની ટીમને કોમ્પ્યુટરની સ્વિચમાં અસલી ફૂદું ફસાયેલું મળ્યું.',
  },
  {
    en: 'Undersea fiber-optic cables — not satellites — still carry over 95% of the world’s internet traffic across oceans at light speed.',
    hi: 'Duniya ka 95% se zyada internet traffic satellites se nahi, balki samundar ke neeche biche fiber-optic cables se chalta hai.',
    gu: 'દુનિયાનો 95% થી વધુ ઇન્ટરનેટ ટ્રાફિક સેટેલાઇટથી નહીં પણ સમુદ્રની નીચે પાથરેલા ફાઇબર-ઓપ્ટિક કેબલ દ્વારા ચાલે છે.',
  },
  {
    en: 'Linux runs 100% of the world’s top 500 supercomputers and powers the kernel inside billions of Android smartphones.',
    hi: 'Duniya ke top 500 supercomputers aur karodon Android phones ke andar Linux operating system hi chalta hai.',
    gu: 'દુનિયાના ટોપ 500 સુપરકોમ્પ્યુટર્સ અને કરોડો Android ફોનની અંદર Linux ઓપરેટિંગ સિસ્ટમ જ કામ કરે છે.',
  },
  {
    en: 'ISRO’s Mars Orbiter Mission (Mangalyaan) reached Mars on a budget lower than a Hollywood sci-fi movie, powered by precision trajectory code.',
    hi: 'ISRO ka Mangalyaan mission ek Hollywood movie se bhi kam budget mein Mars par pahuncha — jisme accurate software calculations ka bada haath tha.',
    gu: 'ISRO નું મંગળયાન મિશન હોલીવુડ ફિલ્મ કરતાં પણ ઓછા બજેટમાં મંગળ પર પહોંચ્યું — જેની પાછળ સચોટ સોફ્ટવેર ગણતરીઓ હતી.',
  },
  {
    en: 'In Python, integers have arbitrary precision — unlike many languages, Python can calculate 2 ** 1000 without overflowing.',
    hi: 'Python mein integers ki koi fixed limit nahi hoti — aap bina overflow error ke 2 ** 1000 jaisi badi sankhya bhi calculate kar sakte hain.',
    gu: 'Python માં પૂર્ણાંકોની કોઈ નિશ્ચિત મર્યાદા નથી — તમે ઓવરફ્લો એરર વિના 2 ** 1000 જેવી મોટી સંખ્યા પણ ગણી શકો છો.',
  },
  {
    en: 'HTTP status code 404 means "Not Found", while 200 means "OK" and 429 means "Too Many Requests" (rate limit reached).',
    hi: 'Web APIs mein HTTP 200 ka matlab "OK", 404 ka matlab "Not Found" aur 429 ka matlab "Too Many Requests" hota hai.',
    gu: 'વેબ API માં HTTP 200 એટલે "OK", 404 એટલે "Not Found" અને 429 એટલે "Too Many Requests" થાય છે.',
  },
  {
    en: 'Excel was inspired by VisiCalc (1979), invented by a student who got tired of re-erasing paper accounting tables by hand.',
    hi: 'Excel ka idea 1979 mein VisiCalc se aaya, jise ek student ne baar-baar haath se hisab mitane ki pareshani door karne ke liye banaya tha.',
    gu: 'Excel ની પ્રેરણા 1979 ના VisiCalc માંથી મળી, જે એક વિદ્યાર્થીએ વારંવાર હાથથી હિસાબ ભૂંસવાની ઝંઝટ ટાળવા બનાવ્યું હતું.',
  },
  {
    en: 'USB-C is reversible because its 24 pins are mirrored symmetrically — ending the old frustration of flipping a USB plug three times!',
    hi: 'USB-C dono taraf se lag jata hai kyunki iske andar 24 pins symmetrically mirror kiye gaye hote hain.',
    gu: 'USB-C બંને બાજુથી લાગી જાય છે કારણ કે તેની અંદરની 24 પિન બંને તરફ સરખી ગોઠવેલી હોય છે.',
  },
  {
    en: 'AI Large Language Models don’t read full words — they break text into small pieces called "tokens" (roughly 3–4 letters each).',
    hi: 'AI models poore shabd ek saath nahi padhte, balki text ko chhote tukdon mein todte hain jinhe "Tokens" kaha jata hai.',
    gu: 'AI મોડેલ્સ આખા શબ્દો એકસાથે વાંચતા નથી — તેઓ ટેક્સ્ટને "Tokens" નામના નાના ટુકડાઓમાં વહેંચે છે.',
  },
  {
    en: 'A single Google search or AI prompt travels through DNS, TLS encryption, load balancers, and SSD servers in under half a second.',
    hi: 'Ek simple search request aadhe second se kam mein DNS, encryption aur cloud servers se guzar kar aapke phone par wapas aati hai.',
    gu: 'એક સાદી સર્ચ વિનંતી અડધી સેકન્ડથી પણ ઓછા સમયમાં DNS, એન્ક્રિપ્શન અને ક્લાઉડ સર્વરમાંથી પસાર થઈને પરત આવે છે.',
  },
  {
    en: 'Over 80% of security breaches happen because of reused weak passwords or phishing links — turning on 2FA blocks most automated attacks.',
    hi: '80% se zyada hacking weak passwords ya fake links se hoti hai — sirf Two-Factor Authentication (2FA) on karne se account kaafi safe ho jata hai.',
    gu: '80% થી વધુ હેકિંગ નબળા પાસવર્ડ કે ફિશિંગ લિંક્સથી થાય છે — ફક્ત 2FA ચાલુ કરવાથી મોટાભાગના હુમલા અટકી જાય છે.',
  },
  {
    en: 'Git was created by Linus Torvalds in just 10 days in 2005 so thousands of developers worldwide could collaborate on Linux without overwriting code.',
    hi: 'Linus Torvalds ne 2005 mein sirf 10 din mein Git banaya tha taaki hazaron programmers milkar ek hi code par bina conflict kaam kar sakein.',
    gu: 'લિનસ ટોરવાલ્ડ્સે 2005 માં માત્ર 10 દિવસમાં Git બનાવ્યું જેથી દુનિયાના હજારો ડેવલપર્સ કોડ બગડ્યા વિના સાથે કામ કરી શકે.',
  },
  {
    en: 'JPEG images shrink file size by removing tiny color details the human eye barely notices — that’s why a 12 MB photo becomes 1.5 MB.',
    hi: 'JPEG format aankhon ko kam dikhne wali color details hata kar 12 MB ki photo ko 1.5 MB ka chhota file bana deta hai.',
    gu: 'JPEG ઇમેજ આંખે ન દેખાય તેવી બારીક રંગ વિગતો દૂર કરીને 12 MB ના ફોટાને માત્ર 1.5 MB નો બનાવી દે છે.',
  },
  {
    en: 'Clean variable names like `monthly_rent` instead of `x` save hours of debugging when you revisit your own Python script a month later.',
    hi: '`x` ki jagah `monthly_rent` jaise clear variable names rakhne se ek mahine baad apna hi Python code samajhna aur debug karna aasaan hota hai.',
    gu: '`x` ને બદલે `monthly_rent` જેવા સ્પષ્ટ વેરિયેબલ નામ રાખવાથી મહિના પછી પણ તમારો પોતાનો કોડ સમજવામાં કલાકો બચે છે.',
  },
  {
    en: 'India’s open digital networks (UPI, DigiLocker, ONDC) run on open API standards so small startups can build apps without building infrastructure from scratch.',
    hi: 'Bharat ke UPI, DigiLocker aur ONDC open APIs par chalte hain jisse chhote startups bhi bade digital tools asani se bana sakte hain.',
    gu: 'ભારતના UPI, DigiLocker અને ONDC ઓપન API ધોરણો પર ચાલે છે જેથી નાના સ્ટાર્ટઅપ્સ પણ સરળતાથી મોટી એપ્સ બનાવી શકે.',
  },
];

export const DAILY_CAREER_TIPS = [
  {
    en: 'Upload even your small Python calculator and Excel budget sheets cleanly on GitHub with a clear README — proof of work beats theory.',
    hi: 'Apne chhote Python calculator aur Excel templates bhi clean README ke saath GitHub par dalein — Proof of Work sabse zyada matter karta hai.',
    gu: 'તમારું નાનું Python કેલ્ક્યુલેટર અને Excel બજેટ શીટ પણ સ્વચ્છ README સાથે GitHub પર અપલોડ કરો — પ્રેક્ટિકલ કામ થિયરી કરતાં વધુ મહત્વનું છે.',
  },
  {
    en: 'Never copy code blindly: run it with the Step Visualizer until you can explain every line in your own words.',
    hi: 'Code ko ratne ki jagah Step Visualizer mein chala kar dekhein jab tak aap har line apne shabdon mein na samjha sakein.',
    gu: 'કોડ ગોખવાને બદલે Step Visualizer માં ચલાવીને જુઓ જ્યાં સુધી તમે દરેક લાઇન તમારા પોતાના શબ્દોમાં સમજાવી ન શકો.',
  },
  {
    en: 'Keep one public portfolio project tied to a real Indian daily problem (hostel budget, shop GST bill, exam tracker).',
    hi: 'Ek aisa project zaroor banayein jo real daily problem solve kare (jaise hostel expense, dukaan GST bill ya marks analyzer).',
    gu: 'રોજિંદા જીવનની કોઈ વાસ્તવિક સમસ્યા (જેમ કે હોસ્ટેલ બજેટ, દુકાન GST બિલ કે એક્ઝામ ટ્રેકર) ઉકેલતો એક પ્રોજેક્ટ જરૂર બનાવો.',
  },
  {
    en: 'In fresher interviews, saying "I don’t know yet, here is how I would test or debug it" scores much higher than guessing.',
    hi: 'Interview mein galat guess karne se behtar hai ye bolna: "Abhi mujhe exact yaad nahi, par main ise test aur debug aise karunga."',
    gu: 'ઇન્ટરવ્યુમાં ખોટું અનુમાન લગાવવા કરતાં એમ કહેવું વધુ સારું છે: "અત્યારે મને ચોક્કસ યાદ નથી, પણ હું તેને આ રીતે ટેસ્ટ કે ડિબગ કરીશ."',
  },
  {
    en: 'Practice typing Python code for 20 minutes daily without autocomplete — muscle memory builds speed in live coding tests.',
    hi: 'Roz 20 minute bina copy-paste ke khud Python code type karein — isse coding test mein speed aur confidence dono badhte hain.',
    gu: 'રોજ 20 મિનિટ ઓટોકમ્પ્લીટ વગર જાતે Python કોડ ટાઇપ કરો — લાઇવ કોડિંગ ટેસ્ટમાં ઝડપ અને આત્મવિશ્વાસ વધે છે.',
  },
  {
    en: 'Learn at least 10 Excel formulas (`SUM`, `IF`, `AVERAGE`, `COUNTIF`, `VLOOKUP`) alongside Python — MIS & Analyst roles test both.',
    hi: 'Python ke saath Excel ke kam se kam 10 formulas (`SUM`, `IF`, `COUNTIF`, `VLOOKUP`) pakke rakhein — fresher roles mein dono pooche jate hain.',
    gu: 'Python ની સાથે Excel ના ઓછામાં ઓછા 10 ફોર્મ્યુલા (`SUM`, `IF`, `AVERAGE`, `COUNTIF`, `VLOOKUP`) પાક્કા કરો — બંને પૂછાય છે.',
  },
  {
    en: 'Keep your resume strictly 1 page with links to your working GitHub projects and verified Skill Cards.',
    hi: 'Apna fresher resume hamesha 1 page ka clean rakhein aur usme apne GitHub projects ke links zaroor lagayein.',
    gu: 'તમારું ફ્રેશર રિઝ્યુમ હંમેશા 1 પેજનું સ્વચ્છ રાખો અને તેમાં GitHub પ્રોજેક્ટ્સની લિંક્સ જરૂર મૂકો.',
  },
  {
    en: 'Read error messages from the bottom line up: Python’s last line tells you the exact ErrorType and what went wrong.',
    hi: 'Python error aane par hamesha sabse aakhri line pehle padhein — wahi batati hai ki kya aur kis line par galti hui hai.',
    gu: 'Python એરર આવે ત્યારે હંમેશા છેલ્લી લાઇનથી ઉપરની તરફ વાંચો — છેલ્લી લાઇન ચોક્કસ ભૂલ બતાવે છે.',
  },
  {
    en: 'Solve 1 Bug Hunter problem every day — companies spend more time maintaining existing code than writing brand new files.',
    hi: 'Roz kam se kam 1 Bug Hunter sawal solve karein — IT companies mein naye code se zyada purane code ke bugs fix karne hote hain.',
    gu: 'રોજ ઓછામાં ઓછો 1 બગ હન્ટર પ્રશ્ન સોલ્વ કરો — કંપનીઓમાં નવા કોડ કરતાં જૂના કોડના બગ સુધારવાનું કામ વધુ હોય છે.',
  },
  {
    en: 'Explain one concept you learned today on LinkedIn or to a friend — teaching is the fastest way to lock knowledge in memory.',
    hi: 'Aaj aapne jo naya concept seekha use apne dost ko samjhayein ya short post likhein — sikhane se concept hamesha yaad rehta hai.',
    gu: 'આજે તમે જે નવો કોન્સેપ્ટ શીખ્યા તે તમારા મિત્રને સમજાવો અથવા LinkedIn પર શેર કરો — બીજાને શીખવવાથી જ્ઞાન પાક્કું થાય છે.',
  },
];

export const DAILY_MICRO_CHALLENGES = [
  {
    id: 'dm-1',
    title: { en: '60-Second Savings Math', hi: '60-Second Bachat Math', gu: '60-સેકન્ડ બચત ગણિત' },
    prompt: {
      en: 'If you save ₹30 per day for 30 days, print the total savings using Python.',
      hi: 'Agar aap roz ₹30 bachate hain, toh 30 din ki total bachat Python se print karein.',
      gu: 'જો તમે રોજના ₹30 બચાવો છો, તો 30 દિવસની કુલ બચત Python વડે પ્રિન્ટ કરો.',
    },
    starterCode: 'daily_save = 30\ndays = 30\n# Print total savings below\nprint(daily_save * days)',
    expectedOutput: '900',
  },
  {
    id: 'dm-2',
    title: { en: '60-Second UPI Cashback Check', hi: '60-Second UPI Cashback Check', gu: '60-સેકન્ડ UPI કેશબેક તપાસ' },
    prompt: {
      en: 'Bill is 480 and cashback is 45. Print the final net amount paid.',
      hi: 'Bill ₹480 hai aur cashback ₹45 mila. Final paid amount print karein.',
      gu: 'બિલ ₹480 છે અને કેશબેક ₹45 મળ્યો. ચૂકવેલી અંતિમ રકમ પ્રિન્ટ કરો.',
    },
    starterCode: 'bill = 480\ncashback = 45\nprint(bill - cashback)',
    expectedOutput: '435',
  },
  {
    id: 'dm-3',
    title: { en: '60-Second Pass Count', hi: '60-Second Pass Count', gu: '60-સેકન્ડ પાસ ગણતરી' },
    prompt: {
      en: 'Count how many scores in [35, 62, 88, 29, 50] are >= 40 and print the count.',
      hi: 'List [35, 62, 88, 29, 50] mein kitne marks >= 40 hain unki ginti print karein.',
      gu: 'લિસ્ટ [35, 62, 88, 29, 50] માં કેટલા ગુણ >= 40 છે તેની સંખ્યા પ્રિન્ટ કરો.',
    },
    starterCode: 'marks = [35, 62, 88, 29, 50]\npassed = [m for m in marks if m >= 40]\nprint(len(passed))',
    expectedOutput: '3',
  },
  {
    id: 'dm-4',
    title: { en: '60-Second Chai Bill Split', hi: '60-Second Chai Bill Split', gu: '60-સેકન્ડ ચા બિલ ભાગલા' },
    prompt: {
      en: '4 friends split a ₹180 snacks bill equally. Print each person’s integer share.',
      hi: '4 doston ne ₹180 ka bill barabar baanta. Har ek ka hissa print karein.',
      gu: '4 મિત્રોએ ₹180 નું નાસ્તાનું બિલ સરખા ભાગે વહેંચ્યું. દરેકનો હિસ્સો પ્રિન્ટ કરો.',
    },
    starterCode: 'total_bill = 180\nfriends = 4\nprint(total_bill // friends)',
    expectedOutput: '45',
  },
  {
    id: 'dm-5',
    title: { en: '60-Second Username Formatter', hi: '60-Second Username Formatter', gu: '60-સેકન્ડ યુઝરનેમ ફોર્મેટર' },
    prompt: {
      en: 'Convert "  Aarav_Dev  " to clean lowercase without spaces and print it.',
      hi: '"  Aarav_Dev  " ko bina extra spaces ke lowercase mein print karein.',
      gu: '"  Aarav_Dev  " ને વધારાની સ્પેસ વગર lowercase માં પ્રિન્ટ કરો.',
    },
    starterCode: 'raw = "  Aarav_Dev  "\nprint(raw.strip().lower())',
    expectedOutput: 'aarav_dev',
  },
  {
    id: 'dm-6',
    title: { en: '60-Second Max Marks Finder', hi: '60-Second Max Marks Finder', gu: '60-સેકન્ડ મહત્તમ ગુણ શોધો' },
    prompt: {
      en: 'Print the highest mark from [71, 89, 64, 93, 82].',
      hi: 'List [71, 89, 64, 93, 82] mein sabse zyada marks print karein.',
      gu: 'લિસ્ટ [71, 89, 64, 93, 82] માંથી સૌથી વધુ ગુણ પ્રિન્ટ કરો.',
    },
    starterCode: 'scores = [71, 89, 64, 93, 82]\nprint(max(scores))',
    expectedOutput: '93',
  },
  {
    id: 'dm-7',
    title: { en: '60-Second Discount Price', hi: '60-Second Discount Price', gu: '60-સેકન્ડ ડિસ્કાઉન્ટ કિંમત' },
    prompt: {
      en: 'A ₹500 course book has a 20% discount. Print the final integer price.',
      hi: '₹500 ki book par 20% discount hai. Final price print karein.',
      gu: '₹500 ની બુક પર 20% ડિસ્કાઉન્ટ છે. અંતિમ પૂર્ણાંક કિંમત પ્રિન્ટ કરો.',
    },
    starterCode: 'price = 500\ndiscount_pct = 20\nfinal_price = price - (price * discount_pct // 100)\nprint(final_price)',
    expectedOutput: '400',
  },
];

export function getDayOfYearIndex(): number {
  const istDateStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  const [y, m, d] = istDateStr.split('-').map(Number);
  const utcDay = Date.UTC(y, (m || 1) - 1, d || 1);
  const utcStart = Date.UTC(y, 0, 0);
  return Math.floor((utcDay - utcStart) / (1000 * 60 * 60 * 24));
}
