function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i < num; i++) {
        // Missing: Check divisibility and return false if not prime
    }
    return true;
}

// Missing: Test the function with various numbers
// function isPrime(num) {
//     if (num < 2) return false;
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isPrime(7)); // Output: true
