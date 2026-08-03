/**
 * @param {string[]} strs
 * @return {string[][]}
 */
const groupAnagrams = function(strs) {
  if (!Array.isArray(strs)) {
    return [];
  }

  const res = new Map();

  for (const str of strs) {
    const key = hash(str);
    if (!res.has(key)) {
      res.set(key, []);
    }
    res.get(key).push(str);
  }

  return Array.from(res.values());
};

const hash = function(str) {
  const freq = new Array(26).fill(0);
  for (const c of str) {
    freq[c.charCodeAt(0) - 97]++;
  }

  return freq
    .map((count, index) => String.fromCharCode(97 + index) + count)
    .join("");
};

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(strs));
