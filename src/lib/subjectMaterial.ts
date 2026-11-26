export type SubjectKey = 'Matematika' | 'Bahasa Jawa' | 'Bahasa Inggris' | 'Kimia' | 'Fisika';

export type Chapter = { title: string; formulas: string[] };

export const subjectChapters: Record<SubjectKey, Chapter[]> = {
  Matematika: [
    {
      title: 'Kaidah Pencacahan',
      formulas: [
        'Kaidah perkalian: kejadian berurutan dikalikan (n₁ × n₂ × …)',
        'Permutasi: P(n,r) = n!/(n−r)!',
        'Permutasi siklus: (n−1)!',
        'Kombinasi: C(n,r) = n!/(r!(n−r)!)',
        'Fungsi dari A ke B: n(B)^n(A)',
      ],
    },
    {
      title: 'Peluang',
      formulas: [
        'Peluang klasik: P(A) = n(A)/n(S)',
        'Komplemen: P(Aᶜ) = 1 − P(A)',
        'Penjumlahan: P(A∪B) = P(A) + P(B) − P(A∩B)',
        'Saling bebas: P(A∩B) = P(A) × P(B)',
        'Binomial: P(X=r) = C(n,r) · pʳ · (1−p)ⁿ⁻ʳ',
      ],
    },
    {
      title: 'Statistika',
      formulas: [
        'Mean: x̄ = Σx/n (data tunggal) atau Σf·x/Σf (berfrekuensi)',
        'Median: nilai tengah data terurut',
        'Simpangan kuartil: SK = (Q3 − Q1)/2',
        'Ragam: σ² = Σ(x−x̄)²/n',
        'Simpangan baku: σ = √σ²',
      ],
    },
  ],
  Kimia: [
    {
      title: 'Sifat Koligatif Larutan',
      formulas: [
        'Tekanan uap (Raoult): ΔP = P° × X₂',
        'Kenaikan titik didih: ΔTb = Kb × m (elektrolit × i)',
        'Penurunan titik beku: ΔTf = Kf × m (elektrolit × i)',
        'Tekanan osmotik: π = M × R × T (elektrolit × i)',
        'i = 1 nonelektrolit; i = jumlah ion elektrolit',
      ],
    },
    {
      title: 'Elektrokimia',
      formulas: [
        'Potensial sel: E°sel = E°katoda − E°anoda',
        'Anoda = oksidasi (−), katoda = reduksi (+)',
        'Hukum Faraday: W = (Ar × I × t)/(96500 × n)',
        'Sel volta: energi kimia → listrik',
        'Elektrolisis: energi listrik → reaksi redoks',
      ],
    },
    {
      title: 'Kimia Unsur',
      formulas: [
        'Golongan IA (alkali), IIA (alkali tanah), VIIA (halogen), VIIIA (gas mulia)',
        'Konfigurasi elektron mengikuti urutan 1s, 2s, 2p, 3s, 3p, 4s, 3d',
        'Jari-jari atom membesar turun golongan, mengecil ke kanan periode',
        'Energi ionisasi & elektronegatifan naik ke kanan dan ke atas',
        'Unsur transisi: golongan B (blok d)',
      ],
    },
    {
      title: 'Hidrokarbon',
      formulas: [
        'Alkana CnH2n+2 (jenuh, reaksi substitusi)',
        'Alkena CnH2n (ikatan rangkap 2, reaksi adisi)',
        'Alkuna CnH2n−2 (ikatan rangkap 3)',
        'Isomer: senyawa sama rumus, berbeda struktur',
        'Pembakaran: CnHm + O₂ → CO₂ + H₂O',
      ],
    },
  ],
  Fisika: [
    {
      title: 'Kelistrikan & Kemagnetan',
      formulas: [
        'Hukum Ohm: V = I × R',
        'Seri: R = R₁+R₂+… ; Paralel: 1/R = 1/R₁+1/R₂+…',
        'Daya: P = V·I = I²R = V²/R',
        'Gaya Lorentz: F = B·I·L·sin θ',
        'Medan magnet kawat lurus: B = μ₀I/(2πr)',
      ],
    },
    {
      title: 'Gelombang & Elektronika',
      formulas: [
        'Cepat rambat: v = λ × f',
        'Frekuensi sudut: ω = 2πf',
        'Dioda: penyearah arus; Transistor: penguat arus',
        'Resonansi LC: f = 1/(2π√(LC))',
        'Bunyi = mekanik-longitudinal; cahaya = elektromagnet-transversal',
      ],
    },
    {
      title: 'Fisika Modern',
      formulas: [
        'Energi foton: E = h·f = hc/λ',
        'Relativitas Einstein: E = mc²',
        'Peluruhan radioaktif: N = N₀(½)^(t/T½)',
        'Peluruhan α (helium), β (elektron), γ (gelombang elektromagnet)',
        'Efek foto listrik: bukti sifat partikel cahaya',
      ],
    },
  ],
  'Bahasa Jawa': [
    {
      title: 'Geguritan',
      formulas: [
        'Geguritan = puisi Jawa modern, bebas dari aturan gatra/lagu macapat',
        'Terdiri atas sepita (bait-bait) yang dibaca dengan deklamasi',
        'Isi: perasaan penyair tentang alam, sosial, atau pengalaman pribadi',
        'Kaya majas/imaji untuk menggambarkan suasana',
        'Tema = gagasan utama yang menjiwai seluruh bait',
      ],
    },
    {
      title: 'Unggah-Ungguh Basa',
      formulas: [
        'Ngoko lugu: kanca seumuran (Aku lunga sekolah)',
        'Ngoko alus: menghaluskan sebagian kata (Aku badhe lunga)',
        'Krama lugu: sopan biasa (Kula tindak dhateng sekolah)',
        'Krama alus: untuk orang yang sangat dihormati (Kula badhe nedha)',
        'Krama inggil: menghormati orang lain (dhateng, mangga, nedha)',
      ],
    },
    {
      title: 'Guyon Maton',
      formulas: [
        'Permainan kata yang lucu dan bermakna ganda',
        'Tujuan: menghibur, mengundang tawa, kritik halus',
        'Contoh pola: pertanyaan lucu → jawaban tak terduga tapi masuk akal',
        'Sering muncul di lawakan dan cerita jenaka',
        'Kunci: perhatikan bunyi kata yang mirip (homofon)',
      ],
    },
    {
      title: 'Cerkak (Cerita Pendek)',
      formulas: [
        'Definisi: fiksi singkat, lengkap, satu kesan utuh',
        'Unsur intrinsik: tema, alur, latar, tokoh/penokohan, amanat',
        'Alur: awal → konflik → klimaks → penyelesaian',
        'Karakterisasi: langsung (diceritakan) atau tidak langsung (tindakan/dialog)',
        'Akhir cerita berisi penyelesaian dan kesan/pesan',
      ],
    },
  ],
  'Bahasa Inggris': [
    {
      title: 'Tenses',
      formulas: [
        'Simple present: S + V1(s/es)',
        'Present continuous: S + am/is/are + V-ing',
        'Present perfect: S + have/has + V3',
        'Simple past: S + V2',
        'Simple future: S + will + V1',
      ],
    },
    {
      title: 'Grammar Dasar',
      formulas: [
        'Negative: do/does not + V1',
        'Plural tak beraturan: child → children, man → men',
        'Possessive pronoun: mine, yours, hers, theirs',
        'Comparative: -er / more … + than',
        'Superlative: the -est / the most …',
      ],
    },
    {
      title: 'Conjunction (Kata Hubung)',
      formulas: [
        'And: menambahkan (setara)',
        'But: kontras/tetapi',
        'Or: pilihan/peringatan (otherwise)',
        'So: akibat (cause → effect)',
        'Although/Because/If: konsesi, sebab, syarat',
      ],
    },
    {
      title: 'Passive & Active Voice',
      formulas: [
        'Passive: S + be + V3 (+ by …)',
        'Active → Passive: objek jadi subjek, kata kerja jadi be + V3',
        'Passive present: am/is/are + V3',
        'Passive past: was/were + V3',
        'Kalimat pasif dipakai saat pelaku tidak penting/tidak diketahui',
      ],
    },
  ],
};
