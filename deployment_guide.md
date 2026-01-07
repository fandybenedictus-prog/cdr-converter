# Panduan Deployment (Cara Online)

Aplikasi ini menggunakan teknologi **Docker** karena membutuhkan software khusus (Inkscape) yang tidak ada di hosting biasa.
Cara termudah dan GRATIS untuk men-online-kan aplikasi ini adalah menggunakan **Render.com**.

## Langkah 1: Upload Kode ke GitHub
1.  Buat akun di [GitHub.com](https://github.com).
2.  Buat Repository baru (beri nama misal `cdr-converter`).
3.  Upload semua file di folder ini ke repository tersebut.
    - *Expert Tip*: Gunakan Git Command:
      ```bash
      git init
      git add .
      git commit -m "Siap deploy"
      git branch -M main
      git remote add origin https://github.com/USERNAME_ANDA/cdr-converter.git
      git push -u origin main
      ```
    - *Cara Mudah*: Upload manual via website GitHub (Drag & Drop folder).

## Langkah 2: Deploy di Render.com
1.  Buka [Render.com](https://render.com) dan Daftar/Login.
2.  Klik tombol **New +** -> pilih **Web Service**.
3.  Pilih **Build and deploy from a Git repository**.
4.  Sambungkan akun GitHub anda, dan pilih repository `cdr-converter` yang barusan dibuat.
5.  **Konfigurasi (PENTING)**:
    - **Name**: Terserah (misal `cdr-app-saya`).
    - **Region**: Singapore (biar cepat).
    - **Runtime**: Pilih **Docker**.
    - **Instance Type**: Pilih **Free**.
6.  Klik **Create Web Service**.

## Selesai!
Render akan mulai memproses (membangun ulang) aplikasi anda. Proses pertama kali mungkin memakan waktu 5-10 menit.
Setelah selesai, anda akan mendapatkan link website (misal: `https://cdr-app-saya.onrender.com`).
Web itu sudah bisa diakses siapa saja dan sudah terinstall Inkscape di dalamnya.
