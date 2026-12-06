import { useState } from 'react';
import { ArrowLeft, UserStar, Lock, Eye, EyeOff } from 'lucide-react';

export default function AdminLogin(props) {

    // UI-only toggle for password visibility
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col items-center justify-center px-page-margin lg:px-gutter-xl py-gutter-xl lg:py-12">

            <main className="w-full max-w-md flex flex-col gap-gutter-lg">

                {/* Back link */}
                <button
                    type="button"
                    onClick={() => props.backHome()}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change w-fit"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Ana sayfaya dön</span>
                </button>

                {/* Flat tonal login card (zero drop shadows) */}
                <section className="rounded-xl bg-light-surface-container-low p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
                    <header className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-secondary">
                            Yönetici Paneli
                        </span>
                        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                            Psk. Melike Çiftçi
                        </h1>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                            Blog yazılarınızı ve danışan taleplerini yönetmek için giriş yapın.
                        </p>
                    </header>

                    <form
                        className="flex flex-col gap-gutter-md"
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (onLogin) onLogin();
                        }}
                    >
                        {/* User label */}
                        <label className="flex flex-col gap-gutter-xs">
                            <span className="font-label text-label-lg text-light-on-surface">Kullanıcı</span>
                            <div className="relative flex items-center">
                                <span
                                    aria-hidden="true"
                                    className="absolute left-3.5 text-light-on-surface-variant pointer-events-none flex items-center"
                                >
                                    <UserStar className="w-4 h-4" />
                                </span>
                                <label
                                    htmlFor=""
                                    className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"> 
                                Melike Çiftçi
                                </label>

                            </div>
                        </label>

                        {/* Password input with UI-only eye toggle */}
                        <label className="flex flex-col gap-gutter-xs">
                            <span className="font-label text-label-lg text-light-on-surface">Şifre</span>
                            <div className="relative flex items-center">
                                <span
                                    aria-hidden="true"
                                    className="absolute left-3.5 text-light-on-surface-variant pointer-events-none flex items-center"
                                >
                                    <Lock className="w-4 h-4" />
                                </span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="••••••••"
                                    className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-11 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                                />
                                <button
                                    type="button"
                                    aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-3 text-light-on-surface-variant hover:text-light-primary flex items-center"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                                    ) : (
                                        <Eye className="w-4 h-4" aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                        </label>

                        <button
                            /* type="submit"    --- for later */
                            onClick={() => props.onLogin()}
                            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary mt-gutter-xs"
                        >
                            Giriş Yap
                        </button>
                    </form>
                </section>
            </main >
        </div >
    );
}