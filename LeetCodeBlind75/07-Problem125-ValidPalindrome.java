class ValidPalindrome {

    public static boolean isPalindrome(String s) {

        // Remove non-alphanumeric characters
        String cleanStr = s.replaceAll("[^a-zA-Z0-9]", "");

        // Convert to lowercase
        cleanStr = cleanStr.toLowerCase();

        int left = 0;
        int right = cleanStr.length() - 1;

        while (left < right) {

            if (cleanStr.charAt(left) != cleanStr.charAt(right)) {
                return false;
            }

            left++;
            right--;
        }

        return true;
    }

    public static void main(String[] args) {

        String str = "race a car";

        System.out.println(isPalindrome(str));
    }
}