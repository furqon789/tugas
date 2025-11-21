// percabangan menggunakan IF
let nis = 12345678;
let nama = "kelima";
let nilai = 85;
let grade; 

if (nilai < 50) {
    grade = "E";
} else if (nilai < 65) {
    grade = "D";
} else if (nilai < 80) {
    grade = "C";
} else if (nilai < 90) { 
    grade = "B";
} else if (nilai < 100) {
    grade = "A";
}
document.write("GRADE NILAI SISWA X SIJA 1<br><br>");
document.write("NIS : " + nis + "<br>");
document.write("NAMA : " + nama + "<br>");
document.write("NILAI : " + nilai + "<br>");
document.write("GRADE : " + grade + "<br>");

