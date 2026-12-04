import { NavLink } from 'react-router-dom'
import { LogOut, Menu, Search, User, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react';
import LogoutLogic from '../../logic/auth_logic/LogoutLogic';

export default function AdminNavbar() {
    const { admin } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { handleLogout } = LogoutLogic();

    return (
        <header className="sticky top-0 z-40 glass border-b border-line-soft transition-colors duration-200">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-6 md:gap-8 lg:gap-10">
                    <p className="flex items-center gap-2 font-semibold text-ink shrink-0">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                            <Search size={16} />
                        </span>
                        <span className="text-base sm:text-[17px]">MBG Kampus</span>
                    </p>

                    <nav className="hidden sm:flex items-center gap-6 lg:gap-8 text-sm lg:text-[15px] text-gray-400 font-normal">
                        <NavLink
                            to="/portal-akses-admin-mbg-kampus/barang-hilang"
                            end={false}
                            className={({ isActive }) =>
                                `relative py-1 transition-colors duration-200 ${isActive ? 'text-ink font-semibold' : 'hover:text-gray-600'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span>Barang Hilang</span>
                                    <span
                                        className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                                            }`}
                                    />
                                </>
                            )}
                        </NavLink>

                        {admin?.role !== "admin" && (
                            <NavLink
                                to="/portal-akses-admin-mbg-kampus/petugas-admin"
                                end={false}
                                className={({ isActive }) =>
                                    `relative py-1 transition-colors duration-200 ${isActive ? 'text-ink font-semibold' : 'hover:text-gray-600'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <span>Petugas Admin</span>
                                        <span
                                            className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                                                }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        )}
                    </nav>
                </div>

                <div className="hidden sm:flex items-center gap-4 md:gap-6 lg:gap-8 text-sm lg:text-[15px]">
                    <p className="flex items-center gap-1.5 font-medium text-ink-soft">
                        <User size={16} className="shrink-0" />
                        <span className="max-w-35 md:max-w-55 lg:max-w-none truncate capitalize">
                            {admin?.username} ({admin?.role === "super_admin" ? "Super Admin" : "Admin"})
                        </span>
                    </p>

                    <button
                        onClick={handleLogout}
                        type="button"
                        className="flex items-center gap-1.5 font-medium text-ink-soft hover:text-accent transition-colors duration-200 cursor-pointer shrink-0"
                    >
                        <LogOut size={16} />
                        <span>Logout</span>
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label="Toggle Menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="admin-mobile-menu"
                    className="relative inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-black/5 active:scale-95 transition-colors duration-200"
                >
                    <Menu
                        size={22}
                        className={`absolute transition-all duration-300 ease-out ${isMenuOpen
                            ? 'rotate-90 scale-50 opacity-0'
                            : 'rotate-0 scale-100 opacity-100'
                            }`}
                    />
                    <X
                        size={22}
                        className={`absolute transition-all duration-300 ease-out ${isMenuOpen
                            ? 'rotate-0 scale-100 opacity-100'
                            : '-rotate-90 scale-50 opacity-0'
                            }`}
                    />
                </button>
            </div>

            <div
                id="admin-mobile-menu"
                aria-hidden={!isMenuOpen}
                className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isMenuOpen
                    ? 'grid-rows-[1fr] opacity-100 visible'
                    : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="border-t border-line-soft bg-paper px-4 pt-3 pb-4 space-y-3">
                        <nav className="flex flex-col space-y-1 text-[15px] text-gray-400">
                            <NavLink
                                to="/portal-akses-admin-mbg-kampus/barang-hilang"
                                end
                                tabIndex={isMenuOpen ? 0 : -1}
                                onClick={() => setIsMenuOpen(false)}
                                className={({ isActive }) =>
                                    `block rounded-lg px-3 py-2 transition-all duration-200 ${isActive
                                        ? 'bg-accent/10 text-ink font-semibold'
                                        : 'hover:bg-black/5 hover:text-gray-600'
                                    }`
                                }
                            >
                                Barang Hilang
                            </NavLink>

                            {admin?.role !== "admin" && (
                                <NavLink
                                    to="/portal-akses-admin-mbg-kampus/petugas-admin"
                                    end
                                    tabIndex={isMenuOpen ? 0 : -1}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `block rounded-lg px-3 py-2 transition-all duration-200 ${isActive
                                            ? 'bg-accent/10 text-ink font-semibold'
                                            : 'hover:bg-black/5 hover:text-gray-600'
                                        }`
                                    }
                                >
                                    Petugas Admin
                                </NavLink>
                            )}
                        </nav>

                        <div className="border-t border-line-soft pt-3 px-3 flex flex-col space-y-3 text-[15px]">
                            <p className="flex items-center gap-2 font-medium text-ink-soft">
                                <User size={16} className="shrink-0" />
                                <span className="truncate">
                                    {admin?.username} ({admin?.role === "super_admin" ? "Super Admin" : "Admin"})
                                </span>
                            </p>

                            <button
                                type="button"
                                tabIndex={isMenuOpen ? 0 : -1}
                                onClick={handleLogout}
                                className="flex items-center gap-2 font-medium text-ink-soft hover:text-accent transition-colors duration-200 cursor-pointer w-fit"
                            >
                                <LogOut size={16} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
