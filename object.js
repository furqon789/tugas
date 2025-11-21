const siswa = {
    nama: 'Furqon',
    umur: 15,
    alamat: 'desa gombong kab.pemalang kec.belik rt1 rw1',
    hobi: 'minton',
    swekolah: 'SMK TI Bazma',
    jurusan:'SIJA sistem informasi jaringan dan aplikasi',
    citacita: 'ai anginier',
    contak:'083151250164',
    
}
document.write(`Halo perkenalkan nama saya ${siswa.nama} umur saya ${siswa.umur} alamat saya ${siswa.alamat} hobisaya adalah ${siswa.hobi} saya bersekolah di ${siswa.swekolah} saya mengambil jurusan ${siswa.jurusan} saya ber cita-cita menjadi ${siswa.citacita} hubung saya jika perlu di nomor ${siswa.contak}`)

siswa.instagram = "@furqonzz55"
document.write("<h3>add new propwrty</h3>");
document.write(`nama insta gue ${siswa.instagram}`)

siswa.sekolah = "bazma"
document.write("<h3>gua ubah</h3>");
document.write(`kola baru gua ${siswa.sekolah}`)

delete siswa.kontak;
document.write("<h3>kontak sesudah di hapus</h3>")
document.write(`gua ganti kontak ${siswa.kontak}`)

document.write("<h3>objek siswa righ now</h3>")
document.write(JSON.stringify(siswa,null,2))