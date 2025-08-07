type person = {
  name: string;
  age: number;
};

type employee = {
  employeeId: string;
  department: string;
};

type staffMember = person & employee;

let printStaffInfo = (staff: staffMember) => {
  console.log(
    `${staff.name}(${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - phòng: ${staff.department}`
  );
};

let staff: staffMember = {
  name: "Nguyen Van A",
  age: 28,
  employeeId: "EMP001",
  department: "Kế toán",
};

printStaffInfo(staff);