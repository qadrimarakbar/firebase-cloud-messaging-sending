const admin = require("firebase-admin");

// Inisialisasi SDK
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

// Kirim notifikasi
const message = {
    notification: {
        title: "Hai dari Node.js!",
        body: "Ini notifikasi test FCM 🚀"
    },
    token: "ez9tpADtR2q7FKvoD32Ujj:APA91bHFN3ie33Bac5tqvAC665lRu37QHQQPibxBv8y0sK3VQLlKsbm_txlZwOn5M8loIyOuqzsweFGvwrqHrTkQOnq0SbEls0VS6XWc1VU2a6-VgVlXhdE" // Ganti dengan token dari device target
};

admin.messaging().send(message)
    .then((response) => {
        console.log("✅ Notifikasi terkirim:", response);
    })
    .catch((error) => {
        console.error("❌ Gagal kirim notifikasi:", error);
    });
