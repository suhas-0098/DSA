import java.util.*;

class Solution49 {
    public static String hash(String str){
        int[] freq = new int[26];
        char[] text = str.toCharArray();
        for(char c:text){
           freq[c-'a']++;
        }
        StringBuilder strbuilder = new StringBuilder();
        char c = 'a';
        for(int f:freq){
            strbuilder.append(c);
            strbuilder.append(f);
            c++;
        }
        return strbuilder.toString();
    }
    public static List<List<String>> groupAnagrams(String[] strs) {

         HashMap<String,List<String>> res = new HashMap<>();
        if(strs==null){
            return new ArrayList<>();
        }

        for(String str:strs){
            
            String freqString = hash(str);
            if(res.containsKey(freqString)){
                res.get(freqString).add(str);
            }
            else{
                List<String> arr = new ArrayList<>();
                arr.add(str);
                res.put(freqString,arr);
            }
        }
        return new ArrayList<>(res.values());
    }
    public static void main(String[] args) {
      String[] str = {"eat","tea","tan","ate","nat","bat"};
      System.out.println(groupAnagrams(str));
    }
}
