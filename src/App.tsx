import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Atom, BarChart3, BookOpen, Brain, Camera, Check, ChevronRight, CircleHelp,
  FileText, FlaskConical, Flame, Globe2, GraduationCap, Languages, LayoutDashboard, LogOut, Menu,
  Moon, Paperclip, Sparkles, Trophy, X, Zap
} from 'lucide-react';
import { supabase, supabaseConfigMissing } from '@/lib/supabase';
import { type LookupResult } from '@/lib/smartTools';
import { javaBank, englishBank, shuffleOptions, subjectBank, type SubjectKey } from '@/lib/questionBanks';
import { subjectChapters } from '@/lib/subjectMaterial';

type Subject = SubjectKey;
type View = 'dashboard' | 'practice' | 'translate' | 'ai' | 'material' | 'progress';
type Question = { question: string; options: string[]; answer: string; explanation: string };
type Profile = { id: string; display_name: string; full_name: string; total_xp: number; streak_days: number; level: number; created_at: string };
type Attachment = { id: string; type: 'image' | 'file'; name: string; data: string };
type ChatEntry = { role: 'user' | 'buddy'; text: string; image?: string; fileName?: string };

const subjects: Subject[] = ['Matematika', 'Bahasa Jawa', 'Bahasa Inggris', 'Kimia', 'Fisika'];
const subjectIcons: Record<Subject, typeof Brain> = { Matematika: Brain, 'Bahasa Jawa': Languages, 'Bahasa Inggris': Globe2, Kimia: FlaskConical, Fisika: Atom };
const subjectColors: Record<Subject, string> = { Matematika: 'lime', 'Bahasa Jawa': 'cyan', 'Bahasa Inggris': 'orange', Kimia: 'rose', Fisika: 'amber' };
const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;

