class ValidAnagram {
  public static boolean isAnagram(String s, String t) {
        s.toLowerCase();
        t.toLowerCase();

        s.replace(" ","");
        t.replace(" ","");

        int[] freq = new int[26];

        for(int i =0;i<s.length();i++){
            freq[s.charAt(i)-'a']++;
        }
        for(int j=0;j<t.length();j++){
            freq[t.charAt(j)-'a']--;
        }
        for(int count : freq){
            if(count!=0){
                return false;
            }
        }
        return true;
        
    }

    public static void main(String[] args) {
      System.out.println(isAnagram("anagram", "nagaram"));
    }
  
}
