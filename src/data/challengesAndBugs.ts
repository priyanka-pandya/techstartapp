import { BugHunterChallenge, CodingChallenge } from '../types';

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ch-sum-two',
    number: 1,
    title: { en: 'Sum of Two Numbers', hi: 'Do Numbers ka Sum', gu: 'બે સંખ્યાઓનો સરવાળો' },
    difficulty: 'Easy',
    topic: 'Input & Operators',
    xp: 25,
    isDaily: true,
    description: {
      en: 'Read two integer numbers from input (one per line) and print their sum.',
      hi: 'Input se do integer numbers padho (har line par ek) aur unka total sum print karo.',
      gu: 'ઇનપુટમાંથી બે પૂર્ણાંક સંખ્યાઓ (દરેક લાઇનમાં એક) વાંચો અને તેમનો સરવાળો પ્રિન્ટ કરો.',
    },
    starterCode: 'a = int(input())\nb = int(input())\n# Print the sum below\n',
    hints: [
      {
        en: 'Use + operator between a and b inside print().',
        hi: 'print() ke andar a aur b ke beech + operator lagao.',
        gu: 'print() ની અંદર a અને b ની વચ્ચે + ઓપરેટર વાપરો.',
      },
      {
        en: 'Example: print(a + b)',
        hi: 'Example: print(a + b)',
        gu: 'ઉદાહરણ: print(a + b)',
      },
    ],
    solutionCode: 'a = int(input())\nb = int(input())\nprint(a + b)',
    testCases: [
      { id: 't1', input: '5\n3', expectedOutput: '8', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '12\n28', expectedOutput: '40', isHidden: false, label: 'Sample 2' },
      { id: 't3', input: '-4\n10', expectedOutput: '6', isHidden: true, label: 'Hidden: Negative number' },
      { id: 't4', input: '0\n0', expectedOutput: '0', isHidden: true, label: 'Hidden: Zeros' },
    ],
  },
  {
    id: 'ch-even-odd',
    number: 2,
    title: { en: 'Even or Odd Checker', hi: 'Even ya Odd Checker', gu: 'બેકી (Even) કે એકી (Odd) તપાસ' },
    difficulty: 'Easy',
    topic: 'Conditions',
    xp: 25,
    description: {
      en: 'Read an integer number and print "Even" if divisible by 2, otherwise print "Odd".',
      hi: 'Ek integer number padho: agar 2 se poora divide ho toh "Even" print karo, warna "Odd".',
      gu: 'એક પૂર્ણાંક સંખ્યા વાંચો અને જો તે 2 થી નિઃશેષ ભાગી શકાય તો "Even" પ્રિન્ટ કરો, નહીંતર "Odd" પ્રિન્ટ કરો.',
    },
    starterCode: 'n = int(input())\n# Write your if-else below\n',
    hints: [
      {
        en: 'Use the modulo operator % to check remainder when divided by 2.',
        hi: '2 se divide karne par remainder check karne ke liye % operator use karo.',
        gu: '2 વડે ભાગ્યા પછી શેષ તપાસવા માટે % (modulo) ઓપરેટર વાપરો.',
      },
      {
        en: 'If n % 2 == 0, it is Even.',
        hi: 'Agar n % 2 == 0 ho, toh woh Even number hai.',
        gu: 'જો n % 2 == 0 હોય, તો તે Even સંખ્યા છે.',
      },
    ],
    solutionCode: 'n = int(input())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
    testCases: [
      { id: 't1', input: '4', expectedOutput: 'Even', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '7', expectedOutput: 'Odd', isHidden: false, label: 'Sample 2' },
      { id: 't3', input: '0', expectedOutput: 'Even', isHidden: true, label: 'Hidden: Zero' },
      { id: 't4', input: '99', expectedOutput: 'Odd', isHidden: true, label: 'Hidden: Large odd' },
    ],
  },
  {
    id: 'ch-even-1-to-n',
    number: 3,
    title: { en: 'Print Even Numbers up to N', hi: '1 se N tak Even Numbers Print Karo', gu: '1 થી N સુધીની બેકી (Even) સંખ્યાઓ પ્રિન્ટ કરો' },
    difficulty: 'Easy',
    topic: 'Loops',
    xp: 30,
    description: {
      en: 'Read integer N and print all even numbers from 1 to N (each on a new line).',
      hi: 'Integer N padho aur 1 se N tak saare even numbers nayi line mein print karo.',
      gu: 'પૂર્ણાંક N વાંચો અને 1 થી N સુધીની બધી બેકી સંખ્યાઓ (દરેક નવી લાઇનમાં) પ્રિન્ટ કરો.',
    },
    starterCode: 'n = int(input())\nfor i in range(1, n + 1):\n    # Check if i is even and print\n    pass\n',
    hints: [
      {
        en: 'Inside the for loop, check `if i % 2 == 0:`.',
        hi: 'Loop ke andar `if i % 2 == 0:` check karo.',
        gu: 'for લૂપની અંદર `if i % 2 == 0:` તપાસો.',
      },
      {
        en: 'Remove `pass` and write `print(i)` indented inside the if.',
        hi: '`pass` hata kar if ke andar indent ke saath `print(i)` likho.',
        gu: '`pass` હટાવીને if ની અંદર યોગ્ય જગ્યા (indent) સાથે `print(i)` લખો.',
      },
    ],
    solutionCode: 'n = int(input())\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        print(i)',
    testCases: [
      { id: 't1', input: '6', expectedOutput: '2\n4\n6', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '5', expectedOutput: '2\n4', isHidden: true, label: 'Hidden: Odd N' },
      { id: 't3', input: '10', expectedOutput: '2\n4\n6\n8\n10', isHidden: true, label: 'Hidden: N=10' },
    ],
  },
  {
    id: 'ch-largest-three',
    number: 4,
    title: { en: 'Largest of Three Numbers', hi: '3 Numbers mein Sabse Bada Number', gu: 'ત્રણ સંખ્યાઓમાંથી સૌથી મોટી સંખ્યા' },
    difficulty: 'Easy',
    topic: 'Conditions',
    xp: 30,
    description: {
      en: 'Read 3 integers (one per line) and print the largest one.',
      hi: '3 integers padho (har line par ek) aur unme se sabse bada number print karo.',
      gu: '3 પૂર્ણાંક સંખ્યાઓ (દરેક લાઇનમાં એક) વાંચો અને તેમાંની સૌથી મોટી સંખ્યા પ્રિન્ટ કરો.',
    },
    starterCode: 'a = int(input())\nb = int(input())\nc = int(input())\n# Print the maximum\n',
    hints: [
      {
        en: 'You can compare with if/elif/else or use Python’s built-in max(a, b, c).',
        hi: 'Aap if/elif/else se compare kar sakte ho ya Python ka built-in max(a, b, c) use kar sakte ho.',
        gu: 'તમે if/elif/else થી સરખામણી કરી શકો છો અથવા Python નું બિલ્ટ-ઇન max(a, b, c) વાપરી શકો છો.',
      },
    ],
    solutionCode: 'a = int(input())\nb = int(input())\nc = int(input())\nprint(max(a, b, c))',
    testCases: [
      { id: 't1', input: '10\n25\n15', expectedOutput: '25', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '-5\n-2\n-9', expectedOutput: '-2', isHidden: true, label: 'Hidden: Negatives' },
      { id: 't3', input: '7\n7\n7', expectedOutput: '7', isHidden: true, label: 'Hidden: All equal' },
    ],
  },
  {
    id: 'ch-count-vowels',
    number: 5,
    title: { en: 'Count Vowels in a Word', hi: 'Word mein Vowels Count Karo', gu: 'શબ્દમાં સ્વર (Vowels) ગણો' },
    difficulty: 'Medium',
    topic: 'Strings & Loops',
    xp: 45,
    description: {
      en: 'Read a word and print how many vowels (a, e, i, o, u — uppercase or lowercase) it contains.',
      hi: 'Ek word padho aur usme kitne vowels (a, e, i, o, u — capital ya small) hain, unka count print karo.',
      gu: 'એક શબ્દ વાંચો અને તેમાં કુલ કેટલા સ્વર (a, e, i, o, u — કેપિટલ કે સ્મોલ) છે તેની સંખ્યા પ્રિન્ટ કરો.',
    },
    starterCode: 'text = input()\ncount = 0\n# Loop through text.lower()\nprint(count)\n',
    hints: [
      {
        en: 'Convert text to lowercase with text.lower() first.',
        hi: 'Pehle text.lower() se saare letters lowercase mein convert kar lo.',
        gu: 'પહેલા text.lower() વડે બધા અક્ષરોને નાની એબીસીડી (lowercase) માં ફેરવો.',
      },
      {
        en: 'Check `if ch in "aeiou":` inside a `for ch in text.lower():` loop.',
        hi: '`for ch in text.lower():` loop ke andar `if ch in "aeiou":` check karo.',
        gu: '`for ch in text.lower():` લૂપની અંદર `if ch in "aeiou":` તપાસો.',
      },
    ],
    solutionCode: 'text = input()\ncount = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        count += 1\nprint(count)',
    testCases: [
      { id: 't1', input: 'India', expectedOutput: '3', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: 'Python', expectedOutput: '1', isHidden: false, label: 'Sample 2' },
      { id: 't3', input: 'AEIOU', expectedOutput: '5', isHidden: true, label: 'Hidden: Uppercase' },
      { id: 't4', input: 'sky', expectedOutput: '0', isHidden: true, label: 'Hidden: No vowels' },
    ],
  },
  {
    id: 'ch-prime-check',
    number: 6,
    title: { en: 'Prime Number Checker', hi: 'Prime Number Check Karo', gu: 'અવિભાજ્ય સંખ્યા (Prime) તપાસો' },
    difficulty: 'Medium',
    topic: 'Loops & Logic',
    xp: 50,
    description: {
      en: 'Read an integer n. Print "Prime" if n is a prime number, otherwise print "Not Prime". (Remember: 1 is Not Prime).',
      hi: 'Ek integer n padho. Agar n prime number hai toh "Prime" print karo, warna "Not Prime". (Yaad rakho: 1 Not Prime hota hai).',
      gu: 'પૂર્ણાંક n વાંચો. જો n અવિભાજ્ય સંખ્યા (Prime) હોય તો "Prime" પ્રિન્ટ કરો, નહીંતર "Not Prime". (યાદ રાખો: 1 એ Prime નથી).',
    },
    starterCode: 'n = int(input())\n# Check if n is prime\n',
    hints: [
      {
        en: 'Numbers less than 2 are always "Not Prime".',
        hi: '2 se chhote numbers hamesha "Not Prime" hote hain.',
        gu: '2 થી નાની સંખ્યાઓ હંમેશા "Not Prime" હોય છે.',
      },
      {
        en: 'Loop i from 2 to n - 1: if n % i == 0, it has a factor so it is Not Prime.',
        hi: '2 se n - 1 tak loop chala kar divide dekho; agar koi factor mila toh Not Prime hai.',
        gu: '2 થી n - 1 સુધી લૂપ ચલાવીને તપાસો; જો કોઈ સંખ્યા વડે નિઃશેષ ભાગી શકાય તો તે Not Prime છે.',
      },
    ],
    solutionCode: 'n = int(input())\nif n < 2:\n    print("Not Prime")\nelse:\n    is_prime = True\n    for i in range(2, n):\n        if n % i == 0:\n            is_prime = False\n            break\n    print("Prime" if is_prime else "Not Prime")',
    testCases: [
      { id: 't1', input: '7', expectedOutput: 'Prime', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '9', expectedOutput: 'Not Prime', isHidden: false, label: 'Sample 2' },
      { id: 't3', input: '1', expectedOutput: 'Not Prime', isHidden: true, label: 'Hidden: Edge n=1' },
      { id: 't4', input: '2', expectedOutput: 'Prime', isHidden: true, label: 'Hidden: Edge n=2' },
      { id: 't5', input: '29', expectedOutput: 'Prime', isHidden: true, label: 'Hidden: n=29' },
    ],
  },
  {
    id: 'ch-palindrome',
    number: 7,
    title: { en: 'Palindrome Word Checker', hi: 'Palindrome Word Check Karo', gu: 'પેલિન્ડ્રોમ (Palindrome) શબ્દ તપાસો' },
    difficulty: 'Medium',
    topic: 'Strings',
    xp: 45,
    description: {
      en: 'Read a word and print "Yes" if it reads the same forwards and backwards (case-insensitive), else "No".',
      hi: 'Ek word padho: agar seedha aur ulta padhne par same ho (jaise madam) toh "Yes" print karo, warna "No".',
      gu: 'એક શબ્દ વાંચો. જો તે સીધો અને ઊંધો સરખો જ વંચાય (જેમ કે madam) તો "Yes" પ્રિન્ટ કરો, નહીંતર "No".',
    },
    starterCode: 'word = input().strip().lower()\n# Compare word with its reverse\n',
    hints: [
      {
        en: 'In Python, `word[::-1]` reverses a string!',
        hi: 'Python mein `word[::-1]` likhne se string reverse (ulti) ho jati hai!',
        gu: 'Python માં `word[::-1]` લખવાથી આખી સ્ટ્રિંગ ઊંધી (reverse) થઈ જાય છે!',
      },
    ],
    solutionCode: 'word = input().strip().lower()\nif word == word[::-1]:\n    print("Yes")\nelse:\n    print("No")',
    testCases: [
      { id: 't1', input: 'Madam', expectedOutput: 'Yes', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: 'Code', expectedOutput: 'No', isHidden: false, label: 'Sample 2' },
      { id: 't3', input: 'nayan', expectedOutput: 'Yes', isHidden: true, label: 'Hidden: Hindi name' },
    ],
  },
  {
    id: 'ch-factorial',
    number: 8,
    title: { en: 'Factorial Calculator', hi: 'Factorial Calculator', gu: 'ફેક્ટોરિયલ (Factorial) ગણતરી' },
    difficulty: 'Medium',
    topic: 'Functions & Loops',
    xp: 50,
    description: {
      en: 'Read integer n (>= 0) and print n! (factorial of n). Remember 0! = 1.',
      hi: 'Integer n (>= 0) padho aur uska factorial (n!) print karo. Yaad rakho 0! = 1 hota hai.',
      gu: 'પૂર્ણાંક n (>= 0) વાંચો અને તેનો ફેક્ટોરિયલ (n!) પ્રિન્ટ કરો. યાદ રાખો કે 0! = 1 થાય છે.',
    },
    starterCode: 'n = int(input())\nans = 1\n# Multiply from 1 to n\nprint(ans)\n',
    hints: [
      {
        en: 'Start ans = 1 and loop `for i in range(1, n + 1): ans *= i`.',
        hi: 'ans = 1 lo aur loop chalao `for i in range(1, n + 1): ans *= i`.',
        gu: 'ans = 1 રાખો અને `for i in range(1, n + 1): ans *= i` લૂપ ચલાવો.',
      },
    ],
    solutionCode: 'n = int(input())\nans = 1\nfor i in range(1, n + 1):\n    ans *= i\nprint(ans)',
    testCases: [
      { id: 't1', input: '5', expectedOutput: '120', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '0', expectedOutput: '1', isHidden: true, label: 'Hidden: 0!' },
      { id: 't3', input: '6', expectedOutput: '720', isHidden: true, label: 'Hidden: 6!' },
    ],
  },
  {
    id: 'ch-fibonacci',
    number: 9,
    title: { en: 'Nth Fibonacci Number', hi: 'Nth Fibonacci Number', gu: 'N-મો ફિબોનાકી (Fibonacci) નંબર' },
    difficulty: 'Hard',
    topic: 'Algorithms',
    xp: 75,
    description: {
      en: 'Fibonacci sequence starts 0, 1, 1, 2, 3, 5, 8... Given n (1-indexed: fib(1)=0, fib(2)=1, fib(3)=1), print the nth number.',
      hi: 'Fibonacci series 0, 1, 1, 2, 3, 5... se start hoti hai. Diye gaye n (fib(1)=0, fib(2)=1) par nth number print karo.',
      gu: 'ફિબોનાકી શ્રેણી 0, 1, 1, 2, 3, 5... થી શરૂ થાય છે. આપેલ n (fib(1)=0, fib(2)=1) માટે n-મો નંબર પ્રિન્ટ કરો.',
    },
    starterCode: 'n = int(input())\na, b = 0, 1\n# Print nth Fibonacci number\n',
    hints: [
      {
        en: 'Handle n == 1 separately (prints 0). For n > 1, update `a, b = b, a + b` in a loop.',
        hi: 'n == 1 par 0 print karo. n > 1 ke liye loop mein `a, b = b, a + b` update karo.',
        gu: 'n == 1 માટે 0 પ્રિન્ટ કરો. n > 1 માટે લૂપમાં `a, b = b, a + b` અપડેટ કરો.',
      },
    ],
    solutionCode: 'n = int(input())\nif n == 1:\n    print(0)\nelse:\n    a, b = 0, 1\n    for _ in range(n - 2):\n        a, b = b, a + b\n    print(b)',
    testCases: [
      { id: 't1', input: '6', expectedOutput: '5', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '1', expectedOutput: '0', isHidden: true, label: 'Hidden: n=1' },
      { id: 't3', input: '8', expectedOutput: '13', isHidden: true, label: 'Hidden: n=8' },
    ],
  },
  {
    id: 'ch-word-freq',
    number: 10,
    title: { en: 'Second Largest Unique Number', hi: 'Second Largest Unique Number', gu: 'બીજી સૌથી મોટી અનન્ય (Unique) સંખ્યા' },
    difficulty: 'Hard',
    topic: 'Lists & Sets',
    xp: 80,
    description: {
      en: 'Read space-separated integers on one line and print the second largest unique number.',
      hi: 'Ek line mein space-separated integers padho aur unme second largest unique number print karo.',
      gu: 'એક જ લાઇનમાં સ્પેસથી અલગ કરેલી પૂર્ણાંક સંખ્યાઓ વાંચો અને બીજી સૌથી મોટી અનન્ય (unique) સંખ્યા પ્રિન્ટ કરો.',
    },
    starterCode: 'parts = input().split()\nnums = [int(x) for x in parts]\n# Find second largest unique\n',
    hints: [
      {
        en: 'Use `set(nums)` to remove duplicates, then `sorted(..., reverse=True)` and pick index [1].',
        hi: 'Duplicates hatane ke liye `set(nums)` use karo, phir `sorted(..., reverse=True)` mein index [1] lo.',
        gu: 'ડુપ્લિકેટ સંખ્યાઓ દૂર કરવા `set(nums)` વાપરો, પછી `sorted(..., reverse=True)` કરીને ઇન્ડેક્સ [1] લો.',
      },
    ],
    solutionCode: 'parts = input().split()\nnums = sorted(list(set([int(x) for x in parts])), reverse=True)\nprint(nums[1])',
    testCases: [
      { id: 't1', input: '10 20 20 5 15', expectedOutput: '15', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '99 100 99', expectedOutput: '99', isHidden: true, label: 'Hidden: Duplicates' },
      { id: 't3', input: '-10 -3 -1 -5', expectedOutput: '-3', isHidden: true, label: 'Hidden: Negatives' },
    ],
  },
  {
    id: 'ch-oop-wallet',
    number: 11,
    title: { en: 'OOP Wallet Balance Class', hi: 'OOP Wallet Balance Class', gu: 'OOP વોલેટ બેલેન્સ ક્લાસ' },
    difficulty: 'Hard',
    topic: 'OOP Classes',
    xp: 90,
    description: {
      en: 'Read initial balance and add_amt (one per line). Create a Wallet class with deposit(amt) and print the final balance.',
      hi: 'Initial balance aur deposit amount padho. Ek Wallet class banao jisme deposit() method ho aur final balance print karo.',
      gu: 'શરૂઆતનું બેલેન્સ અને add_amt વાંચો. deposit(amt) મેથડ સાથે Wallet ક્લાસ બનાવો અને અંતિમ બેલેન્સ પ્રિન્ટ કરો.',
    },
    starterCode: 'start = int(input())\nadd = int(input())\n\nclass Wallet:\n    def __init__(self, bal):\n        self.bal = bal\n    def deposit(self, amt):\n        # Add amt to self.bal\n        pass\n\nw = Wallet(start)\nw.deposit(add)\nprint(w.bal)\n',
    hints: [
      {
        en: 'Inside `deposit(self, amt):`, replace `pass` with `self.bal += amt`.',
        hi: '`deposit(self, amt):` ke andar `pass` hata kar `self.bal += amt` likho.',
        gu: '`deposit(self, amt):` ની અંદર `pass` હટાવીને `self.bal += amt` લખો.',
      },
    ],
    solutionCode: 'start = int(input())\nadd = int(input())\n\nclass Wallet:\n    def __init__(self, bal):\n        self.bal = bal\n    def deposit(self, amt):\n        self.bal += amt\n\nw = Wallet(start)\nw.deposit(add)\nprint(w.bal)',
    testCases: [
      { id: 't1', input: '500\n250', expectedOutput: '750', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '0\n1200', expectedOutput: '1200', isHidden: true, label: 'Hidden: Zero start' },
      { id: 't3', input: '100\n0', expectedOutput: '100', isHidden: true, label: 'Hidden: Zero deposit' },
    ],
  },
  {
    id: 'ch-binary-search',
    number: 12,
    title: { en: 'Binary Search Target Index', hi: 'Binary Search Target Index Dhoondho', gu: 'બાયનરી સર્ચ ટાર્ગેટ ઇન્ડેક્સ' },
    difficulty: 'Hard',
    topic: 'DSA · Binary Search',
    xp: 95,
    description: {
      en: 'Line 1 has sorted space-separated numbers. Line 2 has target integer. Print its 0-based index, or -1 if missing.',
      hi: 'Line 1 mein sorted numbers (space separated) aur Line 2 mein target number hai. Target ka index print karo (na mile toh -1).',
      gu: 'લાઇન 1 માં સોર્ટ કરેલા નંબરો છે અને લાઇન 2 માં ટાર્ગેટ સંખ્યા છે. તેનો 0-આધારિત ઇન્ડેક્સ પ્રિન્ટ કરો, અથવા ન મળે તો -1.',
    },
    starterCode: 'arr = [int(x) for x in input().split()]\ntarget = int(input())\n\nlow, high = 0, len(arr) - 1\nans = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    # Check arr[mid] vs target\n    break\nprint(ans)\n',
    hints: [
      {
        en: 'If `arr[mid] == target`: set `ans = mid` and `break`. If `arr[mid] < target`: `low = mid + 1`, else `high = mid - 1`.',
        hi: 'Agar `arr[mid] == target` ho toh `ans = mid; break`, chhota ho toh `low = mid + 1`, bada ho toh `high = mid - 1`.',
        gu: 'જો `arr[mid] == target` હોય તો `ans = mid; break`, નાનું હોય તો `low = mid + 1`, નહીંતર `high = mid - 1`.',
      },
    ],
    solutionCode: 'arr = [int(x) for x in input().split()]\ntarget = int(input())\n\nlow, high = 0, len(arr) - 1\nans = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        ans = mid\n        break\n    elif arr[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(ans)',
    testCases: [
      { id: 't1', input: '10 20 30 40 50\n40', expectedOutput: '3', isHidden: false, label: 'Sample 1' },
      { id: 't2', input: '2 4 6 8\n5', expectedOutput: '-1', isHidden: false, label: 'Sample 2 (Not Found)' },
      { id: 't3', input: '100\n100', expectedOutput: '0', isHidden: true, label: 'Hidden: Single element' },
    ],
  },
];

