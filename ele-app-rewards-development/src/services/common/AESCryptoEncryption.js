import crypto from 'crypto';

/*
 * Encryption Key
 */
const ENCRYPTION_KEY = 'x!A%D*G-KaPdSgVk';

/*
 * Initialization Vector (IV)
 */
const INITIALIZATION_VECTOR = 'pTD@)!%BcAMRRad2';

export default class AESCryptoEncryption { 

    constructor() {
        throw new Error("No no you can't have an instance of me!")
    }

     /**
     * Encrypts the specified input.
     * @param {string} input
     * @returns {string} encrypted value
     */
    static encrypt(inputString) {
        const cipher = crypto.createCipheriv("AES-128-CBC", ENCRYPTION_KEY, INITIALIZATION_VECTOR);
        try { 
            let encrypted = cipher.update(inputString.toString(), "utf8", "hex");
            encrypted += cipher.final("hex");
            return encrypted;
        }catch (ex) {
            throw 'Unable to encrypt';
        }
    }


    /**
     * Decrypts the specifed encrypted string
     * @param {string} encrypted
     * @returns {string} decrypted value
     */
    static decrypt(encryptedString){
        const decipher = crypto.createDecipheriv("AES-128-CBC", ENCRYPTION_KEY, INITIALIZATION_VECTOR);
        try { 
            let decrypted = decipher.update(encryptedString, "hex", "utf8");
            decrypted += decipher.final("utf8");
            return decrypted;
        } catch (ex) {
            throw 'Unable to decrypt';
        }
        
    }

}