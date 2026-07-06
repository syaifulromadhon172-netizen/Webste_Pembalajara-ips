import { Lesson, QuizQuestion } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'materi-1',
    title: 'Materi 1: Peninggalan Sejarah & Warisan Budaya',
    subtitle: 'Mengidentifikasi Sejarah Daerah melalui Peninggalan Sejarah',
    duration: '15 Menit',
    iconName: 'Compass',
    shortDescription: 'Temukan bagaimana peninggalan kebendaan (fisik) dan warisan takbenda menceritakan kisah awal mula berdirinya daerah tempat tinggal kita.',
    fullExplanation: [
      'Peninggalan sejarah adalah benda, bangunan, atau struktur fisik yang ditinggalkan oleh generasi terdahulu dan memiliki nilai historis yang tinggi. Peninggalan sejarah membantu kita memahami cara hidup, teknologi, dan sistem pemerintahan di masa lalu.',
      'Secara garis besar, peninggalan sejarah dapat dikelompokkan menjadi peninggalan kebendaan (fisik/tangible) dan warisan budaya takbenda (intangible).',
      'Peninggalan fisik meliputi Candi (sebagai tempat ibadah/pemujaan), Prasasti (batu bertulis yang memuat maklumat raja), Benteng (pertahanan militer), Arca (patung dewa atau tokoh penting), dan Kitab Kuno (karya sastra yang ditulis di daun lontar atau kertas kuno).',
      'Warisan budaya takbenda meliputi tradisi lisan (dongeng, hikayat), seni pertunjukan (wayang, tari tradisional), adat istiadat, ritual keagamaan, serta kemahiran kerajinan tradisional (pembuatan keris, teknik tenun ikat, batik).'
    ],
    vocabularies: [
      { term: 'Prasasti', definition: 'Batu atau logam bertulis yang dikeluarkan oleh raja sebagai dokumen resmi di masa lampau.' },
      { term: 'Candi', definition: 'Monumen batu peninggalan masa Hindu-Buddha yang berfungsi sebagai tempat ibadah, makam raja, atau pendarmaan.' },
      { term: 'Arkeologi', definition: 'Cabang ilmu sejarah yang mempelajari kebudayaan masa lalu melalui kajian sistematis atas data kebendaan yang ditinggalkan.' },
      { term: 'Tangible', definition: 'Sesuatu yang nyata, dapat disentuh, dan memiliki wujud fisik (kebendaan).' }
    ],
    videoTitle: 'Eksplorasi Jejak Masa Lalu di Sekitar Kita',
    youtubeId: 'Aoj-lXMXgHI',
    videoSlides: [
      {
        id: 1,
        title: 'Mengenal Peninggalan Sejarah',
        description: 'Peninggalan sejarah adalah saksi bisu dari kehidupan peradaban leluhur kita yang tertulis di batu atau didirikan dalam bentuk bangunan megah.',
        imageSeed: 'heritage-temple'
      },
      {
        id: 2,
        title: 'Peninggalan Fisik (Benda)',
        description: 'Candi, benteng, prasasti, arca, makam, dan perkakas kuno menceritakan tingkat penguasaan teknologi arsitektur, bahasa, dan seni nenek moyang kita.',
        imageSeed: 'antique-inscription'
      },
      {
        id: 3,
        title: 'Warisan Budaya Takbenda',
        description: 'Selain benda mati, sejarah diwariskan lewat tarian, lagu daerah, dongeng pengantar tidur, upacara adat, serta cara pembuatan kuliner khas daerah.',
        imageSeed: 'traditional-dance'
      },
      {
        id: 4,
        title: 'Mengapa Kita Harus Mengidentifikasi?',
        description: 'Dengan mengenali peninggalan di lingkungan sekitar, kita dapat menghargai nilai-nilai perjuangan, keharmonisan, dan kearifan lokal yang membentuk daerah kita.',
        imageSeed: 'kids-explore'
      }
    ]
  },
  {
    id: 'materi-2',
    title: 'Materi 2: Menyelidiki Warisan Budaya Daerah',
    subtitle: 'Menyelidiki Berbagai Warisan Budaya di Daerah Tempat Tinggal',
    duration: '20 Menit',
    iconName: 'Search',
    shortDescription: 'Belajarlah menjadi detektif sejarah cilik! Cari tahu cara mewawancarai sesepuh, mengamati situs bersejarah, dan mencatat warisan luhur di sekitarmu.',
    fullExplanation: [
      'Menyelidiki warisan budaya di daerah sendiri membutuhkan ketelitian seperti seorang peneliti sejarah. Kita bisa mengamati tradisi yang masih dipraktikkan, bangunan kuno yang masih berdiri, maupun makanan khas yang rutin dibuat.',
      'Langkah pertama dalam penyelidikan sejarah lokal adalah Observasi Langsung. Kunjungilah situs bersejarah, museum daerah, atau rumah adat setempat bersama guru atau orang tua.',
      'Langkah kedua adalah Wawancara Narasumber. Tokoh adat, sesepuh desa, budayawan, atau petugas museum merupakan sumber sejarah lisan yang sangat berharga. Buatlah daftar pertanyaan yang sopan sebelum memulai wawancara.',
      'Langkah ketiga adalah Studi Dokumentasi. Kita membaca buku-buku sejarah daerah, artikel tepercaya, atau melihat foto-foto lama daerah kita untuk membandingkan keadaan dahulu dengan sekarang.'
    ],
    vocabularies: [
      { term: 'Narasumber', definition: 'Orang yang memberi informasi secara langsung dalam wawancara, biasanya memiliki keahlian atau kesaksian hidup tentang suatu hal.' },
      { term: 'Sejarah Lisan', definition: 'Informasi sejarah yang diwariskan secara turun-temurun melalui ucapan, ingatan, atau cerita lisan.' },
      { term: 'Situs Bersejarah', definition: 'Lokasi fisik di mana peristiwa bersejarah terjadi atau di mana peninggalan arkeologi ditemukan dan dilindungi.' },
      { term: 'Dokumentasi', definition: 'Proses pengumpulan, pencatatan, dan penyimpanan berkas/foto/video sebagai bukti atau rujukan sejarah.' }
    ],
    videoTitle: 'Menjadi Detektif Sejarah Cilik',
    youtubeId: 'wPDgb2VH83M',
    videoSlides: [
      {
        id: 1,
        title: 'Langkah Awal Penyelidikan',
        description: 'Untuk mulai menyelidiki, siapkan catatan, kamera, dan rasa ingin tahu yang besar terhadap lingkungan sekitar tempat tinggalmu.',
        imageSeed: 'detective-map'
      },
      {
        id: 2,
        title: 'Melakukan Wawancara Sesepuh',
        description: 'Wawancarailah tokoh adat atau sesepuh desa dengan sopan. Tanyakan asal-usul nama daerah, legenda rakyat, atau ritual adat yang unik.',
        imageSeed: 'interview-elder'
      },
      {
        id: 3,
        title: 'Mengunjungi Museum & Situs Lokal',
        description: 'Museum menyimpan benda bersejarah asli seperti koin kuno, keramik dinasti masa lalu, senjata tradisional, dan pakaian adat yang menceritakan status sosial leluhur.',
        imageSeed: 'museum-tour'
      },
      {
        id: 4,
        title: 'Mencatat dan Melaporkan Hasil',
        description: 'Tuliskan hasil temuanmu dalam bentuk laporan jurnal penyelidikan bergambar agar teman-teman sekelas dapat ikut belajar.',
        imageSeed: 'journaling'
      }
    ]
  },
  {
    id: 'materi-3',
    title: 'Materi 3: Hubungan Sejarah dengan Masa Kini',
    subtitle: 'Mengamati Pengaruh Sejarah terhadap Kehidupan Masa Kini',
    duration: '15 Menit',
    iconName: 'Hourglass',
    shortDescription: 'Lihatlah sekelilingmu! Bahasa yang kita ucapkan, jalanan yang kita lalui, hingga makanan yang kita santap adalah buah dari peristiwa sejarah masa lalu.',
    fullExplanation: [
      'Sejarah bukanlah peristiwa mati yang terkunci di masa lalu. Setiap detik kehidupan hari ini dirancang dan dipengaruhi oleh peristiwa-peristiwa yang terjadi berpuluh-puluh atau beratus-ratus tahun yang lalu.',
      'Pengaruh sejarah terhadap kehidupan masa kini terlihat jelas pada tata kota dan arsitektur. Banyak kota besar berkembang di sekitar bekas bandar pelabuhan kuno atau jalur kereta api zaman kolonial.',
      'Bahasa dan kosakata kita sehari-hari juga dipengaruhi oleh interaksi antarbangsa di masa lampau. Misalnya, bahasa daerah kita menyerap istilah dari bahasa Sanskerta, Arab, Portugis, Belanda, atau Tionghoa karena perdagangan masa lampau.',
      'Sistem kemasyarakatan, perayaan hari besar daerah, kuliner akulturasi (seperti soto, bakso, kue-kue tradisional), dan nama-nama jalan merupakan bukti hidup bahwa masa lalu senantiasa hidup berdampingan dengan kita.'
    ],
    vocabularies: [
      { term: 'Akulturasi', definition: 'Proses perpaduan dua kebudayaan atau lebih yang saling memengaruhi tanpa menghilangkan ciri kepribadian asli kebudayaan masing-masing.' },
      { term: 'Kolonial', definition: 'Masa ketika suatu daerah dikuasai, dijajah, dan dipengaruhi secara politik maupun ekonomi oleh bangsa asing.' },
      { term: 'Kontinuitas', definition: 'Kelangsungan atau kesinambungan suatu tradisi atau kebiasaan dari masa lampau hingga masa sekarang tanpa terputus.' },
      { term: 'Infrastruktur', definition: 'Prasarana fisik seperti jalan, jembatan, bendungan, atau rel kereta yang dibangun untuk mendukung aktivitas masyarakat.' }
    ],
    videoTitle: 'Jejak Masa Lalu di Kehidupan Hari Ini',
    youtubeId: 'x1621m3JRs8',
    videoSlides: [
      {
        id: 1,
        title: 'Kota Lama dan Kota Baru',
        description: 'Amati pusat kota tempat tinggalmu. Bangunan berarsitektur kuno berdampingan dengan gedung pencakar langit modern menunjukkan proses tumbuh-kembang daerah.',
        imageSeed: 'city-evolution'
      },
      {
        id: 2,
        title: 'Bahasa dan Kuliner Akulturasi',
        description: 'Kuliner lezat seperti soto daerah menceritakan kisah asimilasi budaya lokal dengan rempah khas Tiongkok, India, dan Arab yang dibawa pedagang kuno.',
        imageSeed: 'indonesian-food'
      },
      {
        id: 3,
        title: 'Alat Transportasi & Jalan Raya',
        description: 'Beberapa jalan protokol yang kita gunakan hari ini awalnya adalah jalur perdagangan kuda atau rute upacara kerajaan masa lampau.',
        imageSeed: 'ancient-road'
      },
      {
        id: 4,
        title: 'Menghubungkan Titik Waktu',
        description: 'Memahami hubungan masa lalu dengan hari ini membimbing kita untuk membuat keputusan yang lebih bijaksana demi masa depan daerah kita.',
        imageSeed: 'timeline-connect'
      }
    ]
  },
  {
    id: 'materi-4',
    title: 'Materi 4: Menjaga Warisan Budaya Kita',
    subtitle: 'Menceritakan Cara Menjaga Warisan Budaya Daerah',
    duration: '10 Menit',
    iconName: 'Shield',
    shortDescription: 'Warisan budaya daerah bisa punah jika tidak kita rawat. Temukan tindakan-tindakan kecil namun berdampak besar yang bisa kita lakukan setiap hari.',
    fullExplanation: [
      'Warisan budaya daerah adalah kekayaan identitas bangsa yang sangat rentan rusak oleh cuaca, modernisasi yang tidak terkontrol, atau terlupakan karena kurangnya minat generasi muda.',
      'Menjaga warisan budaya bukan hanya tugas pemerintah atau sejarawan, melainkan tanggung jawab moral kita semua, khususnya kalian sebagai tunas muda daerah.',
      'Cara melestarikan warisan benda (fisik): Tidak mencoret-coret dinding candi/situs bersejarah, menjaga kebersihan lingkungan cagar budaya, serta mendukung museum lokal dengan mengunjunginya.',
      'Cara melestarikan warisan takbenda: Mempelajari tarian adat, menggunakan bahasa daerah dengan bangga dalam konteks yang tepat, mengenakan pakaian adat/batik pada hari tertentu, dan mendokumentasikan serta menceritakan ulang kisah-kisah sejarah daerah kepada khalayak luas.'
    ],
    vocabularies: [
      { term: 'Cagar Budaya', definition: 'Warisan budaya bersifat kebendaan yang berupa benda, bangunan, struktur, situs, atau kawasan yang perlu dilestarikan keberadaannya.' },
      { term: 'Modernisasi', definition: 'Proses pergeseran sikap dan mentalitas masyarakat untuk dapat hidup sesuai dengan tuntutan masa kini yang serba digital.' },
      { term: 'Vandalisme', definition: 'Tindakan merusak dan menghancurkan barang milik umum atau karya seni/sejarah secara sengaja dan tanpa hak (seperti mencorat-coret candi).' },
      { term: 'Revitalisasi', definition: 'Upaya untuk menghidupkan kembali atau memberi nilai tambah baru pada suatu aset warisan budaya agar kembali berdaya guna.' }
    ],
    videoTitle: 'Menjadi Pelindung Warisan Budaya',
    youtubeId: 'x2X6xZgauRs',
    videoSlides: [
      {
        id: 1,
        title: 'Ancaman Kepunahan Budaya',
        description: 'Bahasa daerah yang sepi penutur dan situs sejarah yang terbengkalai adalah tanda-tanda meredupnya memori kolektif sebuah peradaban.',
        imageSeed: 'ruins-neglect'
      },
      {
        id: 2,
        title: 'Katakan TIDAK pada Vandalisme',
        description: 'Hargai jerih payah leluhur. Saat berwisata ke situs sejarah, dilarang memanjat stupa, membuang sampah sembarangan, atau mencoret prasasti.',
        imageSeed: 'no-graffiti'
      },
      {
        id: 3,
        title: 'Mempelajari Karya Seni Tradisional',
        description: 'Ikutilah ekstrakurikuler tari, musik gamelan, bela diri tradisional, atau kerajinan tangan lokal. Keahlian ini adalah warisan hidup yang luar biasa.',
        imageSeed: 'kids-gamelan'
      },
      {
        id: 4,
        title: 'Menyebarkan Kisah Lewat Digital',
        description: 'Gunakan teknologi gawai pintarmu untuk membuat vlog, komik digital, atau tulisan pendek inspiratif tentang sejarah daerah agar dunia tahu keindahannya.',
        imageSeed: 'digital-sharing'
      }
    ]
  }
];

