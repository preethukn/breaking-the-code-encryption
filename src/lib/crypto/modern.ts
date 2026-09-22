import CryptoJS from 'crypto-js';
import forge from 'node-forge';

export const modern = {
    aes: {
        encrypt: (text: string, key: string) => CryptoJS.AES.encrypt(text, key).toString(),
        decrypt: (ciphertext: string, key: string) => {
            try {
                const bytes = CryptoJS.AES.decrypt(ciphertext, key);
                return bytes.toString(CryptoJS.enc.Utf8);
            } catch (e) {
                return null;
            }
        }
    },
    des: {
        encrypt: (text: string, key: string) => CryptoJS.DES.encrypt(text, key).toString(),
        decrypt: (ciphertext: string, key: string) => {
            try {
                const bytes = CryptoJS.DES.decrypt(ciphertext, key);
                return bytes.toString(CryptoJS.enc.Utf8);
            } catch (e) {
                return null;
            }
        }
    },
    tripleDes: {
        encrypt: (text: string, key: string) => CryptoJS.TripleDES.encrypt(text, key).toString(),
        decrypt: (ciphertext: string, key: string) => {
            try {
                const bytes = CryptoJS.TripleDES.decrypt(ciphertext, key);
                return bytes.toString(CryptoJS.enc.Utf8);
            } catch (e) {
                return null;
            }
        }
    },
    hashing: {
        sha256: (text: string) => CryptoJS.SHA256(text).toString(),
        md5: (text: string) => CryptoJS.MD5(text).toString(),
        sha1: (text: string) => CryptoJS.SHA1(text).toString(),
    },
    rsa: {
        generateKeys: () => {
            const { privateKey, publicKey } = forge.pki.rsa.generateKeyPair(1024);
            return {
                publicKey: forge.pki.publicKeyToPem(publicKey),
                privateKey: forge.pki.privateKeyToPem(privateKey)
            };
        },
        encrypt: (text: string, publicKeyPem: string) => {
            const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
            return forge.util.encode64(publicKey.encrypt(text));
        },
        decrypt: (ciphertext: string, privateKeyPem: string) => {
            try {
                const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
                return privateKey.decrypt(forge.util.decode64(ciphertext));
            } catch (e) {
                return null;
            }
        }
    }
};

export const securityEvaluation = {
    rate: (algorithm: string) => {
        const ratings: Record<string, { keySize: string, resistance: number, speed: number, complexity: number }> = {
            'Caesar': { keySize: '25 possible keys', resistance: 1, speed: 10, complexity: 1 },
            'Vigenere': { keySize: 'Varies with key length', resistance: 3, speed: 9, complexity: 3 },
            'DES': { keySize: '56 bit', resistance: 4, speed: 7, complexity: 6 },
            'Triple DES': { keySize: '168 bit', resistance: 6, speed: 5, complexity: 7 },
            'AES-128': { keySize: '128 bit', resistance: 9, speed: 8, complexity: 8 },
            'AES-256': { keySize: '256 bit', resistance: 10, speed: 8, complexity: 9 },
            'RSA-1024': { keySize: '1024 bit', resistance: 8, speed: 2, complexity: 10 },
            'RSA-2048': { keySize: '2048 bit', resistance: 10, speed: 1, complexity: 10 },
        };
        return ratings[algorithm] || { keySize: 'Unknown', resistance: 0, speed: 0, complexity: 0 };
    }
};
