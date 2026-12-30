/**
 * Indonesian / English texts: { key: { id, en } }.
 *
 * The active language comes from /assets/js/bahasa.js on asaiko.work (window.Bahasa).
 * Without it (local file, tests) the language is Indonesian, unless
 * globalThis.FBD_BAHASA is set (tests/setup.js sets 'en' so the solver tests read English).
 * Static page text: index.html elements with data-i18n="key"; their Indonesian text must
 * equal KAMUS[key].id (checked by tests/bahasa.test.js).
 * Placeholders {name} are filled from the second argument of t().
 */

export const KAMUS = {
  // --- page (index.html) ---
  'hal.beranda': { id: 'Beranda asaiko.work', en: 'asaiko.work home' },
  'hal.sub': {
    id: 'Balok, portal, dan rangka batang: gambar, beri beban, lalu baca reaksi, gaya dalam, dan gaya batang.',
    en: 'Beams, frames and trusses: draw, load, and read off reactions, internal forces and bar forces.',
  },
  'hal.riwayat': { id: 'Riwayat versi', en: 'Version history' },
  'hal.contoh': { id: 'Muat contoh', en: 'Load an example' },
  'hal.contohPilih': { id: 'Muat contoh…', en: 'Load an example…' },
  'contoh.balokSederhana': { id: 'Balok sederhana', en: 'Simply supported beam' },
  'contoh.momen': { id: 'Balok dengan momen luar', en: 'Beam with an applied moment' },
  'contoh.merata': { id: 'Balok dengan beban merata', en: 'Beam with distributed load' },
  'contoh.segitiga': { id: 'Balok dengan beban segitiga', en: 'Beam with triangular load' },
  'contoh.trapesium': { id: 'Balok dengan beban trapesium', en: 'Beam with trapezoidal load' },
  'contoh.portalTigaSendi': { id: 'Portal tiga sendi', en: 'Three-hinged portal' },
  'contoh.rangkaSegitiga': { id: 'Rangka batang: segitiga', en: 'Truss: triangle' },
  'contoh.rangkaWarren': { id: 'Rangka batang: Warren', en: 'Truss: Warren' },
  'contoh.kantilever': { id: 'Kantilever dengan beban merata', en: 'Cantilever with distributed load' },
  'contoh.miring': { id: 'Beban miring pada balok', en: 'Inclined load on a beam' },
  'contoh.portal': { id: 'Portal', en: 'Portal frame' },
  'hal.satuan': { id: 'Satuan', en: 'Units' },
  'hal.satuanPanjang': { id: 'Satuan panjang', en: 'Length unit' },
  'hal.satuanGaya': { id: 'Satuan gaya', en: 'Force unit' },
  'hal.batal': { id: 'Batal', en: 'Undo' },
  'hal.impor': { id: 'Impor', en: 'Import' },
  'hal.ekspor': { id: 'Ekspor', en: 'Export' },
  'hal.bersihkan': { id: 'Bersihkan', en: 'Clear' },
  'hal.alatGambar': { id: 'Alat gambar', en: 'Drawing tools' },
  'hal.jenisAnalisis': { id: 'Jenis analisis', en: 'Analysis type' },
  'alat.frame': { id: 'Portal', en: 'Frame' },
  'alat.frameJudul': { id: 'Balok dan portal: sambungan kaku, engsel opsional', en: 'Beams and frames: rigid joints, optional hinges' },
  'alat.truss': { id: 'Rangka', en: 'Truss' },
  'alat.trussJudul': { id: 'Batang bersambungan sendi, dihitung per titik kumpul', en: 'Pin-jointed bars, solved joint by joint' },
  'alat.pilih': { id: 'Pilih', en: 'Select' },
  'alat.pilihJudul': { id: 'Pilih dan pindahkan (V)', en: 'Select and move (V)' },
  'alat.batang': { id: 'Batang', en: 'Member' },
  'alat.batangRangka': { id: 'Batang', en: 'Bar' },
  'alat.batangJudul': { id: 'Gambar batang (M)', en: 'Draw members or bars (M)' },
  'alat.engsel': { id: 'Engsel', en: 'Hinge' },
  'alat.engselJudul': { id: 'Engsel: sendi di dalam struktur (H)', en: 'Hinge: an internal pin (H)' },
  'alat.sendi': { id: 'Sendi', en: 'Pin' },
  'alat.sendiJudul': { id: 'Tumpuan sendi (P)', en: 'Pin support (P)' },
  'alat.rol': { id: 'Rol', en: 'Roller' },
  'alat.rolJudul': { id: 'Tumpuan rol (R)', en: 'Roller support (R)' },
  'alat.jepit': { id: 'Jepit', en: 'Fixed' },
  'alat.jepitJudul': { id: 'Tumpuan jepit (F)', en: 'Fixed support (F)' },
  'alat.gaya': { id: 'Gaya', en: 'Force' },
  'alat.gayaJudul': { id: 'Gaya terpusat (L)', en: 'Point force (L)' },
  'alat.momen': { id: 'Momen', en: 'Moment' },
  'alat.momenJudul': { id: 'Momen luar (C)', en: 'Applied moment (C)' },
  'alat.merata': { id: 'Merata', en: 'Distributed' },
  'alat.merataJudul': { id: 'Beban merata (D)', en: 'Distributed load (D)' },
  'hal.tampilanDiagram': { id: 'Tampilan diagram', en: 'Diagram view' },
  'tampil.fbd': { id: 'Diagram', en: 'Diagram' },
  'tampil.fbdJudul': { id: 'Diagram benda bebas (1)', en: 'Free body diagram (1)' },
  'tampil.N': { id: 'Normal N', en: 'Normal N' },
  'tampil.NJudul': { id: 'Diagram gaya normal (2)', en: 'Normal force diagram (2)' },
  'tampil.V': { id: 'Geser V', en: 'Shear V' },
  'tampil.VJudul': { id: 'Diagram gaya geser (transversal) (3)', en: 'Shear (transversal) force diagram (3)' },
  'tampil.M': { id: 'Momen M', en: 'Moment M' },
  'tampil.MJudul': { id: 'Diagram momen lentur (4)', en: 'Bending moment diagram (4)' },
  'hal.kontrolTampilan': { id: 'Kontrol tampilan', en: 'View controls' },
  'zoom.masuk': { id: 'Perbesar', en: 'Zoom in' },
  'zoom.masukJudul': { id: 'Perbesar (+)', en: 'Zoom in (+)' },
  'zoom.keluar': { id: 'Perkecil', en: 'Zoom out' },
  'zoom.keluarJudul': { id: 'Perkecil (−)', en: 'Zoom out (−)' },
  'zoom.pas': { id: 'Pas', en: 'Fit' },
  'zoom.pasJudul': { id: 'Tengahkan dan paskan gambar (0)', en: 'Centre and fit the drawing (0)' },
  'zoom.dimensi': { id: 'Dimensi', en: 'Dims' },
  'zoom.dimensiJudul': { id: 'Tampilkan dimensi otomatis', en: 'Show automatic dimensions' },
  'hal.kanvas': { id: 'Area gambar diagram benda bebas', en: 'Free body diagram drawing area' },
  'hal.itemTerpilih': { id: 'Item terpilih', en: 'Selected item' },
  'hal.solusi': { id: 'Solusi', en: 'Solution' },
  'hal.noscript': { id: 'Alat ini memerlukan JavaScript untuk menggambar dan menghitung.', en: 'This tool needs JavaScript to draw and solve problems.' },

  // --- theme button (also in KAMUS_BERSAMA of bahasa.js; kept here as a fallback) ---
  'tema.keGelap': { id: 'Ganti ke mode gelap', en: 'Switch to dark mode' },
  'tema.keTerang': { id: 'Ganti ke mode terang', en: 'Switch to light mode' },

  // --- properties panel ---
  'isian.awalX': { id: 'Awal x', en: 'Start x' },
  'isian.awalY': { id: 'Awal y', en: 'Start y' },
  'isian.akhirX': { id: 'Akhir x', en: 'End x' },
  'isian.akhirY': { id: 'Akhir y', en: 'End y' },
  'isian.besar': { id: 'Besar', en: 'Magnitude' },
  'isian.arah': { id: 'Arah', en: 'Direction' },
  'isian.momen': { id: 'Momen', en: 'Moment' },
  'isian.besarAwal': { id: 'Besar awal', en: 'Start magnitude' },
  'isian.besarAkhir': { id: 'Besar akhir', en: 'End magnitude' },
  'isian.jenis': { id: 'Jenis', en: 'Type' },
  'isian.arahReaksi': { id: 'Arah reaksi', en: 'Reaction direction' },
  'judul.member': { id: 'Batang', en: 'Member' },
  'judul.support': { id: 'Tumpuan', en: 'Support' },
  'judul.supportNomor': { id: 'Tumpuan {label}', en: 'Support {label}' },
  'judul.force': { id: 'Gaya terpusat', en: 'Point force' },
  'judul.moment': { id: 'Momen luar', en: 'Applied moment' },
  'judul.udl': { id: 'Beban merata', en: 'Distributed load' },
  'judul.hinge': { id: 'Engsel', en: 'Hinge' },
  'tumpuan.pin': { id: 'Sendi', en: 'Pin' },
  'tumpuan.roller': { id: 'Rol', en: 'Roller' },
  'tumpuan.fixed': { id: 'Jepit', en: 'Fixed' },
  'catatan.force': {
    id: 'Positif searah panah. 0° mengarah ke kanan, 90° mengarah ke atas.',
    en: 'Positive is along the direction of the arrow. 0° points right, 90° points up.',
  },
  'catatan.udl': {
    id: 'Besar awal dan akhir boleh berbeda. Nilai yang sama menghasilkan beban merata, dan 0 di salah satu ujung menghasilkan beban segitiga.',
    en: 'Start and end magnitude can differ. Equal values give a uniform load, and 0 at one end gives a triangle.',
  },
  'catatan.moment': { id: 'Positif berlawanan arah jarum jam.', en: 'Positive is counterclockwise.' },
  'catatan.hinge': {
    id: 'Sendi di dalam struktur. Engsel meneruskan gaya tetapi tidak meneruskan momen lentur, sehingga menambah satu persamaan keseimbangan.',
    en: 'An internal pin. It carries force but no bending moment, so it adds an equilibrium equation.',
  },
  'catatan.rol': { id: 'Arah rol mendorong benda. 90° berarti ke atas.', en: 'The direction the roller pushes on the body. 90° is up.' },
  'panel.kosong': {
    id: 'Belum ada yang dipilih. Pilih alat lalu klik gambar, atau pakai Pilih lalu klik sebuah item.',
    en: 'Nothing selected. Choose a tool and click the drawing, or use Select and click an item.',
  },
  'panel.seragam': { id: 'Jadikan merata (akhir = awal)', en: 'Make uniform (end = start)' },
  'panel.hapus': { id: 'Hapus', en: 'Delete' },

  // --- results ---
  'hasil.reaksi': { id: 'Reaksi', en: 'Reactions' },
  'hasil.sepanjang': { id: 'sepanjang {sudut}°', en: 'along {sudut}°' },
  'hasil.cek': { id: 'Cek keseimbangan', en: 'Equilibrium check' },
  'hasil.cekJoint': { id: 'Gaya tak seimbang terbesar di titik kumpul:', en: 'Largest unbalanced force at any joint:' },
  'hasil.gayaBatang': { id: 'Gaya batang', en: 'Bar forces' },
  'hasil.tension': { id: 'tarik', en: 'tension' },
  'hasil.compression': { id: 'tekan', en: 'compression' },
  'hasil.zero': { id: 'nol', en: 'zero' },
  'hasil.catatanRangka': {
    id: 'Positif berarti tarik, negatif berarti tekan. Titik kumpul diberi nomor pada gambar.',
    en: 'Positive is tension, negative is compression. Joints are numbered on the drawing.',
  },
  'hasil.batangNol': { id: 'Batang gaya nol: {daftar}.', en: 'Zero-force members: {daftar}.' },
  'hasil.gayaDalam': { id: 'Gaya dalam', en: 'Internal forces' },
  'hasil.semua': { id: 'di semua titik', en: 'everywhere' },
  'hasil.di': { id: 'di ({x}, {y})', en: 'at ({x}, {y})' },
  'hasil.catatanDiagram': {
    id: 'Pakai tombol di atas gambar untuk melihat diagram N, V, dan M.',
    en: 'Use the buttons above the drawing to see the N, V and M diagrams.',
  },
  'hasil.resultan': { id: 'Resultan beban merata', en: 'Distributed load resultants' },
  'hasil.persamaan': { id: 'Persamaan keseimbangan', en: 'Equilibrium equations' },
  'hasil.catatanMomen': {
    id: 'Momen diambil terhadap A di ({x}, {y}) {satuan}. Berlawanan arah jarum jam bernilai positif.',
    en: 'Moments are taken about A at ({x}, {y}) {satuan}. Counterclockwise is positive.',
  },

  // --- hints ---
  'petunjuk.select': {
    id: 'Klik item untuk mengeditnya, seret untuk memindahkannya. Seret area kosong untuk menggeser tampilan, gulir untuk zoom.',
    en: 'Click an item to edit it, drag to move it. Drag empty space to pan, scroll to zoom.',
  },
  'petunjuk.member': {
    id: 'Klik untuk mulai menggambar batang, lalu klik untuk menempatkan setiap titik kumpul. Tekan Esc untuk selesai.',
    en: 'Click to start a member, then click to place each joint. Press Esc to finish.',
  },
  'petunjuk.pin': { id: 'Klik tempat tumpuan sendi.', en: 'Click where the pin support goes.' },
  'petunjuk.roller': { id: 'Klik tempat tumpuan rol.', en: 'Click where the roller support goes.' },
  'petunjuk.fixed': { id: 'Klik tempat tumpuan jepit.', en: 'Click where the fixed support goes.' },
  'petunjuk.force': { id: 'Klik titik tempat gaya bekerja.', en: 'Click the point where the force acts.' },
  'petunjuk.moment': { id: 'Klik titik tempat momen bekerja.', en: 'Click the point where the moment acts.' },
  'petunjuk.udl': { id: 'Klik awal beban merata, lalu klik ujungnya.', en: 'Click the start of the distributed load, then click its end.' },
  'petunjuk.hinge': {
    id: 'Klik sebuah titik pada batang untuk menyisipkan engsel (sendi di dalam struktur).',
    en: 'Click a point on a member to insert a hinge (an internal pin).',
  },
  'petunjuk.lihatAksial': {
    id: 'Menampilkan gaya aksial. Tekan 1 atau pilih alat untuk kembali mengedit.',
    en: 'Viewing axial forces. Press 1 or pick a tool to go back to editing.',
  },
  'petunjuk.lihatDalam': {
    id: 'Menampilkan gaya dalam. Tekan 1 atau pilih alat untuk kembali mengedit.',
    en: 'Viewing internal forces. Press 1 or pick a tool to go back to editing.',
  },
  'petunjuk.jointBerikut': { id: 'Klik titik kumpul berikutnya. Tekan Esc untuk selesai.', en: 'Click the next joint. Press Esc to finish.' },
  'petunjuk.ujungMerata': { id: 'Klik ujung beban merata.', en: 'Click the end of the distributed load.' },

  // --- files ---
  'berkas.gagalBuka': { id: 'Tidak dapat membuka {nama}: {pesan}', en: 'Could not open {nama}: {pesan}' },
  'berkas.tidakAda': { id: '{nama} tidak ditemukan.', en: '{nama} was not found.' },
  'berkas.perluHttp': {
    id: '{pesan} Jalankan folder ini lewat HTTP (lihat README) agar contoh dapat dimuat.',
    en: '{pesan} Serve the folder over HTTP (see the README) so examples can load.',
  },

  // --- import validation (model.js) ---
  'impor.bukanObjek': { id: 'File soal harus berisi objek JSON.', en: 'A problem file must contain a JSON object.' },
  'impor.mode': { id: 'mode harus salah satu dari: {daftar}.', en: 'mode must be one of: {daftar}.' },
  'impor.satuanPanjang': { id: 'units.length harus salah satu dari: {daftar}.', en: 'units.length must be one of: {daftar}.' },
  'impor.satuanGaya': { id: 'units.force harus salah satu dari: {daftar}.', en: 'units.force must be one of: {daftar}.' },
  'impor.angka': { id: '{lokasi} harus berupa angka.', en: '{lokasi} must be a number.' },
  'impor.daftar': { id: '"{kunci}" harus berupa daftar.', en: '"{kunci}" must be a list.' },
  'impor.objek': { id: '{lokasi} harus berupa objek.', en: '{lokasi} must be an object.' },
  'impor.jenisTumpuan': { id: '{lokasi}.type harus salah satu dari: {daftar}.', en: '{lokasi}.type must be one of: {daftar}.' },

  // --- frame geometry (frame.js) ---
  'frame.belumAdaBatang': { id: 'Gambar minimal satu batang sebelum menghitung.', en: 'Draw at least one member before solving.' },
  'frame.panjangNol': {
    id: 'Sebuah batang panjangnya nol. Jauhkan kedua ujungnya atau hapus batang itu.',
    en: 'A member has zero length. Move its endpoints apart or delete it.',
  },
  'frame.engselTakDiBatang': {
    id: 'Sebuah engsel tidak berada pada batang. Letakkan pada batang atau titik kumpul.',
    en: 'A hinge is not on a member. Place it on a member or at a joint.',
  },
  'frame.tidakTerhubung': {
    id: 'Batang-batang tidak terhubung. Satukan di titik kumpul atau perpotongan yang sama.',
    en: 'Members are not connected. Join them at a common joint or intersection.',
  },
  'frame.merataNol': {
    id: 'Sebuah beban merata panjangnya nol. Jauhkan kedua ujungnya atau hapus beban itu.',
    en: 'A distributed load has zero length. Move its endpoints apart or delete it.',
  },
  'frame.merataTakDiBatang': {
    id: 'Sebuah beban merata tidak berada pada batang. Gambar di sepanjang batang.',
    en: 'A distributed load is not on a member. Draw it along a member.',
  },
  'frame.titikTakDiBatang': {
    id: '{benda} {nomor} tidak berada pada batang. Letakkan pada batang atau titik kumpul.',
    en: 'The {benda} {nomor} is not on a member. Place it on a member or joint.',
  },
  'benda.support': { id: 'Tumpuan', en: 'support' },
  'benda.force': { id: 'Gaya terpusat', en: 'point force' },
  'benda.moment': { id: 'Momen luar', en: 'applied moment' },
  'frame.loop': { id: 'Engsel di dalam loop tertutup belum didukung.', en: 'A hinge inside a closed loop is not supported yet.' },

  // --- frame solver (solver.js) ---
  'solver.tumpuanTakDiBatang': {
    id: 'Sebuah tumpuan tidak berada pada batang. Letakkan pada batang atau titik kumpul.',
    en: 'A support is not on a member. Place it on a member or joint.',
  },
  'solver.gayaTakDiBatang': {
    id: 'Sebuah gaya terpusat tidak berada pada batang. Letakkan pada batang atau titik kumpul.',
    en: 'A point force is not on a member. Place it on a member or joint.',
  },
  'solver.momenTakDiBatang': {
    id: 'Sebuah momen luar tidak berada pada batang. Letakkan pada batang atau titik kumpul.',
    en: 'An applied moment is not on a member. Place it on a member or joint.',
  },
  'solver.momenDiEngsel': { id: 'Momen luar tidak dapat diletakkan pada engsel.', en: 'An applied moment cannot be placed at a hinge.' },
  'solver.jepitDiEngsel': { id: 'Tumpuan jepit tidak dapat diletakkan pada engsel.', en: 'A fixed support cannot be placed at a hinge.' },
  'solver.perluTumpuan': { id: 'Tambahkan minimal satu tumpuan untuk menahan benda.', en: 'Add at least one support to hold the body in place.' },
  'solver.tidakSeimbang': {
    id: 'Tumpuan tidak dapat mengimbangi beban ini, sehingga benda akan bergerak. Tambahkan tumpuan atau ubah jenis tumpuan.',
    en: 'The supports cannot balance these loads, so the body would move. Add a support or change a support type.',
  },
  'solver.takTentu': {
    id: 'Statis tak tentu: {n} reaksi tak diketahui, tetapi hanya ada {persamaan} persamaan keseimbangan. Hapus {lebih} reaksi (misalnya, ubah sendi menjadi rol) atau tambahkan engsel.',
    en: 'Statically indeterminate: {n} unknown reactions but only {persamaan} equilibrium equations. Remove {lebih} reaction{s} (for example, change a pin to a roller) or add a hinge.',
  },
  'solver.reaksiTakBebas': {
    id: 'Reaksi tidak saling bebas, misalnya arah rol sejajar atau garis kerja yang bertemu di satu titik. Pindahkan atau ubah tumpuan.',
    en: 'The reactions are not independent, for example parallel roller directions or lines of action that meet at one point. Move or change a support.',
  },
  'solver.tertentu': {
    id: 'Statis tertentu: {n} besaran tak diketahui, {persamaan} persamaan. Benda dalam keseimbangan.',
    en: 'Statically determinate: {n} unknowns, {persamaan} equations. The body is in equilibrium.',
  },
  'solver.seimbang': { id: 'Benda dalam keseimbangan untuk pembebanan ini.', en: 'The body is in equilibrium for this loading.' },
  'solver.peringatanKurang': {
    id: 'Hanya ada {n} reaksi tak diketahui untuk {persamaan} persamaan keseimbangan, sehingga struktur dapat bergerak dan hanya seimbang pada pembebanan ini.',
    en: 'There are only {n} unknown reactions for {persamaan} equilibrium equations, so the structure can move and is balanced only under this particular loading.',
  },

  // --- truss (truss.js) ---
  'rangka.tidakDidukung': {
    id: 'Rangka batang hanya memakai batang, tumpuan sendi dan rol, serta gaya di titik kumpul. Hapus {daftar}, atau beralih ke Portal.',
    en: 'A truss uses bars, pin and roller supports, and forces at joints. Remove {daftar}, or switch to Frame.',
  },
  'rangka.item.momen': { id: 'momen luar', en: 'applied moments' },
  'rangka.item.merata': { id: 'beban merata', en: 'distributed loads' },
  'rangka.item.engsel': { id: 'engsel', en: 'hinges' },
  'rangka.item.jepit': { id: 'tumpuan jepit', en: 'fixed supports' },
  'rangka.gambarBatang': { id: 'Gambar batang untuk membuat rangka batang.', en: 'Draw bars to build a truss.' },
  'rangka.panjangNol': {
    id: 'Sebuah batang panjangnya nol. Jauhkan kedua ujungnya atau hapus batang itu.',
    en: 'A bar has zero length. Move its endpoints apart or delete it.',
  },
  'rangka.satuTakDiJoint': {
    id: 'Satu tumpuan atau beban tidak berada di titik kumpul. Pada rangka batang, tumpuan dan beban harus berada di ujung batang.',
    en: 'One support or load is not at a joint. In a truss, supports and loads must sit at bar ends.',
  },
  'rangka.banyakTakDiJoint': {
    id: '{n} tumpuan atau beban tidak berada di titik kumpul. Pada rangka batang, tumpuan dan beban harus berada di ujung batang.',
    en: '{n} supports or loads are not at a joint. In a truss, supports and loads must sit at bar ends.',
  },
  'rangka.tidakTerhubung': {
    id: 'Batang-batang rangka tidak terhubung. Satukan setiap batang di titik kumpul bersama.',
    en: 'Truss members are not connected. Join every bar at a shared joint.',
  },
  'rangka.perluTumpuan': { id: 'Tambahkan tumpuan untuk menahan rangka batang.', en: 'Add supports to hold the truss in place.' },
  'rangka.tidakSeimbang': {
    id: 'Rangka batang tidak dapat mengimbangi beban ini, sehingga akan bergerak. Mungkin berupa mekanisme: tambahkan batang atau ubah tumpuan.',
    en: 'The truss cannot balance these loads, so it would move. It may be a mechanism: add a bar or change a support.',
  },
  'rangka.takTentu': {
    id: 'Statis tak tentu derajat {derajat}: {m} batang + {r} reaksi melebihi 2 × {joint} titik kumpul. Hapus {derajat} batang atau reaksi.',
    en: 'Statically indeterminate to degree {derajat}: {m} bars + {r} reactions exceed 2 × {joint} joints. Remove {derajat} bar{s} or reaction{s}.',
  },
  'rangka.tidakStabil': {
    id: 'Batang dan tumpuan tidak membentuk rangka yang stabil: ada mekanisme atau bagian yang berlebih. Tambahkan batang atau pindahkan tumpuan.',
    en: 'The bars and supports do not form a stable truss: there is a mechanism or a redundant part. Add a bar or move a support.',
  },
  'rangka.tertentu': {
    id: 'Statis tertentu: {m} batang + {r} reaksi = 2 × {joint} titik kumpul.',
    en: 'Statically determinate: {m} bars + {r} reactions = 2 × {joint} joints.',
  },
  'rangka.seimbang': { id: 'Rangka batang dalam keseimbangan untuk pembebanan ini.', en: 'The truss is in equilibrium for this loading.' },
  'rangka.peringatanKurang': {
    id: 'Jumlah batang dan reaksi ({jumlah}) lebih sedikit daripada persamaan titik kumpul ({persamaan}), sehingga ini adalah mekanisme yang hanya seimbang pada pembebanan ini.',
    en: 'There are fewer bars and reactions ({jumlah}) than joint equations ({persamaan}), so this is a mechanism that is balanced only under this particular loading.',
  },
  'rangka.hitungDulu': {
    id: 'Selesaikan rangka batang terlebih dahulu. Gaya normal memerlukan rangka yang stabil dan statis tertentu.',
    en: 'Solve the truss first. Normal forces need a stable, determinate truss.',
  },

  // --- diagrams (internal.js, draw.js) ---
  'diagram.N.judul': { id: 'Gaya normal N', en: 'Normal force N' },
  'diagram.N.catatan': {
    id: 'Tarik bernilai positif. Pada rangka batang, tebal garis menunjukkan besar gaya.',
    en: 'Tension is positive. In a truss, line thickness shows the size of the force.',
  },
  'diagram.V.judul': { id: 'Gaya geser V (transversal)', en: 'Shear force V (transversal)' },
  'diagram.V.catatan': { id: 'Gaya geser positif memutar segmen searah jarum jam.', en: 'Positive shear turns a segment clockwise.' },
  'diagram.M.judul': { id: 'Momen lentur M', en: 'Bending moment M' },
  'diagram.M.catatan': {
    id: 'Digambar di sisi tarik. Positif berarti melendut (tarik di sisi bawah batang horizontal).',
    en: 'Drawn on the tension side. Positive is sagging (tension on the underside of a horizontal member).',
  },
  'diagram.nol': { id: '{judul} bernilai nol di semua titik untuk pembebanan ini.', en: '{judul} is zero everywhere for this loading.' },
};

/** 'id' or 'en'. */
export function bahasaAktif() {
  const b = globalThis.Bahasa?.aktif?.() ?? globalThis.FBD_BAHASA;
  return b === 'en' ? 'en' : 'id';
}

export function isi(templat, nilai) {
  return String(templat).replace(/\{(\w+)\}/g, (m, k) => (nilai && k in nilai ? String(nilai[k]) : m));
}

/** Text for `kunci` in the active language, with {placeholders} filled from `nilai`. */
export function t(kunci, nilai) {
  const entri = KAMUS[kunci];
  if (!entri) return kunci;
  return isi(entri[bahasaAktif()] || entri.id, nilai);
}

// Register with the page's language switcher so data-i18n elements are translated.
globalThis.Bahasa?.daftar?.(KAMUS);
