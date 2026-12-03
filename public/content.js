export const missions = [
  {
    id:'social',label:'Dampak Sosial',title:'Kota Netizen',icon:'◎',emoji:'💬',color:'#ffbd67',pos:[-9,-8],npc:'Nara',badge:'Netizen Bijak',
    intro:'Jaringan sosial kota dipenuhi kabar simpang siur. Bantu Nara memilih tindakan digital yang bertanggung jawab.',
    facts:[
      {icon:'🌐',title:'Manfaat informatika',text:'Teknologi memudahkan belajar, komunikasi, akses layanan, kerja sama, dan inovasi. Manfaatnya lebih besar ketika digunakan secara inklusif dan bertanggung jawab.'},
      {icon:'⚖️',title:'Dampak & etika digital',text:'Disinformasi, perundungan siber, kesenjangan akses, dan penggunaan berlebihan dapat merugikan. Hormati orang lain, hargai karya, dan cek informasi sebelum menyebarkannya.'},
      {icon:'🔎',title:'Periksa sebelum berbagi',text:'Periksa sumber asli, tanggal, konteks, dan bukti. Bandingkan dengan sumber tepercaya. Jangan menyebarkan kabar yang belum terverifikasi.'}
    ],
    questions:[
      {scene:'GRUP KELAS • PESAN VIRAL',story:'Raka menerima pesan bahwa sekolah diliburkan besok. Pesan itu tidak mencantumkan sumber.',q:'Apa langkah paling tepat sebelum meneruskannya?',choices:['Langsung kirim agar teman tahu','Tanya akun resmi sekolah dan cek sumbernya','Ubah judul agar lebih menarik','Percaya karena banyak yang membagikan'],a:1,why:'Verifikasi informasi lewat pihak resmi mencegah penyebaran disinformasi.'},
      {scene:'RUANG OBROLAN • ETIKA',story:'Seorang teman diejek melalui komentar pada unggahan kelas.',q:'Bagaimana kamu dapat membantu?',choices:['Ikut mengejek agar diterima teman','Sebarkan tangkapan layar untuk hiburan','Dukung korban, simpan bukti seperlunya, dan lapor kepada guru','Diam karena dunia maya tidak nyata'],a:2,why:'Perundungan siber berdampak nyata. Dukungan dan pelaporan yang aman membantu melindungi korban.'},
      {scene:'KARYA DIGITAL • HAK CIPTA',story:'Kamu menemukan ilustrasi bagus untuk tugas sekolah.',q:'Apa yang harus kamu lakukan?',choices:['Periksa lisensi dan cantumkan atribusi sesuai ketentuannya','Hapus nama pembuatnya','Klaim gambar sebagai karya sendiri','Gunakan apa saja karena ada di internet'],a:0,why:'Karya digital tetap memiliki hak cipta. Gunakan sesuai izin atau lisensi dan berikan atribusi.'},
      {scene:'AKSES BELAJAR • INKLUSI',story:'Sebagian siswa tidak memiliki internet stabil untuk belajar daring.',q:'Contoh solusi yang paling inklusif adalah ...',choices:['Wajibkan video beresolusi tinggi','Ganti semua tugas menjadi siaran langsung','Abaikan siswa tersebut','Sediakan materi ringan yang dapat diunduh dan alternatif luring'],a:3,why:'Kesenjangan digital dapat dikurangi dengan alternatif akses yang sesuai kebutuhan.'}
    ]
  },
  {
    id:'privacy',label:'Privasi Digital',title:'Hutan Data',icon:'◈',emoji:'🔏',color:'#b2a2ff',pos:[9,-8],npc:'Piko',badge:'Pelindung Privasi',
    intro:'Data warga kota terserak di Hutan Data. Temukan cara melindungi informasi pribadi dan jejak digital.',
    facts:[
      {icon:'🪪',title:'Data pribadi',text:'Nama lengkap, alamat, nomor identitas, lokasi, nomor telepon, dan informasi kesehatan adalah contoh data yang perlu dijaga. Bagikan hanya jika benar-benar perlu kepada pihak yang tepercaya.'},
      {icon:'👣',title:'Jejak digital',text:'Unggahan, komentar, dan aktivitas daring meninggalkan jejak. Konten yang dihapus bisa saja sudah tersalin. Pikirkan dampak jangka panjang sebelum memublikasikan.'},
      {icon:'🛡️',title:'Izin dan privasi',text:'Minta persetujuan sebelum membagikan foto atau informasi orang lain. Tinjau izin aplikasi dan gunakan pengaturan privasi yang sesuai kebutuhan.'}
    ],
    questions:[
      {scene:'MEDIA SOSIAL • BERBAGI FOTO',story:'Kamu ingin mengunggah foto teman yang memperlihatkan kartu pelajarnya.',q:'Apa tindakan yang aman?',choices:['Unggah karena terlihat lucu','Tulis nomor identitasnya di keterangan','Minta izin teman dan samarkan data pribadi pada foto','Kirim lokasinya juga'],a:2,why:'Persetujuan dan penyamaran data mengurangi risiko penyalahgunaan informasi pribadi.'},
      {scene:'APLIKASI SENTER • IZIN AKSES',story:'Aplikasi senter meminta akses kontak, mikrofon, dan lokasi.',q:'Bagaimana sebaiknya menanggapi permintaan itu?',choices:['Tolak izin yang tidak relevan dan pertimbangkan aplikasi lain','Izinkan semuanya agar aplikasi cepat','Bagikan juga kata sandi','Matikan pengamanan perangkat'],a:0,why:'Gunakan prinsip akses minimum: aplikasi hanya perlu izin yang mendukung fungsi yang digunakan.'},
      {scene:'PROFIL PUBLIK • JEJAK DIGITAL',story:'Sebuah unggahan lama yang menyinggung teman kembali beredar setelah dihapus.',q:'Apa pelajaran utama dari kejadian itu?',choices:['Unggahan yang dihapus pasti lenyap','Jejak digital dapat bertahan meskipun konten asli dihapus','Hanya akun terkenal punya jejak digital','Internet tidak menyimpan informasi'],a:1,why:'Tangkapan layar, salinan, atau arsip dapat membuat jejak digital tetap bertahan.'},
      {scene:'FORMULIR ONLINE • DATA',story:'Situs kuis meminta alamat rumah dan nomor identitas tanpa menjelaskan alasannya.',q:'Apa pilihan terbaik?',choices:['Masukkan data lengkap','Masukkan data teman','Unggah foto identitas','Jangan isi; periksa kebutuhan data dan reputasi layanan'],a:3,why:'Data sensitif tidak seharusnya diberikan kepada layanan yang tidak jelas tujuan dan keamanannya.'}
    ]
  },
  {
    id:'phishing',label:'Ancaman Siber',title:'Pelabuhan Phishing',icon:'⚡',emoji:'🎣',color:'#ff879f',pos:[-9,8],npc:'Bimo',badge:'Detektif Siber',
    intro:'Pesan palsu dan file mencurigakan menyerang pelabuhan. Gunakan pemikiran kritis untuk mengenali ancaman.',
    facts:[
      {icon:'🎣',title:'Phishing',text:'Penipuan yang menyamar sebagai pihak tepercaya untuk mencuri data. Waspadai domain mirip, pesan mendesak, hadiah tidak wajar, dan permintaan OTP. Verifikasi lewat kanal resmi yang kamu buka sendiri.'},
      {icon:'🦠',title:'Malware',text:'Perangkat lunak berbahaya dapat mencuri data, merusak sistem, atau mengunci berkas. Hindari instalasi dari sumber tak tepercaya dan perbarui sistem serta aplikasi.'},
      {icon:'🚨',title:'Respons insiden',text:'Jika terlanjur mengklik tautan mencurigakan, jangan memasukkan data. Jika kredensial sudah diberikan, ubah dari perangkat tepercaya, laporkan insiden, dan periksa aktivitas akun.'}
    ],
    questions:[
      {scene:'INBOX • PESAN MENCURIGAKAN',story:'“Akun sekolah akan ditutup dalam 5 menit! Login di sekolah-verifikasi.example dan kirim OTP.”',q:'Apa tanda bahaya terkuat?',choices:['Pesan memiliki tanda seru','Pesan dikirim pagi hari','Sekolah memakai layanan digital','Desakan waktu, domain belum terverifikasi, dan permintaan OTP'],a:3,why:'Tekanan waktu dan permintaan OTP lewat tautan mencurigakan adalah pola umum phishing.'},
      {scene:'UNDUHAN • FILE TAK DIKENAL',story:'Teman mengirim file “Nilai_Rapor.exe” dari sumber yang tidak dikenal.',q:'Apa tindakan terbaik?',choices:['Jalankan karena nama filenya menarik','Jangan jalankan; konfirmasi pengirim dan periksa sumber melalui kanal resmi','Teruskan ke seluruh kelas','Matikan antivirus dahulu'],a:1,why:'File executable dari sumber tak tepercaya dapat mengandung malware.'},
      {scene:'AKUN • INSIDEN',story:'Kamu telanjur mengetik kata sandi pada situs login palsu.',q:'Apa yang perlu segera dilakukan?',choices:['Ubah kata sandi melalui situs resmi dari perangkat tepercaya, akhiri sesi asing, dan laporkan','Tunggu sampai besok','Kirim kata sandi baru ke situs itu','Hapus riwayat browser saja'],a:0,why:'Penggantian kredensial, penutupan sesi yang mencurigakan, dan pelaporan dapat membatasi dampak insiden.'},
      {scene:'WI-FI UMUM • KONEKSI',story:'Kamu hendak mengakses akun penting melalui Wi-Fi publik yang tidak dikenal.',q:'Pilihan paling aman adalah ...',choices:['Matikan HTTPS','Kirim data sensitif lewat situs tanpa HTTPS','Gunakan koneksi yang tepercaya; pastikan situs resmi dan koneksi terenkripsi','Bagikan kata sandi Wi-Fi ke semua akun'],a:2,why:'Koneksi tepercaya dan situs resmi dengan HTTPS membantu mengurangi risiko penyadapan; HTTPS sendiri bukan jaminan bahwa situs itu asli.'}
    ]
  },
  {
    id:'security',label:'Proteksi Akun',title:'Benteng Keamanan',icon:'⬡',emoji:'🛡️',color:'#65e7b9',pos:[9,8],npc:'Kibo',badge:'Ahli Keamanan',
    intro:'Benteng inti membutuhkan perlindungan berlapis. Pelajari kata sandi, autentikasi, pembaruan, dan cadangan data.',
    facts:[
      {icon:'🔑',title:'Kata sandi unik',text:'Gunakan kata sandi atau frasa sandi panjang, sulit ditebak, dan unik di setiap layanan. Pengelola kata sandi tepercaya dapat membantu membuat dan menyimpannya.'},
      {icon:'📲',title:'Autentikasi multifaktor',text:'MFA menambah lapisan verifikasi selain kata sandi. Gunakan metode yang tersedia dan aman; jangan pernah membagikan kode OTP atau menyetujui permintaan masuk yang tidak kamu lakukan.'},
      {icon:'💾',title:'Pembaruan & backup',text:'Pembaruan memperbaiki celah keamanan. Cadangkan berkas penting secara rutin dan uji pemulihan. Simpan cadangan terpisah agar tidak ikut rusak atau terenkripsi malware.'}
    ],
    questions:[
      {scene:'AKUN BARU • PASSWORD',story:'Kamu akan membuat kata sandi untuk akun belajar.',q:'Manakah contoh strategi yang lebih aman?',choices:['Gunakan tanggal lahir','Gunakan 12345678','Gunakan kata sandi yang sama di semua akun','Gunakan frasa panjang, acak, unik per akun dan pengelola sandi'],a:3,why:'Kata sandi panjang dan unik mengurangi risiko tebakan serta dampak ketika satu layanan bocor.'},
      {scene:'NOTIFIKASI MFA • AKSES',story:'Ponselmu menampilkan permintaan persetujuan login, padahal kamu tidak sedang masuk.',q:'Apa tindakan yang benar?',choices:['Setujui agar notifikasi hilang','Tolak permintaan, periksa aktivitas, dan amankan akun','Kirim OTP ke orang yang mengaku admin','Matikan keamanan akun'],a:1,why:'Permintaan MFA yang tidak kamu mulai harus ditolak. Periksa apakah kredensialmu telah diketahui orang lain.'},
      {scene:'PERANGKAT • PATCH',story:'Sistem operasi memberi notifikasi pembaruan keamanan resmi.',q:'Mengapa pembaruan tersebut penting?',choices:['Memperbaiki kerentanan keamanan yang diketahui','Membuat semua virus tidak mungkin masuk','Menggantikan seluruh kebutuhan backup','Membuat password dapat dibagikan'],a:0,why:'Pembaruan keamanan menutup kerentanan tertentu, tetapi perlindungan lain tetap diperlukan.'},
      {scene:'ARSIP SEKOLAH • BACKUP',story:'Berkas tugas di perangkat utama rusak karena malware.',q:'Persiapan terbaik sebelum insiden seperti ini adalah ...',choices:['Simpan satu salinan saja','Simpan semua salinan di folder yang sama','Buat cadangan rutin yang terpisah dan uji pemulihannya','Nonaktifkan pembaruan sistem'],a:2,why:'Cadangan terpisah dan teruji membantu mengembalikan data ketika penyimpanan utama bermasalah.'}
    ]
  }
];
export const finalQuestions = [
  {topic:'Dampak Sosial',scene:'BOSS • VIRAL',q:'Video yang dipotong dari konteks aslinya memicu kemarahan. Apa tindakan paling bertanggung jawab?',choices:['Sebarkan sebelum dihapus','Periksa video asli dan konteks dari beberapa sumber','Tambahkan komentar mengejek','Percaya jumlah penonton'],a:1,why:'Konteks dan verifikasi membantu mencegah kesimpulan yang keliru.'},
  {topic:'Dampak Sosial',scene:'BOSS • AKSES',q:'Sekolah membuat materi digital dengan teks alternatif pada gambar dan transkrip video. Apa manfaat utamanya?',choices:['Mencegah semua kejahatan siber','Menghapus hak cipta','Meningkatkan aksesibilitas bagi beragam kebutuhan siswa','Menjamin semua siswa memiliki perangkat'],a:2,why:'Teks alternatif dan transkrip mendukung aksesibilitas materi.'},
  {topic:'Privasi Digital',scene:'BOSS • INFORMASI',q:'Data yang paling perlu kamu hindari membagikannya secara terbuka adalah ...',choices:['Nomor identitas dan alamat rumah','Judul buku favorit','Nama mata pelajaran','Hobi secara umum'],a:0,why:'Nomor identitas dan alamat dapat disalahgunakan dan berisiko terhadap privasi.'},
  {topic:'Privasi Digital',scene:'BOSS • PERSETUJUAN',q:'Aplikasi kelas meminta akses kontak agar dapat menampilkan PDF. Apa keputusan yang tepat?',choices:['Izinkan agar bisa melihat PDF','Berikan kontak semua teman','Kirim juga lokasi','Tolak izin kontak yang tidak diperlukan'],a:3,why:'Izin minimal melindungi data dari akses yang tidak relevan.'},
  {topic:'Ancaman Siber',scene:'BOSS • OTP',q:'Seseorang mengaku petugas dukungan dan meminta OTP untuk menyelesaikan keluhan. Apa yang harus dilakukan?',choices:['Kirim OTP sekali saja','Jangan kirim OTP; hubungi layanan resmi secara mandiri','Bagikan OTP di grup','Kirim kata sandi sebagai pengganti'],a:1,why:'OTP adalah kredensial rahasia dan tidak boleh diberikan kepada pihak lain.'},
  {topic:'Ancaman Siber',scene:'BOSS • MALWARE',q:'Komputer tiba-tiba meminta tebusan untuk membuka berkas. Ancaman paling sesuai disebut ...',choices:['Ransomware','Jejak digital','Kesenjangan digital','Autentikasi multifaktor'],a:0,why:'Ransomware dapat mengunci atau mengenkripsi berkas dan menuntut tebusan.'},
  {topic:'Proteksi Akun',scene:'BOSS • KREDENSIAL',q:'Satu layanan mengalami kebocoran kata sandi. Mengapa memakai kata sandi unik di layanan lain bermanfaat?',choices:['Kata sandi tidak perlu lagi diubah','Semua akun menjadi kebal','Mengurangi risiko akun lain diakses dengan kata sandi yang bocor','MFA menjadi berbahaya'],a:2,why:'Kredensial unik mengurangi risiko penggunaan ulang kata sandi yang bocor pada layanan lain.'},
  {topic:'Proteksi Akun',scene:'BOSS • PEMULIHAN',q:'Manakah kombinasi pertahanan yang paling tepat untuk data belajar?',choices:['Kata sandi pendek dan antivirus dimatikan','Cadangan di satu folder dan abaikan pembaruan','Bagikan akun dengan semua teman','Kata sandi unik, MFA, pembaruan, serta backup terpisah'],a:3,why:'Keamanan berlapis membantu mencegah dan memulihkan berbagai jenis insiden.'}
];
export const allQuestions=[...missions.flatMap(m=>m.questions),...finalQuestions];
