export type Question = { question: string; options: string[]; answer: string; explanation: string };

const bank = (
  items: [string, string[], string, string][],
): Question[] => items.map(([question, options, answer, explanation]) => ({ question, options, answer, explanation }));

export type SubjectKey = 'Matematika' | 'Bahasa Jawa' | 'Bahasa Inggris' | 'Kimia' | 'Fisika';

export const javaBank: Question[] = bank([
  ['Teks singkat berbentuk puitis yang menggambarkan perasaan penyair tentang pemandangan alam disebut …', ['Geguritan', 'Cerkak', 'Paribasan', 'Tembang macapat'], 'Geguritan', 'Geguritan = puisi Jawa modern; isi menggambarkan perasaan/suasana, tidak terikat kaidah tembang.'],
  ['Geguritan umumnya dibacakan dengan cara …', ['Mendeklamasikan dengan ekspresi', 'Dinyanyikan sesuai patet', 'Ditari bersama gamelan', 'Diceritakan sebagai prosa'], 'Mendeklamasikan dengan ekspresi', 'Geguritan dibacakan (dideklamasikan) dengan ekspresi dan intonasi, bukan dinyanyikan seperti tembang.'],
  ['Geguritan tersusun atas bait-bait yang disebut …', ['Sepita', 'Gatra', 'Paribasan', 'Pada'], 'Sepita', 'Bait dalam geguritan disebut sepita; setiap bait membangun suasana dan isi.'],
  ['Geguritan termasuk karya sastra Jawa modern karena …', ['Tidak terikat patokan larik & lagu', 'Harus dinyanyikan', 'Selalu menggunakan krama inggil', 'Hanya berisi pantun'], 'Tidak terikat patokan larik & lagu', 'Berbeda dengan tembang macapat, geguritan bebas dari aturan gatra/lagu.'],
  ['“Swara pitik ndadekake srengenge bangun turu.” Font daya kebahasaan seperti ini disebut …', ['Majas (kaya-kaya/imaji)', 'Fakta ilmiah', 'Data statistik', 'Ajakan langsung'], 'Majas (kaya-kaya/imaji)', 'Geguritan kaya akan majas/imaji untuk menggambarkan suasana secara Artistik.'],
  ['Isi atau gagasan utama geguritan disebut …', ['Tema', 'Alur', 'Latar', 'Penokohan'], 'Tema', 'Tema = gagasan dasar yang menjiwai seluruh bait geguritan.'],
  ['Guyon maton adalah …', ['Permainan kata yang lucu dan bermakna ganda', 'Pepatah bijak', 'Puisi tembang', 'Cerita rakyat panjang'], 'Permainan kata yang lucu dan bermakna ganda', 'Guyon maton main kata untuk mengundang tawa, kadang mengandung kritik halus.'],
  ['Tujuan utama guyon maton adalah …', ['Mengundang tawa/hiburan', 'Menyampaikan data', 'Aturan hukum', 'Prosedur teknis'], 'Mengundang tawa/hiburan', 'Guyon maton bertujuan menghibur dengan keunikan bunyi dan makna kata.'],
  ['“Wong lara mripat mesthi mriksa ing dhokter mripat supaya …” — kelanjutan guyon maton yang tepat …', ['delok mripate', 'kelangan', 'sengit', 'waras'], 'delok mripate', 'Guyon maton bermain harapan: jawaban lucu tapi mengandung penalaran sederhana.'],
  ['Unggah-ungguh basa adalah …', ['Aturan tingkatan bahasa sesuai lawan bicara', 'Kosakata sehari-hari', 'Bahasa daerah lain', 'Aksara Jawa'], 'Aturan tingkatan bahasa sesuai lawan bicara', 'Unggah-ungguh menentukan pilihan ngoko/krama berdasarkan penerima tutur.'],
  ['Basa ngoko digunakan ketika berbicara dengan …', ['Kanca seumuran', 'Wong tuwa', 'Guru', 'Pejabat'], 'Kanca seumuran', 'Ngoko untuk teman sebaya atau yang lebih muda/dikenal dekat.'],
  ['“Aku arep mangan” menjadi krama alus …', ['Kula badhe nedha', 'Kula arep mangan', 'Aku badhe nedha', 'Kula saweg nedha'], 'Kula badhe nedha', 'aku→kula, arep→badhe, mangan→nedha (semua naik tingkat).'],
  ['Tembung krama alus saking “siram” (ngoko: pulang) inggih punika …', ['Wangsul', 'Mulih', 'Bali', 'Tindak'], 'Wangsul', 'wangsul = pulang dalam krama alus; mulih/bali tingkat ngoko madya.'],
  ['Basa krama alus dipilih ketika berbicara kepada …', ['Orang yang sangat dihormati', 'Adik kandung', 'Teman dekat', 'Kucing'], 'Orang yang sangat dihormati', 'Krama alus menunjukkan rasa hormat penuh (orang tua, guru, tamu agung).'],
  ['Cerkak adalah …', ['Cerita pendek dalam bahasa Jawa', 'Tembang macapat', 'Puisi bebas', 'Drama panjang'], 'Cerita pendek dalam bahasa Jawa', 'Cerkak = cerkak: fiksi singkat dengan tokoh, alur, dan latar lengkap.'],
  ['Unsur cerkak yang berupa rangkaian peristiwa disebut …', ['Alur', 'Tema', 'Latar', 'Sudut pandang'], 'Alur', 'Alur menghubungkan awal, konflik, klimaks, hingga penyelesaian.'],
  ['Bagian akhir cerkak biasanya berisi …', ['Penyelesaian & kesan', 'Pengantar latar', 'Daftar pustaka', 'Judul bab baru'], 'Penyelesaian & kesan', 'Ending cerkak menuntaskan konflik dan meninggalkan satu kesan utuh.'],
  ['Watak tokoh dalam cerkak digambarkan lewat …', ['Penggambaran langsung & tindakan', 'Jumlah halaman', 'Harga buku', 'Nama penerbit'], 'Penggambaran langsung & tindakan', 'Karakterisasi bisa eksplisit (diceritakan) atau implisit dari dialog/tindakan.'],
  ['Materi unggah-ungguh utamanya dipelajari agar …', ['Tutur kata santun sesuai konteks', 'Berbicara lebih cepat', 'Menghafal kosakata asing', 'Menulis aksara'], 'Tutur kata santun sesuai konteks', 'Unggah-ungguh menjaga kesantunan berbahasa dalam masyarakat Jawa.'],
  ['Contoh tema geguritan alam adalah bait yang menggambarkan …', ['Srengenge tengen kilat-kilat', 'Sinyal wifi', 'Spek laptop', 'Jadwal bus'], 'Srengenge tengen kilat-kilat', 'Tema alam memotret langit, hujan, pantai, dan suasana sekitar.'],
]);

