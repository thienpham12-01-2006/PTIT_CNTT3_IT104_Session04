var printStaffInfo = function (staff) {
    console.log("".concat(staff.name, "(").concat(staff.age, " tu\u1ED5i), M\u00E3 nh\u00E2n vi\u00EAn: ").concat(staff.employeeId, " - ph\u00F2ng: ").concat(staff.department));
};
var staff = {
    name: "Nguyen Van A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán",
};
printStaffInfo(staff);