export const SUMMATIVE_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: 'Manakah di bawah ini yang merupakan contoh dari warisan budaya takbenda (intangible) daerah?',
    options: [
      'Prasasti batu peninggalan kerajaan kuno',
      'Candi kuno yang berdiri megah',
      'Cerita rakyat (dongeng), bahasa daerah, dan tarian tradisional',
      'Benteng pertahanan kokoh dari masa kolonial'
    ],
    correctAnswer: 2,
    explanation: 'Warisan budaya takbenda (intangible) tidak berwujud fisik kebendaan, melainkan berupa tradisi lisan, adat istiadat, ritual, seni pertunjukan, tarian daerah, atau kemahiran membuat kerajinan tradisional.'
  },
  {
    id: 2,
    question: 'Apa yang dimaksud dengan prasasti dalam peninggalan sejarah kebendaan daerah?',
    options: [
      'Karya sastra kuno yang ditulis pada daun lontar',
      'Piagam resmi peninggalan raja yang diukir pada batu atau logam',
      'Senjata pusaka yang digunakan saat perang kerajaan',
      'Patung perwujudan dewa atau tokoh penting masa lampau'
    ],
    correctAnswer: 1,
    explanation: 'Prasasti adalah batu bertulis atau piagam logam kuno yang dikeluarkan oleh raja sebagai maklumat resmi, keputusan hukum, atau pencatatan sejarah penting pada masa lampau.'
  },
  {
    id: 3,
    question: 'Jika kamu ingin menyelidiki sejarah asal-usul suatu tradisi di kampung tempat tinggalmu, siapakah narasumber lisan yang paling tepat untuk diwawancarai?',
    options: [
      'Teman sebaya atau sekelas di sekolah',
      'Sesepuh desa, tokoh adat, atau budayawan setempat yang memahami asal-usul daerah',
      'Pedagang makanan modern di alun-alun kota',
      'Petugas kebersihan daerah setempat'
    ],
    correctAnswer: 1,
    explanation: 'Sesepuh desa, tokoh adat, atau budayawan lokal adalah narasumber terbaik karena mereka memegang memori kolektif dan menceritakan secara turun-temurun legenda, asal-usul, serta nilai moral tradisi setempat.'
  },
  {
    id: 4,
    question: 'Apa langkah awal yang sangat penting sebelum kita melakukan wawancara dengan tokoh adat atau sesepuh daerah?',
    options: [
      'Langsung datang dan menyalakan perekam tanpa meminta izin',
      'Menanyakan masalah pribadi narasumber terlebih dahulu',
      'Menyusun daftar pertanyaan yang sopan, terstruktur, dan relevan dengan topik penyelidikan',
      'Mendesak narasumber untuk memberikan jawaban yang cepat'
    ],
    correctAnswer: 2,
    explanation: 'Sebelum wawancara, penting bagi penyelidik sejarah cilik untuk menyusun daftar pertanyaan yang sopan, terarah, dan relevan agar proses wawancara berjalan efisien, runtut, dan menghargai narasumber.'
  },
  {
    id: 5,
    question: 'Bagaimana pengaruh interaksi perdagangan antarbangsa di masa lampau terhadap ragam kuliner Nusantara saat ini?',
    options: [
      'Kuliner asli daerah punah total digantikan oleh makanan asing',
      'Pedagang kuno melarang warga lokal membuat makanan tradisional',
      'Terjadinya akulturasi dan asimilasi kuliner, menghasilkan makanan baru seperti soto, mi, dan bakso',
      'Makanan Nusantara menjadi seragam tanpa perbedaan rasa antardaerah'
    ],
    correctAnswer: 2,
    explanation: 'Perdagangan masa lampau mempertemukan budaya lokal dengan budaya asing (Tionghoa, Arab, India, Eropa) yang melahirkan akulturasi kuliner. Soto, bakso, mi, dan berbagai bumbu rempah adalah contoh asimilasi rasa yang harmonis.'
  },
  {
    id: 6,
    question: 'Keberadaan bangunan kuno bersejarah atau jalur stasiun kereta peninggalan masa lampau di tengah kota modern menunjukkan adanya konsep...',
    options: [
      'Kemunduran infrastruktur kota modern',
      'Kesinambungan (kontinuitas) sejarah yang menghubungkan kehidupan masa lalu dengan masa kini',
      'Ketidakmampuan arsitek modern membuat gedung baru',
      'Bukti bahwa sejarah masa lalu tidak memiliki arti apa-apa'
    ],
    correctAnswer: 1,
    explanation: 'Tata kota, stasiun kereta, jalan raya kuno, dan gedung cagar budaya menunjukkan adanya kesinambungan (kontinuitas). Hal ini membuktikan bahwa pembangunan masa kini berdiri di atas fondasi infrastruktur sejarah masa lampau.'
  },
  {
    id: 7,
    question: 'Tindakan nyata di bawah ini yang menunjukkan kepedulian murid dalam melestarikan cagar budaya fisik daerah adalah...',
    options: [
      'Mengukir nama atau tanggal kunjungan di dinding candi agar abadi',
      'Mengambil kepingan batu candi untuk koleksi pribadi di rumah',
      'Menjaga kebersihan lingkungan situs sejarah dan menghindari tindakan vandalisme (mencorat-coret)',
      'Memanjat stupa atau dinding kuno demi mendapatkan foto yang estetik'
    ],
    correctAnswer: 2,
    explanation: 'Menjaga kelestarian cagar budaya fisik dapat dimulai dari hal kecil: membuang sampah pada tempatnya di area situs sejarah, tidak memanjat bangunan rapuh, serta tidak merusak atau mencorat-coret (vandalisme) struktur peninggalan.'
  },
  {
    id: 8,
    question: 'Bagaimana kontribusi terbaik generasi muda (murid kelas VI) dalam melestarikan warisan budaya takbenda daerah?',
    options: [
      'Mempelajari seni tradisional, bangga berbahasa daerah, dan memanfaatkan gawai digital untuk menyebarkan keindahan sejarah daerah',
      'Menolak mempelajari tradisi lokal karena merasa ketinggalan zaman',
      'Membatasi diri dari pergaulan luar agar tidak terpengaruh budaya asing',
      'Menuntut pemerintah untuk melestarikan tanpa kontribusi nyata dari diri sendiri'
    ],
    correctAnswer: 0,
    explanation: 'Siswa dapat berkontribusi aktif melestarikan warisan budaya takbenda dengan bangga berbahasa daerah yang baik, belajar tari/musik gamelan, serta menggunakan gawai untuk membuat konten positif/vlog sejarah daerah di internet.'
  }
];