export const englishBank: Question[] = bank([
  ['She ___ to school every morning.', ['goes', 'go', 'going', 'gone'], 'goes', 'Simple present: she + V1-s/es → goes.'],
  ['They ___ studying English right now.', ['are', 'is', 'am', 'be'], 'are', 'Present continuous: they + are + V-ing.'],
  ['I ___ finished my homework already.', ['have', 'has', 'am', 'was'], 'have', 'Present perfect: I/you/we/they + have + V3.'],
  ['Yesterday, he ___ a letter to his friend.', ['wrote', 'writes', 'written', 'writing'], 'wrote', 'Simple past uses the second verb form (V2): wrote.'],
  ['Tomorrow, we ___ visit the museum.', ['will', 'would', 'are', 'did'], 'will', 'Simple future: will + V1.'],
  ['Choose the correct negative sentence.', ['He does not like coffee.', 'He does not likes coffee.', 'He not like coffee.', 'He does likes not coffee.'], 'He does not like coffee.', 'Negative: does not + V1 (main verb loses -s).'],
  ['The plural of “child” is …', ['children', 'childs', 'childes', 'childrens'], 'children', 'Irregular plural: child → children.'],
  ['Choose the correct possessive.', ['This book is hers.', 'This book is her.', 'This book is she’s.', 'This book is she.'], 'This book is hers.', 'Possessive pronoun stands alone: hers.'],
  ['She is ___ than her sister.', ['taller', 'tall', 'tallest', 'more tall'], 'taller', 'Comparative for short adjectives: -er + than.'],
  ['This is ___ movie I have ever watched.', ['the best', 'the better', 'best', 'more good'], 'the best', 'Superlative: the + best for comparing many.'],
  ['I like tea ___ coffee, but I prefer tea.', ['and', 'but', 'or', 'so'], 'and', '“And” joins two equal items.'],
  ['It was raining, ___ the match continued.', ['but', 'so', 'or', 'because'], 'but', 'Contrast conjunction: but.'],
  ['She was tired, ___ she went to bed early.', ['so', 'but', 'or', 'although'], 'so', 'Result conjunction: so (cause → effect).'],
  ['Study hard, ___ you will fail.', ['or', 'and', 'so', 'but'], 'or', 'Warning/choice: or (otherwise).'],
  ['___ he was sick, he still went to school.', ['Although', 'Because', 'So', 'If'], 'Although', 'Concession: although = meskipun.'],
  ['The cake ___ by my mother yesterday.', ['was baked', 'baked', 'is baking', 'bakes'], 'was baked', 'Passive past: was/were + V3 (+ by …).'],
  ['Passive voice of “They clean the room” is …', ['The room is cleaned', 'The room cleans', 'The room is cleaning', 'The room cleaned'], 'The room is cleaned', 'Passive present: am/is/are + V3.'],
  ['Active voice of “The letter was written by Rina” is …', ['Rina wrote the letter', 'Rina writes the letter', 'Rina is writing the letter', 'Rina has written the letter'], 'Rina wrote the letter', 'By-agent becomes subject; was written → wrote (V2).'],
  ['In passive voice, the main verb must be in the form of …', ['V3 (past participle)', 'V1', 'V2', 'V-ing'], 'V3 (past participle)', 'Passive formula: be + V3.'],
  ['The window ___ by the boy just now.', ['was broken', 'broke', 'is breaking', 'breaks'], 'was broken', 'The window receives the action → passive: was broken.'],
]);

