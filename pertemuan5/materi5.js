// Kelas kustom untuk error validasi
// class ValidationError extends Error {
//     constructor(message,code) {
//         super(message);
//         this.name = this.constructor.name;
//         this.code = code;
//         this.code = code || "YangBenerAjaNyett";
        
//         if (Error.CaptureStackTrace) {
//             Error.captureStackTrace(this, this.constructor);
//         }
//     }
// }

// throw new ValidationError("kata sandi salah ", "PikunJirrr");

// const data = {username : "admin", password : "admin"};

// function login (username, password) {
//    try {
//     const isValid = username === data.username && password === data.password;
//     if (!isValid) {
//         throw new ValidationError("kata sandi salah ", "PikunJirrr");
//     }
// } catch (error) {
//     if (error instanceof ValidationError) {
//         console.error(error.message);
//         console.error("Kode Error:", error.code);
//     } else {
//         console.error("Terjadi kesalahan yang tidak diketahui");
//     }
// }
// }
// console.log();
// login("admin", "admin123"); // Contoh penggunaan fungsi login dengan password yang salah

// const getData = new Promise((resolve, reject) => {
//     // Simulasi pengambilan data
//     setTimeout(() => {
//         reject(new Error("Terjadi kesalahan saat mengambil data"));
//     }, 2000);
// });

// async function tampilkanData() {
//     try {
//         const data = await getData;
//         console.log("Data berhasil diambil:", data);
//     } catch (error) {
//         console.error("Terjadi kesalahan:", error.message);
//     }
// }