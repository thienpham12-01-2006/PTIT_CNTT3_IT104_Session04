let score :number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sum :number = 0;
for(let i = 0 ;i <score.length;i++){
    sum+= score[i];
}
let average :number = sum / score.length;
    console.log("Điểm trung bình của lớp là: " + average.toFixed(2));
    