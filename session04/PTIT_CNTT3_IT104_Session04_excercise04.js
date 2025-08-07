var union = function (input) {
    if (typeof input === 'string') {
        var charcount = input.length;
        console.log("chuỗi này có " + charcount + " ký tự");
    }
    else {
        return input % 2 === 0 ? "Số chẵn" : "Số lẻ";
    }
};
console.log(union("lmao12345"));
