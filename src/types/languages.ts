export interface LanguageDefinition {
  id: string;
  label: string;
  monacoLanguage: string;
  fileExtension: string;
  executionSupported: boolean;
  defaultFileName: string;
  starterTemplate: string;
}

export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  {
    id: 'python',
    label: 'Python',
    monacoLanguage: 'python',
    fileExtension: '.py',
    executionSupported: true,
    defaultFileName: 'main.py',
    starterTemplate: `# Python Playground
# Write and execute any Python code freely

def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("World"))

# Try lists, loops, dictionary manipulations or custom logic:
numbers = [1, 2, 3, 4, 5]
squares = [n ** 2 for n in numbers]
print("Squares:", squares)
`
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    monacoLanguage: 'javascript',
    fileExtension: '.js',
    executionSupported: true,
    defaultFileName: 'index.js',
    starterTemplate: `// JavaScript Playground
// Write and execute modern ES6+ JavaScript freely

function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("VYNTAX"));

const nums = [1, 2, 3, 4, 5];
const doubled = nums.map((n) => n * 2);
console.log("Doubled:", JSON.stringify(doubled));
`
  },
  {
    id: 'web',
    label: 'Web (HTML/CSS/JS)',
    monacoLanguage: 'html',
    fileExtension: '.html',
    executionSupported: true,
    defaultFileName: 'index.html',
    starterTemplate: `<div class="card">
  <h1>Hello, Web!</h1>
  <p>Edit HTML, CSS, and JavaScript with live preview.</p>
  <button id="btn">Click me (0)</button>
</div>`
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    monacoLanguage: 'typescript',
    fileExtension: '.ts',
    executionSupported: true,
    defaultFileName: 'index.ts',
    starterTemplate: `// TypeScript Playground (Strict Mode)
// Write and execute typed TypeScript freely

interface User {
  id: number;
  name: string;
  role: 'admin' | 'member';
}

function formatUser<T extends { name: string; role: string }>(entity: T): string {
  return \`\${entity.name} [\${entity.role}]\`;
}

const alice: User = { id: 1, name: "Alice", role: "admin" };
console.log(formatUser(alice));
`
  },
  {
    id: 'java',
    label: 'Java',
    monacoLanguage: 'java',
    fileExtension: '.java',
    executionSupported: true,
    defaultFileName: 'Main.java',
    starterTemplate: `// Java Playground
public class Main {
    public static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println("Hello, Java!");
        System.out.println("Sum: " + add(4, 6));
    }
}
`
  },
  {
    id: 'cpp',
    label: 'C++',
    monacoLanguage: 'cpp',
    fileExtension: '.cpp',
    executionSupported: true,
    defaultFileName: 'main.cpp',
    starterTemplate: `// C++20 Playground
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums = {1, 2, 3, 4, 5};
    int sum = 0;
    for (int n : nums) sum += n;
    std::cout << "Hello, C++20! Sum = " << sum << std::endl;
    return 0;
}
`
  }
];

export const DEFAULT_LANGUAGE = SUPPORTED_LANGUAGES[0];

export function getLanguageById(id: string): LanguageDefinition {
  return SUPPORTED_LANGUAGES.find((lang) => lang.id === id) || DEFAULT_LANGUAGE;
}
