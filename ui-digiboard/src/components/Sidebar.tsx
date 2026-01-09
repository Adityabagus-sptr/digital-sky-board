'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/lib/auth';
import {
    LayoutDashboard,
    Plane,
    Settings,
    LogOut,
    Monitor
} from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        {
            href: '/admin/dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard
        },
    ];

    const handleLogout = async () => {
        await logout();
    };

    return (
        <div className="admin-sidebar">
            {/* Logo */}
            <div className="p-6 border-b border-gray-700">
                <h1 className="font-display text-2xl font-bold text-white">
                    Digital Sky
                </h1>
                <p className="text-gray-400 text-sm mt-1">Admin Panel</p>
            </div>

            {/* Navigation */}
            <nav className="py-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`admin-nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}

                {/* View Display */}
                <a
                    href="/"
                    target="_blank"
                    className="admin-nav-item"
                >
                    <Monitor size={20} />
                    <span>View Display</span>
                </a>
            </nav>

            {/* Logout */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="admin-nav-item w-full text-red-400 hover:text-red-300"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}
