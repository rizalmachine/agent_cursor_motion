# Cursor Motion Agent

Skill dan contoh frontend untuk membuat replay visual beberapa agent merakit halaman secara paralel. Replay menargetkan elemen asli, membaca posisi dari browser, dan menampilkan setiap bagian ketika cursor sampai. Demo memakai skenario yang ditulis sebelumnya dan berjalan lokal tanpa API model.

## Coba demo

Dari root repo, jalankan `npx --yes http-server . -p 4173` lalu buka [demo](http://localhost:4173/examples/). Pilih **Play build**. Dengan reduced motion aktif, demo langsung menampilkan halaman jadi. **Finish** dan Escape menyelesaikan replay lebih awal.

## Instal skill

1. Unduh repo ini lewat **Code → Download ZIP**, lalu ekstrak. Kalau pakai Git, jalankan `git clone https://github.com/rizalmachine/agent_cursor_motion.git`.
2. Dari hasil unduhan, salin folder [`skills/cursor-motion-agent`](skills/cursor-motion-agent) **beserta isinya**, termasuk `SKILL.md` dan folder `references/`. Pilih lokasi di bawah ini di dalam **proyek frontend tujuan**. Buat folder induknya kalau belum ada.
3. Buka proyek frontend tujuan di coding agent, lalu ikuti cara cek di kolom terakhir. Untuk tim, commit folder skill yang sudah disalin supaya ikut tersedia saat proyek di-clone.

| Agent | Lokasi `SKILL.md` di proyek tujuan | Cara cek dan pakai |
| --- | --- | --- |
| Codex CLI atau ekstensi IDE | `.agents/skills/cursor-motion-agent/SKILL.md` | Ketik `/skills` untuk cek, atau pilih skill dengan mengetik `$`. Panggil `$cursor-motion-agent` di awal prompt. [Dokumentasi Codex](https://learn.chatgpt.com/docs/build-skills) |
| Claude Code | `.claude/skills/cursor-motion-agent/SKILL.md` | Ketik `/cursor-motion-agent` lalu tambahkan tugasnya. [Dokumentasi Claude Code](https://code.claude.com/docs/en/skills) |
| Cursor | `.cursor/skills/cursor-motion-agent/SKILL.md` | Di Agent chat, ketik `/` dan pilih `cursor-motion-agent` dari menu, lalu tambahkan tugasnya. [Panduan folder](https://github.com/MicrosoftDocs/Agent-Skills/blob/main/README.md) · [Menu skill Cursor](https://prod.cursor.com/changelog/2-4) |
| GitHub Copilot di VS Code atau Copilot CLI | `.github/skills/cursor-motion-agent/SKILL.md` | Di VS Code, ketik `/` di chat dan pilih skill. Di Copilot CLI, cek dengan `/skills list`, lalu panggil `/cursor-motion-agent`. [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) |
| Gemini CLI | `.gemini/skills/cursor-motion-agent/SKILL.md` | Jalankan `/skills list` di sesi interaktif. Kalau baru disalin, jalankan `/skills reload`. Sebutkan nama skill di prompt dan konfirmasi aktivasi kalau diminta. [Dokumentasi Gemini CLI](https://geminicli.com/docs/cli/tutorials/skills-getting-started/) |

Kalau skill belum muncul, cek bahwa `SKILL.md` tepat satu level di bawah folder `skills/`, workspace dipercaya jika agent memintanya, dan sesi berjalan dari proyek yang benar. Buka sesi baru setelah menyalin folder jika perlu.

### Cek instalasi

Pilih skill sesuai cara di atas, lalu coba prompt ini. Ganti `/reports` dengan route yang ada di proyekmu.

> Gunakan skill cursor-motion-agent untuk membaca halaman /reports. Usulkan tiga cursor yang bisa merakit bagian UI nyata secara paralel. Sebutkan target, pembagian tugas, dependensi, dan kapan tiap bagian tampil. Baca referensi implementasi sebelum menjawab. Jangan ubah file dulu.

Skill siap dipakai untuk implementasi setelah agent bisa membaca referensinya dan menyusun rencana berdasarkan elemen proyek. Untuk hasil yang presisi, jalankan halaman dan periksa posisi cursor, outline, serta reveal di browser pada desktop dan mobile. Panduan ini mengikuti lokasi dan cara pemanggilan yang didokumentasikan tiap produk. Demo repo ini diuji di Chromium, sedangkan hasil implementasi lintas agent belum dibandingkan.

## Dokumentasi

| Dokumen | Isi |
| --- | --- |
| [Skill](skills/cursor-motion-agent/SKILL.md) | Instruksi ringkas yang dimuat agent |
| [PRD](docs/PRD.md) | Tujuan produk, kebutuhan, kriteria penerimaan, dan tahap pengembangan |
| [Playbook implementasi](skills/cursor-motion-agent/references/implementation.md) | Inventaris, jadwal, geometri, visual, dan integrasi |
| [Panduan QA](skills/cursor-motion-agent/references/qa.md) | Pemeriksaan frame dan langkah diagnosis |
| [Catatan RapiApp](docs/RAPIAPP-CASE-STUDY.md) | Implementasi dan pelajaran dari Beranda serta Jelajahi |

Demo mencakup DOM 2D, SVG inline sederhana, tiga jalur paralel dan pendaratan di ikon. Untuk panggung 3D, dialog top layer, atau SVG kompleks, ikuti playbook.
