function isAnagram(s, t) {
    s = s.toLowerCase().replace(/\s/g, "");
    t = t.toLowerCase().replace(/\s/g, "");

    const freq = new Array(26).fill(0);

    for (let i = 0; i < s.length; i++) {
        freq[s.charCodeAt(i) - "a".charCodeAt(0)]++;
    }

    for (let j = 0; j < t.length; j++) {
        freq[t.charCodeAt(j) - "a".charCodeAt(0)]--;
    }

    for (let count of freq) {
        if (count !== 0) {
            return false;
        }
    }

    return true;
}
console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("hello", "world"));     // false