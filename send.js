const admin = require("firebase-admin");

// Load service account JSON
const serviceAccount = require("./serviceAccountKey.json");

// Inisialisasi admin SDK
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

// Target token dari device
const fcmToken = "ez9tpADtR2q7FKvoD32Ujj:APA91bHFN3ie33Bac5tqvAC665lRu37QHQQPibxBv8y0sK3VQLlKsbm_txlZwOn5M8loIyOuqzsweFGvwrqHrTkQOnq0SbEls0VS6XWc1VU2a6-VgVlXhdE";

// Buat pesan notifikasi
const message = {
    token: fcmToken,
    android: {
        priority: "high"
    },
    data: {
        title: "Pembayaran berhasil",
        body: "Bpk Joni tercatat pembayaran sebesar Rp100.000",
        customKey: "123"
    }
};

// Kirim notifikasi
admin.messaging().send(message)
    .then((response) => {
        console.log("✅ Notifikasi terkirim:", response);
    })
    .catch((error) => {
        console.error("❌ Gagal kirim notifikasi:", error);
    });
