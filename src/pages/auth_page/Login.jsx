import { Link } from "react-router-dom";
import LoginLogic from "../../logic/auth_logic/LoginLogic";
import { ArrowLeft, Lock } from "lucide-react";

export default function HalamanLogin() {
    const { email, setEmail, password, setPassword, handleLogin, loading } = LoginLogic();

    return (
        <div className="flex min-h-screen items-center justify-center bg-cloud px-4">
            <div
                className="w-full max-w-sm"
            >
                <Link
                    to="/"
                    className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink transition-colors"
                >
                    <ArrowLeft size={15} /> Kembali ke situs
                </Link>

                <div className="rounded-2xl border border-line-soft bg-paper p-8 shadow-soft">
                    <div className="mb-6 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                            <Lock size={20} />
                        </div>
                        <h1 className="text-xl font-semibold text-ink">Login Petugas</h1>
                        <p className="mt-1 text-sm text-ink-faint">
                            Khusus Admin & Super Admin MBG Kampus
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <label className="block text-left">
                            <span className="mb-1.5 block text-sm font-medium text-ink-soft">Email</span>
                            <input type="email" placeholder="Masukan email yang valid..." value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-faint/70 outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft" required autoComplete="off" />
                        </label>

                        <label className="block text-left">
                            <span className="mb-1.5 block text-sm font-medium text-ink-soft">Password</span>
                            <input type="password" placeholder="Masukan password yang valid..." value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-faint/70 outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent-soft" required autoComplete="off" />
                        </label>

                        <button type="submit" className='w-full inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97] bg-accent text-white hover:bg-accent-hover shadow-sm text-base px-7 py-3.5' disabled={loading}>
                            {loading ? 'Memproses…' : 'Masuk'}
                        </button>
                    </form>
                </div>

                <p className="mt-6 text-center text-xs text-ink-faint">
                    Lupa password? Hubungi Super Admin.
                </p>
            </div>
        </div>
    )
}