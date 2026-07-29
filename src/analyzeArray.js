export default function analyzeArray(arr) {
    const average = arr.reduce((sum, n) => sum + n, 0) / arr.length;
  
    return {
      average,
      min: Math.min(...arr),
      max: Math.max(...arr),
      length: arr.length,
    };
  }