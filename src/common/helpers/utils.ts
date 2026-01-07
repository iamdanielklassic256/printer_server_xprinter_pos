/**
 * Contain util functions
 * ---
 * */

export class Utils {
  static generatePinCode(length = 4) {
    return (
      Math.floor(Math.random() * parseInt('9'.padEnd(length, '0'))) +
      parseInt('1'.padEnd(length, '0'))
    );
  }

  static generatePassword(length = 12) {
    const numbers = '0123456789';
    let password = '';
    
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * numbers.length);
      password += numbers[randomIndex];
    }
    
    // Ensure the password doesn't start with 0
    if (password.startsWith('0')) {
      // Replace the first 0 with a non-zero digit
      const nonZeroDigit = Math.floor(Math.random() * 9) + 1; // 1-9
      password = nonZeroDigit + password.substring(1);
    }
    
    return password;
  }

  static generateStrongPassword(length = 5) {
    const numbers = '123456789';
    let password = '';
    
    // Ensure we have at least one digit from each third of the range
    password += numbers[Math.floor(Math.random() * 3)]; // 1-3
    password += numbers[3 + Math.floor(Math.random() * 3)]; // 4-6
    password += numbers[6 + Math.floor(Math.random() * 3)]; // 7-9
    
    // Fill the rest of the password with random digits
    while (password.length < length) {
        const lastDigit = password[password.length - 1];
        let nextDigit;
        
        // Avoid consecutive repeating digits
        do {
            nextDigit = numbers[Math.floor(Math.random() * numbers.length)];
        } while (nextDigit === lastDigit);
        
        password += nextDigit;
    }
    
    // Shuffle the password to ensure randomness
    password = password
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
    
    return password;
}

  static generateNumericPassword(length = 5) {
    const numbers = '123456789';
    let password = '';
    
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * numbers.length);
      password += numbers[randomIndex];
    }
    
    return password;
  }
}