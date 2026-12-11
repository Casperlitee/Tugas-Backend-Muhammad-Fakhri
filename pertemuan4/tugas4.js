const data = [
  {
    nama: "Muhammad Fakhri Al Ghozali",
    kelas: "IF-1B",
    program_studi: "Informatika",
    fakultas: "Fakultas Teknologi Informasi",
    universitas: "Universitas Sebelas April",
    no_telepon: "081234567890",
    alamat: {
      kode_pos: 45357,
      desa: "Kebonkalapa",
      kecamatan: "Cisarua",
      kabupaten: "Sumedang",
      provinsi: "Jawa Barat",
      negara: "Indonesia",
    },
  },
  {
    nama: "Kylian Mbappe",
    kelas: "IF-1B",
    program_studi: "Informatika",
    fakultas: "Fakultas Teknologi Informasi",
    universitas: "Universitas Sebelas April",
    no_telepon: "081910101998",
    alamat: {
      kode_pos: 93140,
      desa: "Bondy",
      kecamatan: "Bobigny",
      kabupaten: "Seine-Saint-Denis",
      provinsi: "Ile-de-France",
      negara: "Prancis",
    },
  },
  {
    nama: "Rizky Pratama",
    kelas: "IF-1B",
    program_studi: "Informatika",
    fakultas: "Fakultas Teknologi Informasi",
    universitas: "Universitas Sebelas April",
    no_telepon: "085712345678",
    alamat: {
      kode_pos: 45311,
      desa: "Kotakulon",
      kecamatan: "Sumedang Selatan",
      kabupaten: "Sumedang",
      provinsi: "Jawa Barat",
      negara: "Indonesia",
    },
  },
];

console.log("=====================================");
data.forEach((mhs, index) => {
  console.log(`==== Data Mahasiswa ${index + 1} ====`);
  console.log(`Nama = ${mhs.nama}`);
  console.log(`Kelas = ${mhs.kelas}`);
  console.log(`Program Studi = ${mhs.program_studi}`);
  console.log(`Fakultas = ${mhs.fakultas}`);
  console.log(`Universitas = ${mhs.universitas}`);
  console.log(`No Telepon = ${mhs.no_telepon}`);
  console.log(`Desa = ${mhs.alamat.desa}`);
  console.log(`Kecamatan = ${mhs.alamat.kecamatan}`);
  console.log(`Kabupaten = ${mhs.alamat.kabupaten}`);
  console.log(`Provinsi = ${mhs.alamat.provinsi}`);
  console.log(`Negara = ${mhs.alamat.negara}`);
  console.log(`Kode POS = ${mhs.alamat.kode_pos}`);
});
console.log("=====================================");