export const BUG_HUNTER_CHALLENGES: BugHunterChallenge[] = [
  {
    id: 'bug-1',
    number: 1,
    title: { en: 'Missing Bracket in Greeting', hi: 'Bracket Missing Hai', gu: 'ગ્રીટિંગમાં બ્રેકેટ (Bracket) ખૂટે છે' },
    difficulty: 'Easy',
    xp: 30,
    sampleInput: 'Asha',
    buggyCode: 'name = input("Enter your name: "\nprint("Hello " + name)',
    expectedOutput: 'Hello Asha',
    hints: [
      {
        en: 'Look carefully at the end of line 1.',
        hi: 'Line 1 ke end mein dhyan se dekho.',
        gu: 'લાઇન 1 ના અંતમાં ધ્યાનથી જુઓ.',
      },
      {
        en: 'Every opening bracket `(` must have a matching closing bracket `)`.',
        hi: 'Har open bracket `(` ke baad closing bracket `)` hona zaroori hai.',
        gu: 'દરેક ખુલતા બ્રેકેટ `(` પછી બંધ થતો બ્રેકેટ `)` હોવો જરૂરી છે.',
      },
    ],
    fixedCode: 'name = input("Enter your name: ")\nprint("Hello " + name)',
    whyItHappened: {
      en: 'Missing closing parenthesis `)` in `input()` caused Python to fail reading the line.',
      hi: '`input()` mein closing bracket `)` miss hone ki wajah se Python line read nahi kar paya.',
      gu: '`input()` માં બંધ થતો કૌંસ `)` ન હોવાથી Python લાઇન વાંચી શક્યું નહીં.',
    },
  },
  {
    id: 'bug-2',
    number: 2,
    title: { en: 'String + Number Trap', hi: 'String aur Number ka Trap', gu: 'સ્ટ્રિંગ અને નંબરની ભૂલ' },
    difficulty: 'Easy',
    xp: 35,
    sampleInput: '5\n3',
    buggyCode: 'a = input()\nb = input()\nprint(a + b)',
    expectedOutput: '8',
    hints: [
      {
        en: 'Right now, input() gives text strings, so "5" + "3" prints "53"!',
        hi: 'Abhi input() text string de raha hai, isliye "5" + "3" se "53" ban raha hai!',
        gu: 'અત્યારે input() ટેક્સ્ટ સ્ટ્રિંગ આપે છે, એટલે "5" + "3" થી "53" પ્રિન્ટ થાય છે!',
      },
      {
        en: 'Wrap input() with int() to convert text into numbers.',
        hi: 'Text ko number mein badalne ke liye input() ko int() mein wrap karo.',
        gu: 'ટેક્સ્ટને નંબરમાં ફેરવવા માટે input() ની ફરતે int() લખો.',
      },
    ],
    fixedCode: 'a = int(input())\nb = int(input())\nprint(a + b)',
    whyItHappened: {
      en: '`input()` always returns a string. Without `int()`, `+` joins two strings instead of adding numbers.',
      hi: '`input()` hamesha string return karta hai. `int()` ke bina `+` numbers add karne ke bajay text jod deta hai.',
      gu: '`input()` હંમેશા સ્ટ્રિંગ આપે છે. `int()` વગર `+` નંબર ઉમેરવાને બદલે બે સ્ટ્રિંગ જોડી દે છે.',
    },
  },
  {
    id: 'bug-3',
    number: 3,
    title: { en: 'Assignment (=) vs Comparison (==)', hi: 'Assignment (=) vs Comparison (==) ki Galti', gu: 'અસાઇનમેન્ટ (=) અને સરખામણી (==) ની ભૂલ' },
    difficulty: 'Easy',
    xp: 35,
    buggyCode: 'marks = 100\nif marks = 100:\n    print("Full Score!")',
    expectedOutput: 'Full Score!',
    hints: [
      {
        en: 'Look at line 2 inside the `if` condition.',
        hi: 'Line 2 mein `if` condition ke andar dekho.',
        gu: 'લાઇન 2 માં `if` શરતની અંદર જુઓ.',
      },
      {
        en: 'Single `=` stores a value; double `==` compares two values.',
        hi: 'Single `=` value store karta hai; compare karne ke liye double `==` lagta hai.',
        gu: 'એક `=` વેલ્યુ સ્ટોર કરે છે; બે વેલ્યુ સરખાવવા માટે `==` વપરાય છે.',
      },
    ],
    fixedCode: 'marks = 100\nif marks == 100:\n    print("Full Score!")',
    whyItHappened: {
      en: 'Using `=` inside an `if` condition is a SyntaxError because Python uses `==` to test equality.',
      hi: '`if` ke andar `=` likhne se SyntaxError aata hai kyunki equality check ke liye `==` chahiye.',
      gu: '`if` ની અંદર `=` વાપરવાથી SyntaxError આવે છે કારણ કે સમાનતા તપાસવા `==` જરૂરી છે.',
    },
  },
  {
    id: 'bug-4',
    number: 4,
    title: { en: 'Missing Colon & Indentation', hi: 'Colon (:) aur Space Missing Hai', gu: 'કોલન (:) અને ઇન્ડેન્ટેશનની ભૂલ' },
    difficulty: 'Easy',
    xp: 35,
    buggyCode: 'for i in range(3)\nprint(i)',
    expectedOutput: '0\n1\n2',
    hints: [
      {
        en: 'Two tiny things are missing: one at the end of line 1, and spaces at the start of line 2.',
        hi: 'Do chhoti cheezein missing hain: line 1 ke end mein `:` aur line 2 ke start mein spaces.',
        gu: 'બે નાની બાબતો ખૂટે છે: લાઇન 1 ના અંતમાં `:` અને લાઇન 2 ની શરૂઆતમાં સ્પેસ.',
      },
      {
        en: 'Add `:` after `range(3)` and indent `print(i)` by 4 spaces.',
        hi: '`range(3)` ke baad `:` lagao aur `print(i)` ke aage 4 spaces do.',
        gu: '`range(3)` પછી `:` મૂકો અને `print(i)` આગળ 4 સ્પેસ આપો.',
      },
    ],
    fixedCode: 'for i in range(3):\n    print(i)',
    whyItHappened: {
      en: 'Python uses `:` to start a block and 4 spaces to show which lines belong inside the loop.',
      hi: 'Python mein block start karne ke liye `:` aur loop ke andar ki lines dikhane ke liye 4 spaces zaroori hain.',
      gu: 'Python માં બ્લોક શરૂ કરવા `:` અને લૂપની અંદરનો કોડ બતાવવા 4 સ્પેસ જરૂરી છે.',
    },
  },
  {
    id: 'bug-5',
    number: 5,
    title: { en: 'Off-by-One Loop Range', hi: 'Range mein 1 Kam Ginti (Off-by-One)', gu: 'લૂપ રેન્જમાં 1 ઓછી ગણતરી (Off-by-One)' },
    difficulty: 'Medium',
    xp: 45,
    buggyCode: 'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)',
    expectedOutput: '15',
    hints: [
      {
        en: 'We want the sum of 1 + 2 + 3 + 4 + 5 = 15. What does range(1, 5) stop at?',
        hi: 'Hume 1+2+3+4+5 = 15 chahiye. range(1, 5) kahan par rukta hai?',
        gu: 'આપણે 1 + 2 + 3 + 4 + 5 = 15 જોઈએ છે. range(1, 5) ક્યાં અટકે છે?',
      },
      {
        en: 'range(1, 5) stops BEFORE 5! Change 5 to 6.',
        hi: 'range(1, 5) toh 5 se PEHLE hi ruk jata hai! 5 ko change karke 6 karo.',
        gu: 'range(1, 5) 5 પહેલા જ અટકી જાય છે! 5 ને બદલીને 6 કરો.',
      },
    ],
    fixedCode: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
    whyItHappened: {
      en: 'In Python, `range(start, stop)` never includes `stop`. To include 5, use `range(1, 6)`.',
      hi: 'Python mein `range(start, stop)` mein last number include nahi hota. 5 ko shamil karne ke liye `range(1, 6)` likho.',
      gu: 'Python માં `range(start, stop)` માં છેલ્લી સંખ્યા સામેલ થતી નથી. 5 ઉમેરવા માટે `range(1, 6)` વાપરો.',
    },
  },
  {
    id: 'bug-6',
    number: 6,
    title: { en: 'Function Prints Instead of Returns', hi: 'Function Return Karna Bhool Gaya', gu: 'ફંક્શન return કરવાનું ભૂલી ગયું' },
    difficulty: 'Medium',
    xp: 50,
    buggyCode: 'def add_bonus(score):\n    score + 10\n\nresult = add_bonus(40)\nprint(result)',
    expectedOutput: '50',
    hints: [
      {
        en: 'Right now, `add_bonus` calculates `score + 10` but throws it away, so `result` is `None`.',
        hi: 'Abhi function `score + 10` calculate toh kar raha hai par wapas nahi bhej raha, isliye `result` None aa raha hai.',
        gu: 'અત્યારે `add_bonus` ગણતરી કરે છે પણ વેલ્યુ પાછી મોકલતું નથી, એટલે `result` None આવે છે.',
      },
      {
        en: 'Add `return` before `score + 10`.',
        hi: '`score + 10` se pehle `return` likho.',
        gu: '`score + 10` ની આગળ `return` લખો.',
      },
    ],
    fixedCode: 'def add_bonus(score):\n    return score + 10\n\nresult = add_bonus(40)\nprint(result)',
    whyItHappened: {
      en: 'Functions return `None` by default unless you explicitly write `return value`.',
      hi: 'Agar function mein `return` na likho, toh woh by default `None` return karta hai.',
      gu: 'જો તમે સ્પષ્ટપણે `return` ન લખો, તો ફંક્શન ડિફોલ્ટ રૂપે `None` પરત કરે છે.',
    },
  },
  {
    id: 'bug-7',
    number: 7,
    title: { en: 'Infinite While Loop', hi: 'Na Rukne Wala While Loop', gu: 'અનંત (Infinite) While લૂપ' },
    difficulty: 'Medium',
    xp: 55,
    buggyCode: 'count = 1\nwhile count <= 3:\n    print(count)',
    expectedOutput: '1\n2\n3',
    hints: [
      {
        en: '`count` starts at 1 and never changes, so `count <= 3` stays True forever!',
        hi: '`count` hamesha 1 hi rehta hai aur change nahi hota, isliye loop kabhi nahi rukta!',
        gu: '`count` 1 થી શરૂ થાય છે અને ક્યારેય બદલાતો નથી, તેથી શરત હંમેશા True રહે છે!',
      },
      {
        en: 'Add `count += 1` inside the while loop.',
        hi: 'while loop ke andar `count += 1` add karo.',
        gu: 'while લૂપની અંદર `count += 1` ઉમેરો.',
      },
    ],
    fixedCode: 'count = 1\nwhile count <= 3:\n    print(count)\n    count += 1',
    whyItHappened: {
      en: 'A `while` loop must change the variable in its condition so it eventually becomes False and stops.',
      hi: '`while` loop ke andar counter badhana zaroori hai taaki condition aage chalkar False ho aur loop ruke.',
      gu: '`while` લૂપમાં કંડિશનનો વેરિયેબલ બદલવો જરૂરી છે જેથી લૂપ અંતે બંધ થઈ શકે.',
    },
  },
  {
    id: 'bug-8',
    number: 8,
    title: { en: 'List Index Out of Range', hi: 'List Index Range se Bahar', gu: 'લિસ્ટ ઇન્ડેક્સ રેન્જની બહાર' },
    difficulty: 'Hard',
    xp: 65,
    buggyCode: 'items = ["Pen", "Book", "Bag"]\nprint(items[3])',
    expectedOutput: 'Bag',
    hints: [
      {
        en: 'Python starts counting list positions at 0, not 1.',
        hi: 'Python list ki ginti 1 se nahi, 0 se shuru karta hai.',
        gu: 'Python લિસ્ટની ગણતરી 1 થી નહીં પણ 0 થી શરૂ કરે છે.',
      },
      {
        en: '"Pen" is at 0, "Book" is at 1, so "Bag" is at index 2 (or -1).',
        hi: '"Pen" 0 par hai, "Book" 1 par, toh "Bag" index 2 (ya -1) par hai.',
        gu: '"Pen" 0 પર છે, "Book" 1 પર, એટલે "Bag" ઇન્ડેક્સ 2 (અથવા -1) પર છે.',
      },
    ],
    fixedCode: 'items = ["Pen", "Book", "Bag"]\nprint(items[2])',
    whyItHappened: {
      en: 'A 3-item list has valid indices 0, 1, and 2. Asking for index 3 causes an IndexError.',
      hi: '3 items ki list mein sirf 0, 1 aur 2 indices hote hain. Index 3 maangne par IndexError aata hai.',
      gu: '3 વસ્તુઓના લિસ્ટમાં માત્ર 0, 1 અને 2 ઇન્ડેક્સ હોય છે. ઇન્ડેક્સ 3 માંગવાથી IndexError આવે છે.',
    },
  },
];

