class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxprofit=0
        for(let i=1;i<prices.length;i++){

            if(prices[i]>prices[i-1]){
                let rev=prices[i]-prices[i-1]
                maxprofit=Math.max(maxprofit,rev)
                  let temp=prices[i]
                prices[i]=prices[i-1]
                prices[i-1]=temp
            }
            
        }
        return maxprofit
    }
}
