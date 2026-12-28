
public class PalindromeNumber {
    public static boolean isPalindrome(int x) {
        int ans = 0;
        int copy = x;
        while (x > 0) {
            int rem = x % 10;
            ans = ans * 10 + rem;
            x /= 10;
        }
        return copy == ans;
    }
    public static void main(String[] args) {
        int x = 121;
        System.out.println(isPalindrome(x));
    }
}