export const THINK_LIKE_DEV_GUIDES = [
  {
    id: 'dev-read-errors',
    title: {
      en: '1. Read Error Messages Calmly (Bottom-Up)',
      hi: '1. Error Messages ko Shanti se Bottom-Up Padho',
      gu: '1. એરર મેસેજને શાંતિથી નીચેથી ઉપર વાંચો',
    },
    summary: {
      en: 'Beginners panic when they see red text. Senior developers smile because Python tells you the exact line number and reason at the bottom!',
      hi: 'Red color ka error dekh kar panic mat karo! Senior developers khush hote hain kyunki Python sabse neeche wali line mein exact reason aur line number bata deta hai.',
      gu: 'લાલ એરર જોઈને ગભરાશો નહીં! સિનિયર ડેવલપર્સ ખુશ થાય છે કારણ કે Python નીચેની લાઇનમાં ચોક્કસ લાઇન નંબર અને કારણ જણાવે છે.',
    },
    steps: [
      {
        en: 'Step 1: Look at the LAST line first (e.g., `SyntaxError` or `NameError`).',
        hi: 'Step 1: Sabse pehle LAST line padho (jaise `SyntaxError` ya `NameError`).',
        gu: 'પગલું 1: સૌથી પહેલા છેલ્લી લાઇન જુઓ (જેમ કે `SyntaxError` અથવા `NameError`).',
      },
      {
        en: 'Step 2: Check the line number mentioned right above it (e.g., `line 4`).',
        hi: 'Step 2: Uske theek upar likha line number dekho (jaise `line 4`).',
        gu: 'પગલું 2: તેની બરાબર ઉપર લખેલ લાઇન નંબર તપાસો (જેમ કે `line 4`).',
      },
      {
        en: 'Step 3: Check that line AND the line right before it (missing brackets often show up one line late).',
        hi: 'Step 3: Us line ke saath-saath uske theek pehle wali line bhi check karo (missing bracket aksar ek line baad dikhta hai).',
        gu: 'પગલું 3: તે લાઇન અને તેની આગળની લાઇન બંને તપાસો (ખૂટતા બ્રેકેટ ઘણીવાર એક લાઇન પછી દેખાય છે).',
      },
    ],
  },
  {
    id: 'dev-print-debug',
    title: {
      en: '2. Use print() Like a Flashlight',
      hi: '2. Torch ki Tarah print() se Bug Dhoondho',
      gu: '2. ટોર્ચની જેમ print() વાપરીને બગ શોધો',
    },
    summary: {
      en: 'When your code runs without crashing but gives the wrong answer, print variables mid-way to see where the math changed.',
      hi: 'Jab code bina crash hue galat answer de, toh beech mein `print("DEBUG:", variable)` laga kar dekho ki value kahan badli.',
      gu: 'જ્યારે કોડ એરર વગર ખોટો જવાબ આપે, ત્યારે વચ્ચે `print("DEBUG:", variable)` મૂકીને જુઓ કે ગણતરી ક્યાં બદલાઈ.',
    },
    steps: [
      {
        en: 'Add `print("DEBUG:", variable_name)` right before the wrong output.',
        hi: 'Galat output se theek pehle `print("DEBUG:", variable_name)` add karo.',
        gu: 'ખોટા આઉટપુટની બરાબર પહેલા `print("DEBUG:", variable_name)` ઉમેરો.',
      },
      {
        en: 'Once you spot and fix the bug, remove the temporary debug print.',
        hi: 'Bug milte hi aur fix karte hi temporary debug print hata do.',
        gu: 'બગ મળી જાય અને ફિક્સ થઈ જાય એટલે કામચલાઉ debug print દૂર કરો.',
      },
    ],
  },
  {
    id: 'dev-break-down',
    title: {
      en: '3. Break Big Problems Into Tiny Steps',
      hi: '3. Bade Problem ko Chhote Steps mein Todo',
      gu: '3. મોટી સમસ્યાને નાના ભાગોમાં વહેંચો',
    },
    summary: {
      en: 'Never try to write a 50-line app in one shot. Write 3 lines, run, verify, then add the next 3 lines.',
      hi: 'Ek baar mein 50 line ka code likhne ki koshish mat karo. 3 line likho, run karke check karo, phir aage badho.',
      gu: 'એકસાથે 50 લાઇનનો કોડ લખવાનો પ્રયાસ ન કરો. 3 લાઇન લખો, ચલાવીને તપાસો, અને પછી આગળ વધો.',
    },
    steps: [
      {
        en: 'Step 1: Understand exact Inputs and Outputs first.',
        hi: 'Step 1: Pehle exact Input aur Output clear samjho.',
        gu: 'પગલું 1: પહેલા ચોક્કસ ઇનપુટ અને આઉટપુટ શું છે તે સમજો.',
      },
      {
        en: 'Step 2: Write plain English/Hinglish/Gujarati comments for each step before coding.',
        hi: 'Step 2: Code likhne se pehle comments mein apne asaan steps likh lo.',
        gu: 'પગલું 2: કોડ લખતા પહેલા કોમેન્ટમાં દરેક પગલું સરળ ભાષામાં લખી લો.',
      },
      {
        en: 'Step 3: Build & test one step at a time.',
        hi: 'Step 3: Ek-ek step likho aur turant test karo.',
        gu: 'પગલું 3: એક સમયે એક જ સ્ટેપ બનાવો અને ટેસ્ટ કરો.',
      },
    ],
  },
  {
    id: 'dev-clean-vs-pro',
    title: {
      en: '4. Beginner vs Clean vs Professional Code',
      hi: '4. Beginner vs Clean vs Pro Code',
      gu: '4. બિગિનર vs ક્લીન vs પ્રોફેશનલ કોડ',
    },
    summary: {
      en: 'Good code works; professional code is easy for another human to read 6 months later.',
      hi: 'Sirf chalne wala code kaafi nahi — pro code aisa hota hai jise koi dusra developer 6 mahine baad bhi asani se padh sake.',
      gu: 'માત્ર ચાલતો કોડ પૂરતો નથી; પ્રોફેશનલ કોડ એવો હોય છે જે બીજો ડેવલપર 6 મહિના પછી પણ સરળતાથી વાંચી શકે.',
    },
    steps: [
      {
        en: 'Beginner: `a = 500; b = 0.18; print(a + a*b)` (unclear names)',
        hi: 'Beginner: `a = 500; b = 0.18` (naam se pata nahi chal raha kya hai)',
        gu: 'બિગિનર: `a = 500; b = 0.18` (અસ્પષ્ટ નામો)',
      },
      {
        en: 'Clean: `price = 500; gst_rate = 0.18; print(price + price * gst_rate)`',
        hi: 'Clean: `price = 500; gst_rate = 0.18` (naam padhte hi matlab clear hai)',
        gu: 'ક્લીન: `price = 500; gst_rate = 0.18` (નામ પરથી અર્થ સ્પષ્ટ થાય છે)',
      },
      {
        en: 'Pro: Wrap into a reusable `calculate_bill(price, gst_rate=0.18)` function with a docstring and edge-case checks.',
        hi: 'Pro: Ise reusable `calculate_bill()` function mein wrap karo taaki har jagah use ho sake.',
        gu: 'પ્રોફેશનલ: તેને ફરી વાપરી શકાય તેવા `calculate_bill()` ફંક્શનમાં લખો અને એજ-કેસ તપાસો.',
      },
    ],
  },
  {
    id: 'dev-git-github',
    title: {
      en: '5. Git & GitHub Basics for Your Portfolio',
      hi: '5. Portfolio ke liye Git aur GitHub Basics',
      gu: '5. પોર્ટફોલિયો માટે Git અને GitHub ની મૂળભૂત વાતો',
    },
    summary: {
      en: 'Git tracks changes on your computer like "save points" in a game; GitHub stores your code online so recruiters can see your real work.',
      hi: 'Git aapke laptop par code ke save-points banata hai aur GitHub aapke kaam ko online dikhata hai jisse recruiters aapki real skill dekhte hain.',
      gu: 'Git તમારા કોમ્પ્યુટર પર ગેમના "સેવ પોઇન્ટ" ની જેમ ફેરફારો ટ્રેક કરે છે; GitHub તમારો કોડ ઓનલાઇન રાખે છે જેથી કંપનીઓ તમારું કામ જોઈ શકે.',
    },
    steps: [
      {
        en: '`git init` -> starts tracking your project folder.',
        hi: '`git init` -> aapke project folder mein tracking start karta hai.',
        gu: '`git init` -> તમારા પ્રોજેક્ટ ફોલ્ડરમાં ટ્રેકિંગ શરૂ કરે છે.',
      },
      {
        en: '`git add .` & `git commit -m "Add calculator"` -> saves a labeled checkpoint.',
        hi: '`git add .` aur `git commit -m "..."` -> ek labeled checkpoint save karta hai.',
        gu: '`git add .` અને `git commit -m "..."` -> લેબલ સાથેનો ચેકપોઇન્ટ સેવ કરે છે.',
      },
      {
        en: '`git push` -> uploads your project safely to your GitHub profile.',
        hi: '`git push` -> code ko safely aapki GitHub profile par upload karta hai.',
        gu: '`git push` -> તમારો પ્રોજેક્ટ સુરક્ષિત રીતે GitHub પર અપલોડ કરે છે.',
      },
    ],
  },
];
