/**
 * Classical Cipher Implementations
 */

export const caesar = {
  encrypt: (text: string, shift: number) => {
    return text.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26 + 26) % 26 + base);
      }
      return char;
    }).join('');
  },
  decrypt: (text: string, shift: number) => caesar.encrypt(text, -shift),
  bruteForce: (text: string) => {
    const results = [];
    for (let i = 1; i < 26; i++) {
      results.push({ shift: i, text: caesar.decrypt(text, i) });
    }
    return results;
  }
};

export const vigenere = {
  encrypt: (text: string, key: string) => {
    let result = '';
    let j = 0;
    const K = key.toLowerCase();
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            const shift = K[j % K.length].charCodeAt(0) - 97;
            result += String.fromCharCode(((code - base + shift) % 26) + base);
            j++;
        } else {
            result += char;
        }
    }
    return result;
  },
  decrypt: (text: string, key: string) => {
    let result = '';
    let j = 0;
    const K = key.toLowerCase();
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            const shift = K[j % K.length].charCodeAt(0) - 97;
            result += String.fromCharCode(((code - base - shift + 26) % 26) + base);
            j++;
        } else {
            result += char;
        }
    }
    return result;
  }
};

export const railFence = {
    encrypt: (text: string, rails: number) => {
        if (rails === 1) return text;
        const matrix: string[][] = Array.from({ length: rails }, () => []);
        let rail = 0;
        let direction = 1;
        for (const char of text) {
            matrix[rail].push(char);
            rail += direction;
            if (rail === rails - 1 || rail === 0) direction *= -1;
        }
        return matrix.flat().join('');
    },
    decrypt: (text: string, rails: number) => {
        if (rails === 1) return text;
        const pattern: number[] = [];
        let rail = 0;
        let direction = 1;
        for (let i = 0; i < text.length; i++) {
            pattern.push(rail);
            rail += direction;
            if (rail === rails - 1 || rail === 0) direction *= -1;
        }
        
        const railsContent: string[][] = Array.from({ length: rails }, () => []);
        let textIndex = 0;
        for (let r = 0; r < rails; r++) {
            for (let i = 0; i < text.length; i++) {
                if (pattern[i] === r) {
                    railsContent[r].push(text[textIndex++]);
                }
            }
        }
        
        let result = '';
        const railIndices = Array(rails).fill(0);
        for (let i = 0; i < text.length; i++) {
            const r = pattern[i];
            result += railsContent[r][railIndices[r]++];
        }
        return result;
    }
};

export function frequencyAnalysis(text: string) {
    const counts: Record<string, number> = {};
    const filtered = text.toLowerCase().replace(/[^a-z]/g, '');
    for (const char of filtered) {
        counts[char] = (counts[char] || 0) + 1;
    }
    const total = filtered.length;
    return Object.entries(counts)
        .map(([char, count]) => ({ char, frequency: (count / total) * 100 }))
        .sort((a, b) => b.frequency - a.frequency);
}
