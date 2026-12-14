let height = Number(prompt("Nhập vào chiều cao của bạn (cm):"));
let weight = Number(prompt("Nhập vào cân nặng của bạn (kg):"));

let bmi = weight / ((height / 100) * (height / 100));

if (bmi < 18.5) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nCân nặng thấp(gầy)");
} else if (bmi >= 18.5 && bmi < 24.9) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nCân nặng bình thường");
} else if (bmi >= 25 && bmi < 29.9) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nTiền Béo Phì");
} else if (bmi >= 30 && bmi < 34.9) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nBéo Phì Cấp Độ 1");
} else if (bmi >= 35 && bmi < 39.9) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nBéo Phì Cấp Độ 2");
} else if (bmi >= 40) {
    alert ("Chỉ số BMI của bạn là: " + bmi.toFixed(1) + "\nBéo Phì Cấp Độ 3");
}