# 🏓 Air Pong - Hand Tracking 3D Game

Air Pong adalah sebuah game Pong 3D interaktif yang dikendalikan sepenuhnya menggunakan gerakan tangan (Hand Tracking) berkat integrasi perangkat keras **Leap Motion Controller**.

Dibuat oleh **Fauzi Ahmad Zaki**.

## ✨ Fitur Utama

- **Hand Tracking Real-time**: Menggunakan sensor Ultraleap (Leap Motion) untuk mendeteksi posisi telapak tangan dan menggerakkan paddle di dalam game secara instan.
- **Physics 3D yang Dinamis**: Dibangun di atas library `@react-three/rapier`, memastikan interaksi fisika (pantulan bola, batas lapangan) terasa realistis dan seru.
- **Visual Sci-Fi Neon**: Tampilan game didesain dengan estetika dark mode dan efek *neon bloom* menggunakan `@react-three/postprocessing`.
- **Dua Mode Permainan**:
  - 🎮 **Main Bebas**: Mode santai tanpa batas skor. Mainkan sepuasnya untuk melatih koordinasi tangan Anda.
  - 🏆 **Main Dengan Aturan**: Mode kompetitif melawan AI sederhana. Siapa yang mencapai 21 poin pertama akan keluar sebagai pemenang!
- **Zero-Latency Connection**: Menggunakan *Server-Sent Events* (SSE) untuk streaming data dari sensor (via Python backend) langsung ke browser tanpa jeda yang berarti.

## 🛠️ Teknologi yang Digunakan

**Frontend (Client)**:
- [React](https://reactjs.org/) & [TypeScript](https://www.typescriptlang.org/) (via [Vite](https://vitejs.dev/))
- [Three.js](https://threejs.org/) & [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/) (3D Rendering)
- [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) (Physics Engine)
- [Zustand](https://github.com/pmndrs/zustand) (State Management)

**Backend (Leap Motion Server)**:
- Python
- Flask
- Ultraleap SDK (leapc-python-api)

## 🚀 Cara Menjalankan Project

Untuk memainkan game ini, Anda membutuhkan perangkat **Leap Motion Controller** yang sudah terhubung ke komputer.

### 1. Jalankan Backend Python
Pastikan Anda berada di direktori root project python (satu level di atas folder ini) dan jalankan servernya:
```bash
python server.py
```
*(Server akan berjalan di `http://localhost:5000` dan mulai melakukan streaming data sensor).*

### 2. Jalankan Frontend React
Buka terminal baru, masuk ke direktori `air-pong-client` ini, install dependensi (jika belum), dan jalankan development server:
```bash
npm install
npm run dev
```

### 3. Mulai Bermain!
Buka browser dan akses alamat yang diberikan oleh Vite (biasanya `http://localhost:5173`).
Pilih mode permainan di Landing Page, letakkan tangan Anda di atas sensor Leap Motion, dan selamat bertanding!

---
*Game ini dikembangkan sebagai eksplorasi interaksi spasial 3D menggunakan teknologi hand tracking di web browser.*