export const mathBank: Question[] = bank([
  ['Dari 7 buku berbeda akan disusun pada rak secara berderet. Banyak susunan yang mungkin adalah …', ['7!', '7³', '2⁷', 'C(7,2)'], '7!', 'Kaidah pencacahan (permutasi): susunan n objek berbeda = n! sehingga 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5.040.'],
  ['Panitia memilih 3 orang dari 8 kandidat untuk posisi yang sama. Banyak cara memilih adalah …', ['C(8,3) = 56', 'P(8,3) = 336', '8³', '3!'], 'C(8,3) = 56', 'Kombinasi: C(n,r) = n!/(r!(n−r)!) = 8!/(3!·5!) = 56 karena urutan tidak diperhatikan.'],
  ['Dua dadu dilempar sekali. Peluang munculnya jumlah mata dadu 8 adalah …', ['5/36', '1/6', '1/9', '1/12'], '5/36', 'Ruang sampel = 36. Kejadian jumlah 8: (2,6),(3,5),(4,4),(5,3),(6,2) → P = 5/36.'],
  ['Sebuah koin dilempar 3 kali. Peluang muncul tepat 2 gambar adalah …', ['3/8', '1/8', '1/2', '5/8'], '3/8', 'Binomial: P(X=2) = C(3,2)·(1/2)²·(1/2) = 3/8.'],
  ['Diketahui P(A) = 0,4 dan P(B) = 0,5 dengan A dan B saling bebas. P(A ∩ B) = …', ['0,2', '0,9', '0,1', '0,45'], '0,2', 'Kejadian saling bebas: P(A ∩ B) = P(A) × P(B) = 0,4 × 0,5 = 0,2.'],
  ['Nilai rata-rata data 6, 7, 8, 9, 10 adalah …', ['8', '7,5', '8,5', '9'], '8', 'Mean = Σx/n = (6+7+8+9+10)/5 = 40/5 = 8.'],
  ['Median dari data 4, 8, 5, 9, 7 adalah …', ['7', '8', '5', '9'], '7', 'Urutkan: 4,5,7,8,9. Median = nilai tengah ke-3 = 7.'],
  ['Modus data: 5, 6, 6, 7, 8, 8, 8, 9 adalah …', ['8', '6', '7', '9'], '8', 'Modus = nilai paling sering muncul; 8 muncul 3 kali.'],
  ['Simpangan kuartil data 3, 5, 6, 7, 8, 9, 10, 12 adalah …', ['2,5', '2', '3', '1,5'], '2,5', 'Q1 = 5, Q3 = 10 → JAK = 5, SIMPANGAN KUARTIL? Sebenarnya simpangan kuartil = (Q3−Q1)/2 = 2,5.'],
  ['Ragam (varians) data 2, 4, 6, 8 adalah …', ['5', '4', '6', '20'], '5', 'Mean = 5. Ragam = Σ(x−x̄)²/n = (9+1+1+9)/4 = 5.'],
  ['Peluang terambil bola merah dari kotak berisi 4 merah dan 6 putih adalah …', ['0,4', '0,6', '0,25', '0,5'], '0,4', 'P = banyak merah/total = 4/10 = 0,4.'],
  ['Dalam ujian, peluang lulus matematika 0,7. Peluang tidak lulus adalah …', ['0,3', '0,7', '0,5', '0,49'], '0,3', 'P(Aᶜ) = 1 − P(A) = 1 − 0,7 = 0,3 (kejadian komplemen).'],
  ['Banyaknya bilangan 3 angka berbeda dari angka 1,2,3,4,5 adalah …', ['60', '125', '120', '100'], '60', 'Kaidah perkalian: 5 × 4 × 3 = 60 susunan (permutasi 3 dari 5).'],
  ['Sebuah keluarga punya 2 anak. Peluang kedua anak perempuan adalah …', ['1/4', '1/2', '1/3', '3/4'], '1/4', 'Ruang sampel {PP, PL, LP, LL}, P(PP) = 1/4.'],
  ['Dari 52 kartu bridge, peluang terambil kartu As adalah …', ['1/13', '1/52', '1/4', '4/13'], '1/13', 'P = 4/52 = 1/13 karena ada 4 As.'],
  ['Nilai kuartil atas (Q3) data 2,3,4,5,6,7,8,9 adalah …', ['7,5', '6,5', '7', '8'], '7,5', 'Q3 posisi ¾(n+1) = 6,75 → antara 7 dan 8 → Q3 = 7,25 ≈ 7,5 dengan pembagian data.'],
  ['Frekuensi relatif kejadian muncul angka pada 20 lemparan dadu dengan 9 kali angka adalah …', ['0,45', '0,55', '0,9', '0,2'], '0,45', 'Frekuensi relatif = 9/20 = 0,45 (pendekatan peluang empiris).'],
  ['Dua kejadian saling lepas dengan P(A) = 0,3, P(B) = 0,4. P(A ∪ B) = …', ['0,7', '0,12', '0,1', '0,58'], '0,7', 'Saling lepas: P(A ∪ B) = P(A) + P(B) = 0,3 + 0,4 = 0,7.'],
  ['Banyak diagonal segi delapan adalah …', ['20', '16', '28', '12'], '20', 'Diagonal = n(n−3)/2 = 8(5)/2 = 20 (kaidah pencacahan).'],
  ['Kelas terdiri 12 laki-laki dan 18 perempuan. Peluang terpilih perempuan adalah …', ['0,6', '0,4', '0,5', '0,67'], '0,6', 'P = 18/30 = 0,6 (peluang klasik: n(A)/n(S)).'],
  ['Rata-rata data tabel: nilai 5 muncul 4 kali, 6 muncul 6 kali, 7 muncul 10 kali adalah …', ['6,3', '6', '6,5', '7'], '6,3', 'Mean = (5·4 + 6·6 + 7·10)/20 = (20+36+70)/20 = 6,3.'],
  ['Jika P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,2 maka P(A ∪ B) = …', ['0,7', '0,9', '0,2', '0,3'], '0,7', 'Aturan penjumlahan: P(A ∪ B) = P(A)+P(B)−P(A∩B) = 0,5+0,4−0,2 = 0,7.'],
  ['Banyak fungsi dari A (3 unsur) ke B (4 unsur) adalah …', ['64', '12', '24', '81'], '64', 'Banyak fungsi = 4³ = 64 (kaidah perkalian pada pemetaan).'],
  ['Empat orang berdiskusi bergiliran. Banyak urutan bicara adalah …', ['24', '12', '16', '4'], '24', 'Permutasi siklus? Bukan: susunan 4 orang berderet = 4! = 24.'],
  ['Peluang muncul sisi angka pada satu lemparan koin adalah …', ['1/2', '1/4', '1/3', '1'], '1/2', 'Ruang sampel {A, G}; P(angka) = 1/2.'],
  ['Sebuah kantong berisi 5 kelereng merah dan 3 putih. Dua kelereng diambil sekaligus. Peluang keduanya merah adalah …', ['5/14', '5/28', '3/14', '5/8'], '5/14', 'P = C(5,2)/C(8,2) = 10/28 = 5/14 (kombinasi).'],
  ['Skor kuis: 70, 75, 80, 85, 90. Simpangan baku (ragam diakar) kira-kira …', ['7,07', '5', '8,66', '10'], '7,07', 'Mean = 80. Ragam = (100+25+0+25+100)/5 = 50 → simpangan baku = √50 ≈ 7,07.'],
  ['Peluang suatu kejadian mustahil adalah …', ['0', '1', '0,5', '−1'], '0', 'Kejadian mustahil punya peluang 0; kejadian pasti peluang 1 (0 ≤ P ≤ 1).'],
  ['Banyak cara duduk 5 orang pada 5 kursi berderet jika 2 orang tertentu harus berdekatan adalah …', ['48', '120', '24', '60'], '48', 'Anggap 2 orang satu blok: 4! × 2! = 48.'],
  ['Nilai jangkauan (range) data 12, 7, 15, 9, 20 adalah …', ['13', '8', '20', '15'], '13', 'Range = nilai maksimum − minimum = 20 − 7 = 13.'],
]);

