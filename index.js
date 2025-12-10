function SeriesSum(n) {
 let i = 0
 let count = 2
 let total = 1
 if (n === 1) {
     return "1.00"
   } else if (n === 0) { 
     return "0.00"
   }
 while (count <= n) {
   if (n > 1) {
     total = total + 1 / (4 + i)
     i += 3
     count += 1
    }
 }
 return total.toFixed(2) 
}