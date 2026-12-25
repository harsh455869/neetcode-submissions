class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const str=s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        let i=0;
        console.log(str)
        while(i<str.length/2){
            if(str[i]!=str[str.length-i-1]){
                return false
            }
            i++
        }
        return true
    }
}
