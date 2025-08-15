// problem 11
//function countPosSumNeg() {
  //const input = document.getElementById('arrayInput').value;
  //const numbers = input.split(',').map(Number).filter(n => !isNaN(n));
  //if (numbers.length === 0) {
   // document.getElementById('result').textContent = '[]';
    //return;
  //}
  //const result = numbers.reduce(
    //(acc, n) => {
     // if (n > 0) acc[0]++;
      //else if (n < 0) acc[1] += n;
      //return acc;
    //},
    //[0, 0]
  //);
  //document.getElementById('result').textContent = JSON.stringify(result);
//}

// problem 12
//function doubleChar() {
  //const text = document.getElementById('textInput').value;
  //const result = [...text].map(ch => ch + ch).join('');
  //document.getElementById('result').textContent = result;
//}


// problem 13
//function calculate() {
//  const a = parseFloat(document.getElementById('num1').value);
  //const b = parseFloat(document.getElementById('num2').value);
  //const op = document.getElementById('operation').value.trim();
  //let result;
  //switch(op) {
    //case '+': result = a + b; break;
    //case '-': result = a - b; break;
    //case '*': result = a * b; break;
    //case '/': result = b !== 0 ? a / b : 'Error: Division by zero'; break;
    //default: result = 'Invalid operation';
  //}
  //document.getElementById('result').textContent = result;
//}



// problem 14
//function transformNumbers() {
  //const input = document.getElementById('arrayInput').value;
  //const numbers = input.split(',').map(Number).filter(n => !isNaN(n));
  //const result = numbers.map(n => {
   // const root = Math.sqrt(n);
    //return Number.isInteger(root) ? root : n * n;
 // });
  //document.getElementById('result').textContent = JSON.stringify(result);
//}



//problem 15
//function countBy() {
  //const x = parseInt(document.getElementById('xInput').value);
  //const n = parseInt(document.getElementById('nInput').value);
  //const result = [];
  //for (let i = 1; i <= n; i++) {
    //result.push(x * i);
  //}
  //document.getElementById('result').textContent = JSON.stringify(result);
//}



// problem 16
function removeSpaces() {
  const text = document.getElementById('textInput').value;
  const result = text.replace(/\s/g, '');
  document.getElementById('result').textContent = result;
}




