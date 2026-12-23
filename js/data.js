/**
 * ============================================================================
 * CILOK FAMS — Data Store (Squad, Ventures, Moments Gallery)
 * ============================================================================
 * Edit data di file ini untuk menambah/mengubah anggota squad, proyek/agenda,
 * atau foto galeri tanpa perlu menyentuh kode HTML maupun logika utama.
 */

const CILOK_DATA = {
  /**
   * 1. THE SQUAD
   * Properti wajib : id, nickname, role, quote, bio, avatar
   * Properti opsional (uncomment jika ingin ditampilkan): name, instagram
   */
  squad: [
    {
      id: 'squad-1',
      // name: 'Anwar Adittia',
      nickname: 'Anwar',
      role: 'Chief Nongkrong Officer (CNO)',
      quote: 'Gas dulu, urusan pulang belakangan.',
      bio: 'Penggerak utama tiap kali grup chat mulai sepi. Selalu punya rekomendasi warung kopi 24 jam dan jadi orang terakhir yang berdiri dari kursi tongkrongan.',
      // instagram: 'https://instagram.com/rakapratama.cf',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'squad-2',
      // name: 'Djuki Nurrochim',
      nickname: 'Djukski',
      role: 'Founder of DjuCo',
      quote: 'Yang penting jadi, masalah telat itu bonus.',
      bio: 'Spesialis mengubah wacana touring dadakan dan agenda dadakan jadi beneran jalan. Punya seribu plan cadangan kalau lokasi awal tutup.',
      // instagram: 'https://instagram.com/dimski.cf',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'squad-3',
      // name: 'Bayu Dwi Djatiko',
      nickname: 'Bayu',
      role: 'Barista & Content Creator',
      quote: 'Kamera selalu siap pas temen lagi nggak sadar.',
      bio: 'Pemegang arsip foto paling berbahaya sekaligus paling estetik di Cilok Fams. Berkat dia, semua momen random terekam rapi buat konten dan kenangan.',
      // instagram: 'https://instagram.com/nadskusuma.cf',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'squad-4',
      // name: 'Muhamad Rifky Depiputra',
      nickname: 'Deps',
      role: 'Web Developer & Supplier',
      quote: 'Nggak ada masalah yang nggak kelar sama kopi dan cilok.',
      bio: 'Otak di balik Visual, Website, dan Inovasi Cilok Fams, juga yang selalu ngingetin soal technicalities.',
      // instagram: 'https://instagram.com/bimamahendra.cf',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'squad-5',
      // name: 'Fajar Nugroho',
      nickname: 'Arjun',
      role: 'Head of Sales and Marketing',
      quote: 'Jam 8 bahas hal receh, jam 12 bahas masa depan.',
      bio: 'Pendengar paling sabar sekaligus pemantik diskusi paling dalam di jam-jam rawan. Dari curhat kerjaan sampai mimpi bikin usaha bareng, semua mampir ke dia.',
      // instagram: 'https://instagram.com/fajarjay.cf',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'squad-6',
      // name: 'Iqbal Ramadhan',
      nickname: 'Rafi',
      role: 'Designer',
      quote: 'Nongkrong tetap jalan, bikin karya pantang ketinggalan.',
      bio: 'Punya tangan dingin di balik logo-logo hits Cilok Fams, dari desain kaos sampai stiker community.',
      // instagram: 'https://instagram.com/iqbalramadhan.cf',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=700&q=80'
    }
  ],

  /**
   * 2. VENTURES & AGENDA
   * Status yang didukung: 'Active', 'Coming Soon', 'In Progress'
   */
  ventures: [
    {
      id: 'venture-1',
      code: 'PROJ // 01',
      title: 'Cilok Fams Merch Vol. 01',
      status: 'Coming Soon',
      description:
        'Koleksi kaos, stiker, dan aksesori edisi perdana dengan sentuhan streetwear.',
      tags: ['Apparel', 'Stickers', 'Limited Drop']
    },
    {
      id: 'venture-2',
      code: 'PROJ // 02',
      title: 'Night Hangout & Coffee Run',
      status: 'Active',
      description:
        'Agenda rutin kumpul santai, eksplor tempat ngopi baru, dan tukar pikiran.',
      tags: ['Weekly Meetup', 'Coffee', 'Solidaritas']
    },
    {
      id: 'venture-3',
      code: 'PROJ // 03',
      title: 'Creative & Digital Venture',
      status: 'In Progress',
      description:
        'Wadah kolaborasi skill anggota untuk proyek kreatif, digital, dan peluang usaha bersama.',
      tags: ['Design', 'Web & Tech', 'Collab']
    }
  ],

  /**
   * 3. MOMENTS GALLERY
   * Kategori yang didukung: 'Nongkrong', 'Event', 'Random'
   */
  gallery: [
    {
      id: 'moment-1',
      title: 'Ngopi Larut Malam Edisi Awal',
      category: 'Nongkrong',
      date: '14 Feb 2025',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
      caption: 'Obrolan santai lepas jam kerja yang berujung lahirnya nama resmi Cilok Fams.'
    },
    {
      id: 'moment-2',
      title: 'Coffee Run & Brainstorming Merch',
      category: 'Nongkrong',
      date: '08 Mar 2025',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80',
      caption: 'Sketsa kasar logo perdana di atas tisu kafe ditemani es kopi susu literan.'
    },
    {
      id: 'moment-3',
      title: 'Night Ride & Mini Gathering',
      category: 'Event',
      date: '29 Mar 2025',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80',
      caption: 'Full squad kumpul bareng keliling kota sebelum mendarat di basecamp favorit.'
    },
    {
      id: 'moment-4',
      title: 'Sesi Foto Streetwear Dadakan',
      category: 'Event',
      date: '19 Apr 2025',
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
      caption: 'Niat awalnya cuma mau makan bareng, malah keterusan jadi photoshoot mock-up merch.'
    },
    {
      id: 'moment-5',
      title: 'Misi Berburu Cilok Jam 11 Malam',
      category: 'Random',
      date: '03 Mei 2025',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
      caption: 'Demi bumbu kacang legendaris, satu tongkrongan rela muter tiga kecamatan.'
    },
    {
      id: 'moment-6',
      title: 'Tawa Tanpa Jeda di Sudut Parkiran',
      category: 'Random',
      date: '24 Mei 2025',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80',
      caption: 'Momen paling jujur saat kamera menyala tepat sebelum ada yang keselek kopi.'
    }
  ]
};
