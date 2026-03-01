let students = [
    { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];

let index = 5;
function createStudent() {
    const name = prompt("Nhập tên:");
    if (!name || name.trim() === "") {
        alert("Không được để trống!");
        return;
    }

    const age = Number(prompt("Nhập tuổi:"));
    if (age <= 0 || isNaN(age)) {
        alert("Tuổi không hợp lệ!");
        return;
    }

    const gpa = Number(prompt("Nhập gps (0.0 - 10.0):"));
    if (gpa < 0 || gpa > 10 || isNaN(gpa)) {
        alert("GPA Không hợp lệ!");
        return;
    }

    const status = prompt("Nhập trạng thái (active/inactive):");
    if(status != "active" && status != "inactive"){
        alert("trạng hái không hợp lệ");
        return
    } 
    if(status.trim() === ""){
        alert("Vui lòng nhập trạng thái");
        return;
    }
   
    const student = {
        id: index++,
        name: name,
        age: age,
        gpa: gpa,
        status: status,
    };
    students.push(student);
    alert(`
Thêm sinh viên thành công!

ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}
`);
}

function readAllStudents() {
    let list = "= = = = = DANH SÁCH SINH VIÊN = = = = =\n";
    students.forEach(s => {
        list += `ID:${s.id} | ${s.name} | Tuổi:${s.age} | GPA:${s.gpa} | ${s.status}\n`;
    });

    alert(`${list}`)
}

function filterScholarshipCandidates() {
    let pointGpa = students.filter(value => value.gpa > 8.0);
    let total = pointGpa.length;
    if(total === 0){
        alert("Không có sinh viên GPA > 8.0");
        return;
    }

    let listGpa =  "= = = = = DANH SÁCH SINH VIÊN (GPA > 8.0) = = = = =\n";
    pointGpa.forEach(value => {
    listGpa += `ID:${value.id} | ${value.name} | Tuổi:${value.age} | GPA:${value.gpa} | ${value.status}\n`;
    });

    alert(`
        ${listGpa}
        Tổng sinh viên đạt gpa > 8.0: ${total}
    `)    
}

function updateStudentProfile(){
    let id = +prompt("Nhập ID cần cập nhật:");
    let student = students.find(value => value.id === id);
    if(!student){
        alert(`ID không tồn tại`);
        return;
    }

    alert(`Thông tin hiện tại:
ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}
`);

    let newName = prompt(`Nhập tên mới (current: ${student.name}):`);
    let newGpa = +prompt(`Nhập GPA mới (current: ${student.gpa}):`);

    if (newName && newName.trim() !== "") {
        student.name = newName;
    }

    if (!isNaN(newGpa) && newGpa >= 0 && newGpa <= 10) {
        student.gpa = newGpa;
    }

    alert(`
Cập nhật sinh viên thành công!

ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}
`); 
}

function deleteRecord() {
    let id = +prompt("Nhập ID cần xóa:");
    let student = students.find(value => value.id === id);
    if(!student){
        alert(`ID không tồn tại`);
        return;
    }
    alert(`Thông tin hiện tại:
ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}
`);

    let choose;
    while(true) {
        choose = prompt("Bạn có chắc muốn xóa? (yes/no)");

        if(!choose) {
            alert("Vui lòng nhập yes hoặc no");
            continue;
        }

        choose = choose.toLowerCase();
        if(choose === "yes" || choose === "no") {
            break;
        }
        alert("Chỉ được nhập 'yes' hoặc 'no'");
    }
    if(choose === "no") {
        alert("Đã hủy xóa.");
        return;
    }

    students = students.filter(value => value.id !== id);

    alert("Xóa sinh viên thành công!");
}

function ComplianceVerification() {
    let ageStudent = students.some(student => student.age < 18);
    let activeStudent = students.every(student => student.status === "active");

    look = `Có ít nhất một sinh viên dưới 18 tuổi: ${ageStudent ? "CÓ" : "KHÔNG"}\n`;

    if (ageStudent) {
        look += "Danh sách sinh viên dưới 18 tuổi:\n";
        students.forEach(student => {
            if (student.age < 18) {
                look += `${student.name} (Tuổi: ${student.age})\n`;
            }
        });
    }

    look += "\n";

    look += `Tất cả sinh viên có trạng thái "active": ${activeStudent ? "CÓ" : "KHÔNG"}\n`;

    if (!activeStudent) {
        look += "Danh sách sinh viên không active:\n";
        students.forEach(student => {
            if (student.status !== "active") {
                look += ` ${student.name} (Trạng thái: ${student.status})\n`;
            }
        });
    }
    alert(look);
}

function academicStatistics() {
    let totalStudents = students.length;

    let totalGpa = students.reduce((sum, student) => {
        return sum + student.gpa;
    }, 0);

    let averageGpa = totalStudents > 0 ? (totalGpa / totalStudents).toFixed(2) : 0;

    let highestStudent = students.reduce((max, student) => {
        return student.gpa > max.gpa ? student : max;
    });
    let lowestStudent = students.reduce((min, student) => {
        return student.gpa < min.gpa ? student : min;
    });

    let round = "===== THỐNG KÊ HỌC TẬP =====\n\n";
    round += `Tổng số sinh viên: ${totalStudents}\n`;
    round += `Tổng GPA: ${totalGpa.toFixed(2)}\n`;
    round += `GPA trung bình: ${averageGpa}\n\n`;
    round += `GPA cao nhất: ${highestStudent.name} (${highestStudent.gpa})\n`;
    round += `GPA thấp nhất: ${lowestStudent.name} (${lowestStudent.gpa})`;

    alert(round);
}

function dataNormalization() {
    let normalList = students.map(student => {
        return {
            id: student.id,
            name: student.name.toUpperCase(),
            age: student.age,
            gpa: student.gpa,
            status: student.status
        };
    });

    let count = "===== DỮ LIỆU ĐÃ CHUẨN HÓA (TÊN IN HOA) =====\n";
    normalList.forEach(student => {
       count += `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}\n`;
    });
    count += `Tổng số sinh viên: ${normalList.length}`;
    alert(count);
}


while (true) {
    const choice = +prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship
4. updaate Profile
5. Delete Record
6. Compliance Verify
7. Academic Stats
8. Data Normalization
0. Exit
Chọn:
`);

    switch(choice) {
        case 1: 
            createStudent(); 
            break;
        case 2: 
            readAllStudents(); 
            break;
        case 3:
            filterScholarshipCandidates();
            break;
        case 4:
            updateStudentProfile();
            break;
        case 5:
            deleteRecord();
            break;
        case 6:
            ComplianceVerification();
            break;
        case 7:
            academicStatistics();
            break;
        case 8:
            dataNormalization();
            break;
        case 0: 
            alert("Exit..."); 
            break;
        default: 
            alert("Lựa chọn không hợp lệ!");
            break;
    }

    if(choice === 0) {
        break;
    }
}