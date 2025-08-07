var score = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
var sum = 0;
for (var i = 0; i < score.length; i++) {
    sum += score[i];
}
var average = sum / score.length;
console.log("Điểm trung bình của lớp là: " + average.toFixed(2));