function App() {
  const [session, setSession] = useState<{ user: { id: string; email?: string } } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>('dashboard');
  const [mobileNav, setMobileNav] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [authError, setAuthError] = useState('');
  const [authMessage, setAuthMessage] = useState('');

  useEffect(() => {
    if (supabaseConfigMissing) { setLoading(false); return; }
    let mounted = true;
    supabase.auth.getSession()
      .then(({ data }) => {
        if (mounted) { setSession(data.session ? { user: { id: data.session.user.id, email: data.session.user.email } } : null); }
      })
      .catch(() => { if (mounted) setAuthError('Tidak dapat menghubungi server. Periksa koneksi internetmu lalu muat ulang halaman.'); })
      .finally(() => { if (mounted) setLoading(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      (async () => {
        if (!mounted) return;
        if (event === 'PASSWORD_RECOVERY') setAuthMode('reset');
        setSession(nextSession ? { user: { id: nextSession.user.id, email: nextSession.user.email } } : null);
      })();
    });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, []);

  const loadProfile = useCallback(async (userId: string) => {
    if (supabaseConfigMissing) return;
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (data) {
      const profileData = data as Profile;
      setProfile({ ...profileData, display_name: profileData.full_name || profileData.display_name });
    } else {
      const fallbackName = session?.user.email?.split('@')[0] ?? 'Learner';
      const { data: created } = await supabase.from('profiles').insert({ id: userId, display_name: fallbackName, full_name: fallbackName }).select().maybeSingle();
      if (created) {
        const profileData = created as Profile;
        setProfile({ ...profileData, display_name: profileData.full_name || profileData.display_name });
      }
    }
  }, [session?.user.email]);

  useEffect(() => { if (session) loadProfile(session.user.id); else setProfile(null); }, [session, loadProfile]);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAuthError(''); setAuthMessage('');
    if (supabaseConfigMissing) { setAuthError('Server belum terhubung. Tunggu sebentar lalu coba lagi.'); return; }
    const form = new FormData(event.currentTarget); const email = String(form.get('email')); const password = String(form.get('password')); const name = String(form.get('name') ?? '');
    if (authMode === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
      if (error) setAuthError('Email reset password gagal dikirim. Periksa alamat emailmu.');
      else setAuthMessage('Link reset password sudah dikirim. Periksa inbox emailmu.');
      return;
    }
    const result = authMode === 'login' ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password, options: { data: { full_name: name, display_name: name } } });
    if (result.error) setAuthError(result.error.message.includes('Invalid') ? 'Email atau kata sandi belum benar.' : result.error.message);
    else if (authMode === 'signup' && result.data.user) {
      const { error } = await supabase.from('profiles').upsert({ id: result.data.user.id, display_name: name || 'Learner', full_name: name || 'Learner' });
      if (error) setAuthError('Akun dibuat, tetapi profil belum tersimpan. Silakan masuk kembali.');
    }
  }

  async function handlePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAuthError('');
    const form = new FormData(event.currentTarget); const password = String(form.get('password')); const confirmation = String(form.get('confirmation'));
    if (password !== confirmation) { setAuthError('Konfirmasi password belum sama.'); return; }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { setAuthError('Password belum berhasil diubah. Gunakan link terbaru dari email.'); return; }
    await supabase.auth.signOut(); setAuthMode('login'); setAuthMessage('Password berhasil diubah. Silakan login dengan password baru.');
  }

  if (loading) return <div className="loading-screen"><div className="brand-mark"><GraduationCap size={28} /></div><span>Menyiapkan ruang belajar...</span></div>;
  if (authMode === 'reset') return <PasswordResetScreen error={authError} onSubmit={handlePasswordReset} />;
  if (!session) return <AuthScreen mode={authMode === 'signup' ? 'signup' : authMode === 'forgot' ? 'forgot' : 'login'} setMode={setAuthMode} error={authError} message={authMessage} onSubmit={handleAuth} />;
  if (!profile) return <div className="loading-screen"><Sparkles className="spin" /><span>Membuat profil belajar...</span></div>;

  const navigate = (next: View) => { setView(next); setMobileNav(false); };
  const viewLabels: Record<View, string> = { dashboard: 'Dashboard', practice: 'Latihan', translate: 'Penerjemah', ai: 'AI Buddy', material: 'Materi', progress: 'Progress' };
  return <div className="app-shell">
    <aside className={mobileNav ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={22} /></div><div><strong>STUDY</strong><strong>BUDDY</strong></div></div>
      <div className="sidebar-label">RUANG BELAJAR</div>
      <nav>{([['dashboard', 'Dashboard', LayoutDashboard], ['practice', 'Latihan', Brain], ['material', 'Materi', BookOpen], ['translate', 'Penerjemah', Languages], ['ai', 'AI Buddy', Sparkles], ['progress', 'Progress', BarChart3]] as const).map(([key, label, Icon]) => <button key={key} className={view === key ? 'nav-item active' : 'nav-item'} onClick={() => navigate(key)}><Icon size={19} /><span>{label}</span>{view === key && <ChevronRight size={16} className="nav-chevron" />}</button>)}</nav>
      <div className="sidebar-bottom"><div className="streak-card"><div className="streak-icon"><Flame size={18} /></div><div><b>{profile.streak_days} hari</b><small>streak belajar</small></div></div><button className="signout" onClick={() => supabase.auth.signOut()}><LogOut size={17} /> Keluar</button></div>
    </aside>
    {mobileNav && <button className="mobile-overlay" aria-label="Tutup menu" onClick={() => setMobileNav(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="menu-btn" onClick={() => setMobileNav(true)}><Menu size={21} /></button><div className="breadcrumbs"><span>Study Buddy</span><ChevronRight size={14} /><b>{viewLabels[view]}</b></div><div className="top-profile"><div className="xp-pill"><Zap size={15} fill="currentColor" /> {profile.total_xp} XP</div><div className="avatar">{profile.display_name.charAt(0).toUpperCase()}</div><div className="profile-name"><b>{profile.display_name}</b><small>Level {profile.level} · {profile.level >= 7 ? 'Juara' : 'Pemula'} Belajar</small></div></div></header>
      <div className="content">{view === 'dashboard' && <Dashboard profile={profile} navigate={navigate} />}{view === 'practice' && <Practice profile={profile} onComplete={loadProfile} />}{view === 'material' && <MaterialPage />}{view === 'translate' && <Translator />}{view === 'ai' && <AIBuddy />}{view === 'progress' && <Progress profile={profile} />}</div>
    </main>
  </div>;
}

function AuthScreen({ mode, setMode, error, message, onSubmit }: { mode: 'login' | 'signup' | 'forgot'; setMode: (mode: 'login' | 'signup' | 'forgot') => void; error: string; message: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const isForgot = mode === 'forgot';
  return <div className="auth-screen"><div className="auth-art"><div className="orb orb-one" /><div className="orb orb-two" /><div className="auth-brand"><div className="brand-mark"><GraduationCap size={30} /></div><span>STUDY<br /><b>BUDDY</b></span></div><div className="auth-copy"><span className="eyebrow"><Sparkles size={14} /> BELAJAR JADI SERU</span><h1>Naik level,<br /><em>bareng Buddy.</em></h1><p>Ruang belajar personal dengan tantangan kecil yang bikin kamu makin jago setiap hari.</p><div className="mini-stats"><span><b>150</b><small>soal siap</small></span><span><b>5</b><small>pelajaran</small></span><span><b>∞</b><small>rasa ingin tahu</small></span></div></div></div><div className="auth-panel"><div className="auth-panel-inner"><div className="mobile-brand"><div className="brand-mark"><GraduationCap size={22} /></div><b>STUDY BUDDY</b></div><span className="eyebrow">{isForgot ? 'PULIHKAN AKUN' : mode === 'login' ? 'SELAMAT DATANG KEMBALI' : 'MULAI PETUALANGANMU'}</span><h2>{isForgot ? 'Lupa password?' : mode === 'login' ? 'Masuk ke ruangmu.' : 'Buat akun belajar.'}</h2><p className="muted">{isForgot ? 'Kami akan mengirim link untuk membuat password baru.' : mode === 'login' ? 'Lanjutkan streak dan capai targetmu.' : 'Simpan progress dan raih XP pertamamu.'}</p><form onSubmit={onSubmit}>{mode === 'signup' && <label>Nama lengkap<input name="name" placeholder="Misalnya: Alya Putri" required /></label>}<label>Email<input name="email" type="email" placeholder="nama@email.com" required /></label>{!isForgot && <label>Kata sandi<input name="password" type="password" placeholder="Minimal 6 karakter" minLength={6} required /></label>}{error && <div className="form-error"><CircleHelp size={15} />{error}</div>}{message && <div className="form-success"><Check size={15} />{message}</div>}<button className="primary-btn wide" type="submit">{isForgot ? 'Kirim link reset' : mode === 'login' ? 'Masuk ke Study Buddy' : 'Buat akun gratis'}<ArrowRight size={17} /></button></form>{mode === 'login' && <button className="forgot-link" onClick={() => { setMode('forgot'); }}>Lupa password?</button>}<div className="auth-switch">{isForgot ? 'Ingat password?' : mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}<button onClick={() => setMode(isForgot || mode === 'signup' ? 'login' : 'signup')}>{isForgot || mode === 'signup' ? 'Masuk di sini' : 'Daftar sekarang'}</button></div></div></div></div>;
}

function PasswordResetScreen({ error, onSubmit }: { error: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <div className="auth-screen"><div className="auth-art"><div className="orb orb-one" /><div className="orb orb-two" /><div className="auth-brand"><div className="brand-mark"><GraduationCap size={30} /></div><span>STUDY<br /><b>BUDDY</b></span></div><div className="auth-copy"><span className="eyebrow"><Sparkles size={14} /> AKUNMU TETAP AMAN</span><h1>Password baru,<br /><em>semangat baru.</em></h1><p>Buat password baru yang mudah kamu ingat dan hanya kamu yang tahu.</p></div></div><div className="auth-panel"><div className="auth-panel-inner"><div className="mobile-brand"><div className="brand-mark"><GraduationCap size={22} /></div><b>STUDY BUDDY</b></div><span className="eyebrow">RESET PASSWORD</span><h2>Buat password baru.</h2><p className="muted">Gunakan minimal 6 karakter untuk mengamankan akunmu.</p><form onSubmit={onSubmit}><label>Password baru<input name="password" type="password" placeholder="Minimal 6 karakter" minLength={6} required /></label><label>Konfirmasi password<input name="confirmation" type="password" placeholder="Ulangi password baru" minLength={6} required /></label>{error && <div className="form-error"><CircleHelp size={15} />{error}</div>}<button className="primary-btn wide" type="submit">Simpan password <Check size={17} /></button></form></div></div></div>;
}

function Dashboard({ profile, navigate }: { profile: Profile; navigate: (view: View) => void }) {
  return <div className="dashboard"><div className="welcome-row"><div><span className="eyebrow">RABU, 2 NOVEMBER 2026</span><h1>Halo, {profile.display_name} <span className="wave">✦</span></h1><p className="muted">Siap menaklukkan tantangan hari ini?</p></div><button className="primary-btn" onClick={() => navigate('practice')}>Mulai latihan <ArrowRight size={17} /></button></div><div className="hero-card"><div className="hero-glow" /><div className="hero-content"><span className="eyebrow green">REKOMENDASI HARI INI</span><h2>Uji logikamu,<br /><span>raih XP lebih banyak.</span></h2><p>Selesaikan 10 soal acak dan buktikan kamu juara di papan skor.</p><button className="ghost-btn" onClick={() => navigate('practice')}>Lanjutkan latihan <ArrowRight size={16} /></button></div><div className="hero-icon"><Brain size={74} strokeWidth={1.4} /></div><div className="hero-level"><small>LEVEL SAAT INI</small><b>{profile.level}</b><span>/{profile.level + 3}</span><div className="tiny-progress"><i style={{ width: `${Math.min(100, (profile.total_xp % 1000) / 10)}%` }} /></div></div></div><div className="section-heading"><div><h3>Jelajahi pelajaran</h3><p className="muted">Pilih misi yang ingin kamu taklukkan.</p></div><button className="text-btn" onClick={() => navigate('practice')}>Lihat semua <ArrowRight size={15} /></button></div><div className="subject-grid">{subjects.map((subject) => { const Icon = subjectIcons[subject]; return <button className={`subject-card ${subjectColors[subject]}`} key={subject} onClick={() => navigate('practice')}><div className="subject-icon"><Icon size={22} /></div><div><b>{subject}</b><small>{subjectBank(subject).length} soal tersedia</small></div><ChevronRight size={18} className="card-arrow" /></button>; })}</div><div className="dashboard-lower"><div className="tip-card"><div className="tip-icon"><Sparkles size={20} /></div><div><span className="eyebrow">TIP DARI BUDDY</span><p>Salah menjawab? Buddy menjelaskan rumus dan teorinya langsung di pembahasan.</p></div></div><Leaderboard /></div></div>;
}

function Leaderboard() { return <div className="leaderboard"><div className="section-heading compact"><h3>Papan peringkat</h3><Trophy size={19} /></div><div className="leader"><span className="rank gold">1</span><div className="leader-avatar">A</div><div><b>Alya P.</b><small>1.240 XP</small></div><span className="you-tag">TOP</span></div><div className="leader"><span className="rank">2</span><div className="leader-avatar cyan-avatar">B</div><div><b>Budi R.</b><small>980 XP</small></div></div><div className="leader"><span className="rank">3</span><div className="leader-avatar orange-avatar">R</div><div><b>Rani K.</b><small>930 XP</small></div></div></div>; }

function Practice({ profile, onComplete }: { profile: Profile; onComplete: (id: string) => Promise<void> }) {
  const [subject, setSubject] = useState<Subject>('Matematika');
  const [started, setStarted] = useState(false); const [questions, setQuestions] = useState<Question[]>([]); const [index, setIndex] = useState(0); const [selected, setSelected] = useState(''); const [score, setScore] = useState(0); const [finished, setFinished] = useState(false); const [saving, setSaving] = useState(false);
  const start = () => { const bank = subjectBank(subject); const shuffled = shuffleOptions([...bank]).sort(() => Math.random() - 0.5).slice(0, 10); setQuestions(shuffled); setIndex(0); setSelected(''); setScore(0); setFinished(false); setStarted(true); };

  const finishFlow = async (finalScore: number) => {
    setSaving(true);
    try {
      await supabase.from('practice_attempts').insert({ subject, score: finalScore, correct_answers: finalScore / 10, total_questions: questions.length });
      const nextXp = profile.total_xp + finalScore;
      await supabase.from('profiles').update({ total_xp: nextXp, level: Math.floor(nextXp / 100) + 1, updated_at: new Date().toISOString() }).eq('id', profile.id);
      await onComplete(profile.id);
    } finally {
      setSaving(false);
      setFinished(true);
    }
  };

  const goNext = () => {
    if (index === questions.length - 1) void finishFlow(score);
    else { setIndex(index + 1); setSelected(''); }
  };

  const choose = (option: string) => {
    if (selected || !questions[index]) return;
    setSelected(option);
    const isCorrect = option === questions[index].answer;
    if (isCorrect) {
      const newScore = score + 10;
      setScore(newScore);
      if (index === questions.length - 1) setTimeout(() => void finishFlow(newScore), 700);
      else setTimeout(() => { setIndex(index + 1); setSelected(''); }, 700);
    }
  };

  if (!started || finished) return <div className="practice-home"><div className="page-heading"><div><span className="eyebrow">ARENA LATIHAN</span><h1>{finished ? 'Misi selesai!' : 'Pilih arena tantangan.'}</h1><p className="muted">{finished ? `Kamu mendapatkan ${score} XP dari 10 soal.` : '30 soal per pelajaran, 10 soal acak setiap misi. Jawaban salah langsung dibahas.'}</p></div>{finished && <div className="result-badge"><Trophy size={24} /><b>+{score} XP</b></div>}</div>{finished ? <div className="finish-card"><div className="finish-icon"><Check size={35} /></div><h2>{score >= 80 ? 'Luar biasa, kamu jago!' : 'Misi ditaklukkan!'}</h2><p className="muted">Jawaban benar: {score / 10} dari 10. Teruskan streak-mu dan coba arena lain.</p><button className="primary-btn" onClick={() => { setFinished(false); setStarted(false); }}>Main lagi <ArrowRight size={17} /></button></div> : <><div className="practice-subjects">{subjects.map((item) => { const Icon = subjectIcons[item]; return <button key={item} className={subject === item ? `practice-subject selected ${subjectColors[item]}` : 'practice-subject'} onClick={() => setSubject(item)}><div className="subject-icon"><Icon size={25} /></div><div><b>{item}</b><small>{subjectBank(item).length} bank soal · +10 XP</small></div><div className="radio">{subject === item && <Check size={13} />}</div></button>; })}</div><button className="primary-btn start-btn" onClick={start}>Mulai 10 soal acak <Zap size={17} fill="currentColor" /></button></>}</div>;
  const current = questions[index]; return <div className="quiz-layout"><div className="quiz-main"><div className="quiz-top"><button className="back-btn" onClick={() => setStarted(false)}><X size={18} /> Keluar</button><div className="quiz-xp"><Zap size={15} fill="currentColor" /> {score} XP</div></div><div className="quiz-title"><div><span className="eyebrow">LATIHAN {subject.toUpperCase()}</span><h2>Soal {index + 1} <span>dari {questions.length}</span></h2></div><span className="percent">{Math.round(((index + 1) / questions.length) * 100)}%</span></div><div className="progress-track"><i style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div><div className="question-card"><div className="question-number">0{index + 1}</div><h1>{current.question}</h1><p>Pilih jawaban yang paling tepat.</p></div><div className="answers">{current.options.map((option, optionIndex) => { const letter = String.fromCharCode(65 + optionIndex); const state = selected ? (option === current.answer ? 'correct' : option === selected ? 'wrong' : '') : ''; return <button key={option} className={`answer ${state}`} onClick={() => choose(option)}><span className="answer-letter">{letter}</span><b>{option}</b>{state === 'correct' && <Check size={20} />}{state === 'wrong' && <X size={20} />}</button>; })}</div>{selected && selected !== current.answer && <div className="explain-card"><div className="explain-head"><BookOpen size={16} /> Pembahasan Buddy · rumus &amp; teori</div><p>{current.explanation}</p><button className="primary-btn wide" onClick={goNext}>{index === questions.length - 1 ? 'Selesai & simpan hasil' : 'Lanjut soal berikutnya'} <ArrowRight size={17} /></button></div>}<div className="quiz-footer"><span><CircleHelp size={15} /> Salah dijawab? Baca pembahasannya dulu.</span><span>{saving ? 'Menyimpan hasil...' : 'Setiap jawaban benar = +10 XP'}</span></div></div><aside className="quiz-side"><Leaderboard /><div className="side-tip"><Sparkles size={18} /><b>Butuh bantuan?</b><p>Tanya AI Buddy untuk penjelasan konsep sebelum menjawab.</p></div></aside></div>;
}

function MaterialPage() {
  const [subject, setSubject] = useState<Subject>('Matematika');
  const chapters = subjectChapters[subject];
  return <div className="tool-page"><div className="page-heading"><div><span className="eyebrow">RANGKUMAN RUMUS &amp; TEORI</span><h1>Materi ringkas per bab.</h1><p className="muted">Baca cepat sebelum latihan. Semua rumus inti sudah dirangkum Buddy.</p></div><div className="tool-icon lime"><BookOpen size={25} /></div></div><div className="language-tabs">{subjects.map((item) => <button key={item} className={subject === item ? 'active' : ''} onClick={() => setSubject(item)}>{item}</button>)}</div><div className="material-list">{chapters.map((chapter) => <div className="chapter-card" key={chapter.title}><div className="chapter-head"><BookOpen size={17} /><b>{chapter.title}</b></div><ul className="formula-list">{chapter.formulas.map((formula) => <li key={formula}>{formula}</li>)}</ul></div>)}</div></div>;
}

function Translator() {
  const [language, setLanguage] = useState<'Jawa' | 'Inggris'>('Jawa');
  const [text, setText] = useState('');
  const [result, setResult] = useState<LookupResult | null>(null);
  const [translateError, setTranslateError] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const data = language === 'Jawa' ? javaBank : englishBank;

  const translate = async () => {
    const sourceText = text.trim();
    setTranslateError('');
    setResult(null);
    if (!sourceText) {
      setTranslateError('Tulis kalimat terlebih dahulu.');
      return;
    }

    setIsTranslating(true);
    try {
      const { data: response, error } = await supabase.functions.invoke('ai-buddy', {
        body: { mode: 'translate', sourceText, targetLanguage: language },
      });
      const translatedText = response && typeof response.reply === 'string' ? response.reply.trim() : '';
      if (error || !translatedText) {
        setTranslateError(error ? 'Penerjemah sedang mengalami gangguan. Coba lagi sebentar.' : 'Terjemahan kosong. Coba gunakan kalimat lain.');
      } else {
        setResult({ text: translatedText, confidence: 'exact', missed: [], note: 'Diterjemahkan oleh Gemini' });
      }
    } catch {
      setTranslateError('Koneksi penerjemah bermasalah. Periksa internet lalu coba lagi.');
    } finally {
      setIsTranslating(false);
    }
  };

  const changeLanguage = (nextLanguage: 'Jawa' | 'Inggris') => {
    setLanguage(nextLanguage);
    setResult(null);
    setTranslateError('');
    setText('');
  };

  return <div className="tool-page"><div className="page-heading"><div><span className="eyebrow">PENERJEMAH CERDAS</span><h1>Temukan kata yang tepat.</h1><p className="muted">Terjemahkan kalimat utuh dengan pilihan kata yang lebih alami.</p></div><div className="tool-icon cyan"><Languages size={25} /></div></div><div className="language-tabs"><button className={language === 'Jawa' ? 'active' : ''} disabled={isTranslating} onClick={() => changeLanguage('Jawa')}>Bahasa Jawa</button><button className={language === 'Inggris' ? 'active' : ''} disabled={isTranslating} onClick={() => changeLanguage('Inggris')}>Bahasa Inggris</button></div><div className="translator-grid"><div className="translate-box"><div className="box-label"><span>Bahasa Indonesia</span><small>Masukkan kalimat</small></div><textarea value={text} maxLength={500} onChange={e => { setText(e.target.value); setResult(null); setTranslateError(''); }} placeholder="Contoh: Saya sedang belajar" /><div className="box-bottom"><span>{text.length}/500</span><button className="small-action" aria-label="Hapus teks" onClick={() => { setText(''); setResult(null); setTranslateError(''); }}><X size={15} /></button></div></div><div className="translate-arrow"><ArrowRight size={19} /></div><div className="translate-box result-box"><div className="box-label"><span>{language === 'Jawa' ? 'Bahasa Jawa' : 'English'}</span><small>{isTranslating ? 'Sedang menerjemahkan...' : result?.note || 'Hasil terjemahan'}</small></div><div className="result-text">{isTranslating ? <span className="placeholder">Buddy sedang memilih kata yang paling alami...</span> : translateError ? <span className="translate-error-text">{translateError}</span> : result?.text || <span className="placeholder">Hasil terjemahan akan muncul di sini</span>}</div>{result?.text && <div className="box-bottom"><span><Check size={14} /> Terjemahan siap digunakan</span></div>}</div></div><button className="primary-btn translate-btn" disabled={isTranslating} onClick={() => void translate()}><Sparkles size={17} /> {isTranslating ? 'Menerjemahkan...' : 'Terjemahkan sekarang'}</button>{!result && !translateError && <div className="phrase-chips"><span>Coba cepat:</span>{data.slice(0, 4).map(item => <button key={item.source} onClick={() => { setText(item.source); setResult(null); setTranslateError(''); }}>{item.source}</button>)}</div>}</div>;
}

function AIBuddy() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [attachError, setAttachError] = useState('');
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addAttachment = (fileList: FileList | null) => {
    const file = fileList?.[0];
    setAttachError('');
    if (!file) return;
    if (file.size > MAX_ATTACHMENT_BYTES) { setAttachError('Ukuran berkas maksimal 4 MB.'); return; }
    if (attachments.length >= 2) { setAttachError('Maksimal 2 lampiran per pertanyaan.'); return; }
    const isImage = file.type.startsWith('image/');
    const isAllowedDoc = ['application/pdf', 'text/plain'].includes(file.type);
    if (!isImage && !isAllowedDoc) { setAttachError('Gunakan foto (JPG/PNG), PDF, atau TXT.'); return; }
    const reader = new FileReader();
    reader.onerror = () => setAttachError('Berkas gagal dibaca. Coba ulangi.');
    reader.onload = () => {
      const data = typeof reader.result === 'string' ? reader.result : '';
      if (!data) { setAttachError('Berkas gagal dibaca. Coba ulangi.'); return; }
      setAttachments((prev) => [...prev, { id: crypto.randomUUID(), type: isImage ? 'image' : 'file', name: file.name, data }]);
    };
    reader.readAsDataURL(file);
  };

  const ask = async () => {
    const question = prompt.trim();
    if ((!question && attachments.length === 0) || isSending) return;
    const firstImage = attachments.find((item) => item.type === 'image');
    const firstFile = attachments.find((item) => item.type === 'file');
    const sentMessage: ChatEntry = { role: 'user', text: question || 'Tolong baca dan jelaskan soal ini beserta langkah pengerjaannya.', image: firstImage?.data, fileName: firstFile?.name };
    setMessages((prev) => [...prev, sentMessage].slice(-10));
    setPrompt('');
    setAttachments([]);
    setIsSending(true);

    const { data, error } = await supabase.functions.invoke('ai-buddy', {
      body: {
        message: sentMessage.text,
        history: messages.slice(-6).map(({ role, text }) => ({ role, text })),
        attachments: attachments.map(({ type, name, data }) => ({ type, name, data })),
      },
    });
    const reply = data && typeof data.reply === 'string' ? data.reply : '';
    const errorMessage = error ? 'Buddy belum bisa membaca lampiran itu. Coba lagi atau kirim foto yang lebih jelas.' : 'Buddy menerima jawaban kosong. Coba tulis pertanyaan lain.';
    setMessages((prev) => [...prev, { role: 'buddy', text: reply || errorMessage }].slice(-10));
    setIsSending(false);
  };

  return <div className="ai-page"><div className="page-heading"><div><span className="eyebrow">TEMAN BELAJAR 24/7</span><h1>Hai, aku AI Buddy.</h1><p className="muted">Tanya apa saja, atau kirim foto dan file soal untuk dibahas.</p></div><div className="tool-icon lime"><Sparkles size={25} /></div></div><div className="ai-panel"><div className="ai-panel-head"><div className="ai-avatar"><Sparkles size={23} /></div><div><b>Buddy siap membantu</b><small>Jawaban singkat, jelas, dan mudah dipahami</small></div><span className="online-dot">Online</span></div><div className="chat-area"><div className="buddy-message"><div className="tiny-avatar"><Sparkles size={13} /></div><p>Halo! Tanya apa saja, atau tekan ikon kamera untuk memotret soal. Bisa juga unggah PDF soal latihanmu.</p></div>{messages.map((entry, index) => entry.role === 'user'
    ? <div key={index} className="user-message"><div><p>{entry.text}</p>{entry.image && <img className="chat-image" src={entry.image} alt="Soal yang dikirim" />}{entry.fileName && <span className="file-chip"><FileText size={13} /> {entry.fileName}</span>}</div></div>
    : <div key={index} className="buddy-message"><div className="tiny-avatar"><Sparkles size={13} /></div><p>{entry.text}</p></div>)}</div>{attachments.length > 0 && <div className="attach-previews">{attachments.map((item) => <div className="attach-chip" key={item.id}>{item.type === 'image' ? <img src={item.data} alt={item.name} /> : <FileText size={15} />}<small>{item.name}</small><button aria-label="Hapus lampiran" onClick={() => setAttachments((prev) => prev.filter((a) => a.id !== item.id))}><X size={13} /></button></div>)}</div>}{attachError && <div className="attach-error">{attachError}</div>}<div className="suggestions"><button onClick={() => setPrompt('Jelaskan bedanya permutasi dan kombinasi')}><Brain size={14} /> Permutasi vs kombinasi</button><button onClick={() => setPrompt('Jelaskan rumus sifat koligatif larutan')}><FlaskConical size={14} /> Koligatif larutan</button><button onClick={() => setPrompt('Jelaskan hukum Faraday tentang induksi elektromagnetik')}><Atom size={14} /> Hukum Faraday</button><button onClick={() => setPrompt('Apa bedanya Ngoko dan Kromo?')}><Globe2 size={14} /> Bedanya Ngoko &amp; Kromo</button></div><div className="ai-input"><input type="file" accept="image/*" capture="environment" hidden ref={cameraInputRef} onChange={(e) => { addAttachment(e.target.files); e.target.value = ''; }} /><input type="file" accept="image/*,.pdf,.txt" hidden ref={fileInputRef} onChange={(e) => { addAttachment(e.target.files); e.target.value = ''; }} /><button className="attach-btn" aria-label="Ambil foto soal dengan kamera" disabled={isSending} onClick={() => cameraInputRef.current?.click()}><Camera size={17} /></button><button className="attach-btn" aria-label="Unggah file soal" disabled={isSending} onClick={() => fileInputRef.current?.click()}><Paperclip size={17} /></button><input value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => e.key === 'Enter' && void ask()} placeholder={isSending ? 'Buddy sedang berpikir...' : 'Tulis pertanyaan, atau lampirkan soal...'} disabled={isSending} /><button className="send-btn" onClick={() => void ask()} disabled={isSending} aria-label="Kirim pertanyaan"><ArrowRight size={18} /></button></div></div></div>;
}

function Progress({ profile }: { profile: Profile }) { const levelProgress = profile.total_xp % 1000; return <div className="progress-page"><div className="page-heading"><div><span className="eyebrow">PERJALANANMU</span><h1>Progress belajar.</h1><p className="muted">Sedikit demi sedikit, jadi hebat setiap hari.</p></div><div className="level-badge"><Trophy size={20} /><span>LEVEL {profile.level}</span></div></div><div className="stats-grid"><div className="stat-card"><div className="stat-icon lime"><Zap size={19} /></div><b>{profile.total_xp}</b><span>Total XP</span><small>+120 minggu ini</small></div><div className="stat-card"><div className="stat-icon orange"><Flame size={19} /></div><b>{profile.streak_days}</b><span>Hari streak</span><small>Terus pertahankan!</small></div><div className="stat-card"><div className="stat-icon cyan"><Trophy size={19} /></div><b>0</b><span>Badge diraih</span><small>3 badge menunggu</small></div></div><div className="level-card"><div><span className="eyebrow green">LEVEL {profile.level}</span><h2>Terus naik level!</h2><p className="muted">{1000 - levelProgress} XP lagi menuju level berikutnya.</p></div><div className="level-ring"><b>{Math.round(levelProgress / 10)}%</b></div></div><div className="achievements"><h3>Badge yang bisa kamu raih</h3><div className="badge-row"><div className="achievement locked"><Moon size={22} /><b>Night Owl</b><small>Belajar 3 malam</small></div><div className="achievement"><Flame size={22} /><b>On Fire</b><small>Streak 7 hari</small></div><div className="achievement"><Brain size={22} /><b>Logika Tajam</b><small>10 soal matematika</small></div></div></div></div>; }

export default App;