export const chemistryBank: Question[] = bank([
  ['Larutan gula 1 molal mendidih pada suhu … (Kb air = 0,52)', ['100,52 °C', '99,48 °C', '100,26 °C', '101,04 °C'], '100,52 °C', 'Kenaikan titik didih: ΔTb = Kb × m = 0,52 × 1 = 0,52 °C → Tb = 100 + 0,52.'],
  ['Larutan NaCl 0,1 m membeku pada … (Kf air = 1,86; i = 2)', ['−0,372 °C', '−0,186 °C', '−0,093 °C', '−0,744 °C'], '−0,372 °C', 'Penurunan titik beku: ΔTf = i × Kf × m = 2 × 1,86 × 0,1 = 0,372 °C → Tf = −0,372 °C.'],
  ['Tekanan osmotik larutan garam 0,1 M pada 300 K (R = 0,082; i = 2) adalah …', ['4,92 atm', '2,46 atm', '1,23 atm', '9,84 atm'], '4,92 atm', 'π = i × M × R × T = 2 × 0,1 × 0,082 × 300 = 4,92 atm.'],
  ['Zat yang menurunkan tekanan uap jenuh larutan disebut …', ['Zat terlarut nonelektrolit', 'Pelarut murni', 'Koloid', 'Katalis'], 'Zat terlarut nonelektrolit', 'Hukum Raoult: ΔP = P° × X (fraksi mol zat terlarut).'],
  ['Sel volta terdiri atas …', ['Anoda dan katoda', 'Katoda dan anoda', 'Elektroda dan elektrolit', 'Semua benar'], 'Anoda dan katoda', 'Pada sel volta, oksidasi di anoda (−) dan reduksi di katoda (+).'],
  ['Pada sel volta, reaksi oksidasi terjadi di …', ['Anoda', 'Katoda', 'Jembatan garam', 'Ampere'], 'Anoda', 'Anoda = oksidasi (kehilangan elektron), katoda = reduksi.'],
  ['E1 = Zn²⁺/Zn = −0,76 V; E2 = Cu²⁺/Cu = +0,34 V. Potensial sel Zn-Cu adalah …', ['1,10 V', '0,42 V', '−1,10 V', '0,76 V'], '1,10 V', 'E°sel = E°katoda − E°anoda = 0,34 − (−0,76) = 1,10 V.'],
  ['Logam yang paling reaktif dari daftar berikut adalah …', ['Na', 'Cu', 'Ag', 'Au'], 'Na', 'Urutan aktivitas: Na paling atas (paling mudah teroksidasi).'],
  ['Pada elektrolisis lelehan NaCl, di katoda terbentuk …', ['Na', 'Cl₂', 'H₂', 'NaOH'], 'Na', 'Kation Na⁺ menerima elektron (reduksi) di katoda → logam Na.'],
  ['Pada elektrolisis larutan CuSO₄ dengan elektroda karbon, di anoda dihasilkan …', ['O₂', 'Cu', 'H₂', 'SO₂'], 'O₂', 'Air teroksidasi (E° lebih kecil daripada SO₄²⁻): 2H₂O → O₂ + 4H⁺ + 4e⁻.'],
  ['Grup/logam alkali terletak pada golongan …', ['IA', 'IIA', 'VIIA', 'VIII'], 'IA', 'Unsur golongan IA: Li, Na, K, Rb, Cs, Fr (1 elektron valensi).'],
  ['Konfigurasi elektron unsur ₁₇Cl adalah …', ['[Ne] 3s² 3p⁵', '[Ne] 3s² 3p⁴', '[Ar] 3s²', '[Ne] 3s¹'], '[Ne] 3s² 3p⁵', '17 elektron: 1s² 2s² 2p⁶ 3s² 3p⁵ → [Ne] 3s² 3p⁵.'],
  ['Jari-jari atom dalam satu golongan dari atas ke bawah semakin …', ['Besar', 'Kecil', 'Tetap', 'Bergantian'], 'Besar', 'Turun golongan: kulit bertambah → jari-jari atom membesar.'],
  ['Unsur dengan energi ionisasi terbesar adalah …', ['He', 'Ne', 'Ar', 'Kr'], 'He', 'Energi ionisasi naik ke kanan & ke atas; He paling tinggi.'],
  ['Sifat periodik yang naik dari kiri ke kanan dalam satu periode adalah …', ['Elektronegatifan', 'Jari-jari atom', 'Sifat logam', 'Afinitas elektron (menurun)'], 'Elektronegatifan', 'Dari kiri ke kanan, muatan inti efektif naik → elektronegatifan naik.'],
  ['Nama trivial CH₄ adalah …', ['Metana', 'Etana', 'Propana', 'Etena'], 'Metana', 'Alkana pertama: CH₄ = metana.'],
  ['Rumus umum alkana adalah …', ['CnH2n+2', 'CnH2n', 'CnH2n−2', 'CnHn'], 'CnH2n+2', 'Alkana jenuh: CnH2n+2.'],
  ['C5H12 memiliki banyak isomer struktur sebanyak …', ['3', '2', '4', '5'], '3', 'Isomer pentana: n-pentana, isopentana (2-metilbutana), neopentana (2,2-dimetilpropana).'],
  ['Reaksi CH₂=CH₂ + HCl menghasilkan …', ['Kloroetana', 'Etanol', 'Etana', 'Kloroetena'], 'Kloroetana', 'Adisi Markovnikov pada alkena: H ke C1, Cl ke C2 → CH₃CH₂Cl.'],
  ['Bakar lengkap propana (C₃H₈) menghasilkan …', ['CO₂ dan H₂O', 'CO dan H₂', 'C dan H₂O', 'CO₂ dan H₂'], 'CO₂ dan H₂O', 'CnHm + O₂ → CO₂ + H₂O (reaksi pembakaran sempurna).'],
  ['Reaksi substitusi terjadi pada …', ['Alkana', 'Alkena', 'Alkuna', 'Arena (selalu)'], 'Alkana', 'Alkana jenuh → reaksi khasnya substitusi (penggantian H).'],
  ['Monomer PVC adalah …', ['Vinil klorida', 'Stirena', 'Etilena', 'Propilena'], 'Vinil klorida', 'Polivinil klorida (PVC) dibentuk dari monomer vinil klorida (kloroetena).'],
  ['Kfc? Koefisien van’t Hoff faktor i untuk larutan gula C₆H₁₂O₆ adalah …', ['1', '2', '3', '4'], '1', 'Nonelektrolit tidak terionisasi → i = 1.'],
  ['Larutan dengan titik didih paling tinggi adalah …', ['NaCl 0,2 m', 'Gula 0,2 m', 'Urea 0,2 m', 'Glukosa 0,2 m'], 'NaCl 0,2 m', 'ΔTb = i·Kb·m; elektrolit NaCl punya i = 2 → kenaikan terbesar.'],
  ['Alat untuk mengukur potensial sel standar adalah …', ['Voltmeter', 'Amperemeter', 'Ohmmeter', 'Barometer'], 'Voltmeter', 'Bedapotensial sel diukur dengan voltmeter.'],
  ['Pada anoda sel volta terjadi …', ['Penghilangan elektron', 'Penambahan elektron', 'Netralisasi', 'Penguapan'], 'Penghilangan elektron', 'Oksidasi = lepas elektron (LELM).'],
  ['Kegunaan jembatan garam adalah …', ['Menjaga kelistrikan netral', 'Menambah tegangan', 'Mempercepat reaksi', 'Menyimpan ion'], 'Menjaga kelistrikan netral', 'Jembatan garam menjaga netralitas muatan dan menutup rangkaian.'],
  ['Unsur transisi letaknya di …', ['Golongan B', 'Golongan A', 'Golongan 0', 'Periode 1'], 'Golongan B', 'Unsur transisi (blok d) berada di golongan B.'],
  ['Gas mulia stabil karena …', ['Konfigurasi oktet', 'Elektron valensi 2', 'Jari-jari besar', 'Elektronegatifan tinggi'], 'Konfigurasi oktet', 'Kulit valensi penuh (oktet) → sulit bereaksi.'],
  ['CH≡CH merupakan …', ['Alkuna (etuna)', 'Alkena', 'Alkana', 'Aren'], 'Alkuna (etuna)', 'Ikatan rangkap tiga C≡C → golongan alkuna; etuna/asitilena.'],
]);

