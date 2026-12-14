let a = Number(prompt("Mời bạn nhập vào số a:"));
let b = Number(prompt("Mời bạn nhập vào số b:"));

let result;

let operator = prompt("Mời bạn nhập vào phép tính (+, -, *, /):");
switch (operator) {
    case "+":
        result = a + b;
        alert("Kết quả phép tính là: " + result);
        break;
    case "-":
        result = a - b;
        alert("Kết quả phép tính là: " + result);
        break;
    case "*":
        result = a * b;
        alert("Kết quả phép tính là: " + result);
        break;
    case "/":
        if (b === 0) {
            alert("Không thể chia cho 0");
        } else {
            result = a / b;
            alert("Kết quả phép tính là: " + result);
        }
        break;
    default:
        alert("Vui lòng nhập đúng phép tính (+, -, *, /)");
}
if (result !== undefined) {
    alert ("Kết quả phép tính là: " + "a" + " " + operator + " " + "b" + " = " + result);
}