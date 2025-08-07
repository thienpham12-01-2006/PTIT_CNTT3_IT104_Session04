let union =(input: string |number) => {
    if (typeof input === 'string') {
       let charcount = input.length;
       console.log("chuỗi này có " + charcount + " ký tự");
    }
    else {
        return input % 2 === 0 ? "Số chẵn" : "Số lẻ";
    }
};
console.log(union("lmao1234"));