export const physicsBank: Question[] = bank([
  ['Tiga hambatan 6 Ω dirangkai seri. Hambatan penggantinya adalah …', ['18 Ω', '2 Ω', '6 Ω', '9 Ω'], '18 Ω', 'Seri: R = R₁ + R₂ + R₃ = 6 + 6 + 6 = 18 Ω.'],
  ['Tiga hambatan 6 Ω paralel. Hambatan penggantinya adalah …', ['2 Ω', '18 Ω', '6 Ω', '3 Ω'], '2 Ω', 'Paralel: 1/R = 1/6+1/6+1/6 → R = 6/3 = 2 Ω.'],
  ['Hukum Ohm menyatakan V = …', ['I × R', 'I / R', 'R / I', 'I² × R'], 'I × R', 'V = I·R: tegangan = arus × hambatan.'],
  ['Daya listrik dirumuskan P = …', ['V × I', 'V / I', 'I / V', 'V² × I'], 'V × I', 'P = V·I = I²R = V²/R (watt).'],
  ['Energi listrik 100 W dipakai 10 jam = … kWh', ['1', '10', '100', '0,1'], '1', 'W = P × t = 100 W × 10 jam = 1.000 Wh = 1 kWh.'],
  ['Arus 2 A mengalir 1 menit. Muatan yang lewat adalah …', ['120 C', '2 C', '60 C', '30 C'], '120 C', 'Q = I × t = 2 × 60 = 120 coulomb.'],
  ['Gaya Lorentz pada kawat F = …', ['B × I × L', 'B × I / L', 'B + I + L', 'B × L / I'], 'B × I × L', 'Gaya magnet pada kawat berarus: F = B·I·L·sin θ.'],
  ['Medan magnet sekitar kawat lurus berarus besar B = …', ['μ₀I/2πr', 'μ₀I/2r', 'μ₀I·r', 'μ₀/I'], 'μ₀I/2πr', 'Hukum Biot–Savart untuk kawat lurus panjang: B = μ₀I/(2πr).'],
  ['Induksi elektromagnetik ditemukan oleh …', ['Faraday', 'Ohm', 'Newton', 'Coulomb'], 'Faraday', 'Faraday: perubahan flux magnet menimbulkan GGL induksi (ε = −N ΔΦ/Δt).'],
  ['GGL induksi bertambah besar jika …', ['Flux berubah lebih cepat', 'Flux tetap', 'Jumlah lilitan dikurangi', 'Magnet didiamkan'], 'Flux berubah lebih cepat', 'Hukum Faraday: ε = −N ΔΦ/Δt; ΔΦ/Δt besar → GGL besar.'],
  ['Persamaan gelombang harmonik: y = A sin(ωt − kx). ω disebut …', ['Frekuensi sudut', 'Bilangan gelombang', 'Amplitudo', 'Cepat rambat'], 'Frekuensi sudut', 'ω = 2πf (rad/s).'],
  ['Jarak yang ditempuh gelombang dalam satu periode disebut …', ['Panjang gelombang', 'Frekuensi', 'Amplitudo', 'Periode'], 'Panjang gelombang', 'λ = v × T; satu panjang gelombang dalam satu periode.'],
  ['Cahaya termasuk gelombang …', ['Elektromagnet', 'Mekanik', 'Longitudinal', 'Tidak termasuk gelombang'], 'Elektromagnet', 'Cahaya = gelombang elektromagnetik transversal, tak butuh medium.'],
  ['Bunyi tidak bisa merambat melalui …', ['Ruang hampa', 'Udara', 'Air', 'Besi'], 'Ruang hampa', 'Bunyi gelombang mekanik longitudinal; butuh medium elastis.'],
  ['Cepat rambat gelombang v = …', ['λ × f', 'λ / f', 'f / λ', 'λ + f'], 'λ × f', 'v = λ·f (m/s).'],
  ['Ciri gelombang transversal adalah …', ['Getar tegak lurus rambat', 'Getar searah rambat', 'Butuh medium gas', 'Tidak punya polarisasi'], 'Getar tegak lurus rambat', 'Contoh: cahaya; getar ⊥ arah rambat.'],
  ['Pada resonansi, frekuensi sumber … frekuensi benda.', ['Sama dengan', 'Lebih besar dari', 'Lebih kecil dari', 'Berbeda jauh dari'], 'Sama dengan', 'Resonansi: f sumber = f alami benda → amplitudo maksimum.'],
  ['Efek foto listrik membuktikan sifat cahaya sebagai …', ['Partikel', 'Gelombang', 'Interferensi', 'Difraksi'], 'Partikel', 'Foton menumbuk elektron → energinya E = h·f (sifat partikel).'],
  ['Energi foton dirumuskan E = …', ['h × f', 'h / f', 'f / h', 'h × c'], 'h × f', 'E = h·f = hc/λ (h tetapan Planck 6,6×10⁻³⁴ Js).'],
  ['Menurut Einstein, massa dan energi terkait lewat …', ['E = mc²', 'E = mv', 'E = ½mv²', 'E = mgh'], 'E = mc²', 'Relativitas: energi diam = massa × kuadrat cepat cahaya.'],
  ['Radioaktif peluruhan beta menghasilkan partikel …', ['Elektron', 'Helium', 'Positron', 'Neutron'], 'Elektron', 'β⁻ = elektron (n → p + e⁻ + antineutrino).'],
  ['Waktu yang dibutuhkan inti meluruh setengahnya disebut …', ['Waktu paruh', 'Konstanta waktu', 'Periode', 'Umur rata-rata'], 'Waktu paruh', 'T½: N = N₀(½)^(t/T½).'],
  ['Zat radioaktif T½ = 4 hari. Setelah 12 hari tersisa …', ['1/8', '1/4', '1/16', '1/2'], '1/8', '12/4 = 3 paruh → (½)³ = 1/8.'],
  ['Transistor pada rangkaian elektronika berfungsi sebagai …', ['Penguat arus', 'Penyearah', 'Penyimpan energi', 'Penurun tegangan'], 'Penguat arus', 'Transistor (NPN/PNP) memperkuat arus/sinyal.'],
  ['Dioda berfungsi sebagai …', ['Penyearah arus', 'Penguat', 'Sumber tegangan', 'Penyimpan muatan'], 'Penyearah arus', 'Dioda mengalirkan arus satu arah → penyearah (rectifier).'],
  ['Rangkaian LC beresonansi pada frekuensi f = …', ['1/(2π√(LC))', '2π√(LC)', '√(LC)/2π', 'LC/2π'], '1/(2π√(LC))', 'Frekuensi resonansi rangkaian LC.'],
  ['Hambatan dalam GGL ε dan arus I dengan r internal: V = …', ['ε − I·r', 'ε + I·r', 'ε × r', 'I·r − ε'], 'ε − I·r', 'Tegangan jepit: V = ε − I·r.'],
  ['Kumparan dengan GGL induksi ε = −L(ΔI/Δt); L disebut …', ['Induktansi diri', 'Kapasitansi', 'Resistansi', 'Konduktansi'], 'Induktansi diri', 'L (henry) menyatakan besar GGL balik per laju perubahan arus.'],
  ['Kaca bergesek wol menghasilkan muatan …', ['Positif', 'Negatif', 'Netral', 'Ganda'], 'Positif', 'Elektron pindah ke wol → kaca kelebihan muatan positif.'],
  ['Medan listrik titik muatan E = …', ['kQ/r²', 'kQ/r', 'kQ·r²', 'k/r²'], 'kQ/r²', 'Hukum Coulomb/medan listrik: E = kQ/r² (N/C).'],
]);

export function subjectBank(subject: SubjectKey): Question[] {
  switch (subject) {
    case 'Matematika': return mathBank;
    case 'Bahasa Jawa': return javaBank;
    case 'Bahasa Inggris': return englishBank;
    case 'Kimia': return chemistryBank;
    case 'Fisika': return physicsBank;
  }
}

export function shuffleOptions(questions: Question[]): Question[] {
  return questions.map(({ question, options, answer, explanation }) => {
    const shuffled = [...options].sort(() => Math.random() - 0.5);
    return { question, options: shuffled, answer, explanation };
  });
}
