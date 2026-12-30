# JUJURLY MOOD 🤫✨

> *Project gabut hasil overthinking jam 3 pagi. Jujurly, ini keren parah sih.*

## About The Project
**Jujurly Mood** adalah web app simpel (tapi *high-key* canggih) yang pake AI buat baca ekspresi muka lo. Lo tinggal upload foto selfie, terus AI-nya bakal nge-judge *vibes* lo saat ini. 

Gak cuma nebak mood, dia bakal kasih lo:
- **Mood Check**: Validasi perasaan lo (Galau, Happy, Tantrum, etc).
- **Vibe Description**: Komentar *witty* ala temen tongkrongan.
- **Playlist Curated**: Rekomendasi lagu yang *relate* abis sama mood lo.
- **Roasting Session**: Kalo mental aman, cobain fitur roast-nya. *Spicy* parah! 🔥
- **Lyric Gen**: Dibikinin lirik lagu dadakan buat *caption* IG/TikTok lo.

## Tech Stack 🛠️
Dibikin pake stack yang *sat-set* biar ga bikin pusing:
- **React + Vite**: Biar *loading*-nya ngebut, ga pake lola.
- **Tailwind CSS**: Styling estetik tanpa ribet, *clean look* is a must.
- **Google Gemini AI (gemini-1.5-flash)**: Otak dibalik semuanya. Cepet banget *literally* *blink and it's done*.

## Cara Jalanin (Localhost) 🚀

Kalo lo mau *run* di laptop lo sendiri, gas ikutin step ini. Gampang kok, ga perlu IQ 200.

1.  **Clone dulu lah**
    ```bash
    git clone https://github.com/username-lo/jujurly-mood.git
    cd jujurly-mood
    ```

2.  **Install dependencies**
    Biarkan `npm` bekerja keras bagai kuda.
    ```bash
    npm install
    ```

3.  **Setup Environment**
    Salin `.env.example` jadi `.env`, terus isi `VITE_GEMINI_API_KEY` pake key lo sendiri dari Google AI Studio.
    ```bash
    cp .env.example .env
    ```
    File `.env` udah di-*ignore* Git, jadi jangan di-*commit* ya. Inget juga, semua variabel berawalan `VITE_` ikut kebawa ke file hasil *build* dan bisa dibaca pengunjung, jadi cara ini cuma buat jalanin di laptop sendiri.

4.  **Gas Run!**
    ```bash
    npm run dev
    ```
    Buka `http://localhost:5173` di browser kesayangan lo.

## Features Spotlight 💡

### 📸 AI Vision Analysis
Upload foto -> AI mikir bentar -> Boom! Result keluar. Akurasinya *scary good*.

### 🎵 Vibe-Based Playlist
Dapet 3 lagu yang *match* sama mood lo. Lumayan buat nambah referensi Spotify.

### 🔥 Savage Roast
Fitur buat yang bosen dipuji. Klik tombol "Roast Me" dan siap-siap kena mental.

## Contributing 🤝
Mau nambahin fitur? Boleh banget bestie. 
1.  Fork repo ini.
2.  Bikin branch baru (`git checkout -b fitur-keren`).
3.  Commit changes lo (`git commit -m 'Nambahin fitur biar makin menyala'`).
4.  Push (`git push origin fitur-keren`).
5.  Open Pull Request.

## License 📝
Free to use, free to mod. Anggap aja sedekah kodingan. 
*Don't forget to give a star if you like it!* ⭐

---
*Dibuat dengan ☕ dan sedikit kecemasan akan masa depan.*
