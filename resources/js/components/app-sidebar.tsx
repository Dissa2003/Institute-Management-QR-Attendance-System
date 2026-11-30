import { Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import {
    BookOpenCheck,
    BookOpen,
    ClipboardList,
    GraduationCap,
    LayoutGrid,
    QrCode,
    ScanLine,
    Users,
    Wallet,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

type Role = 'admin' | 'staff' | 'teacher' | 'student';

const mainNavItems: Array<NavItem & { roles: Role[] }> = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
        roles: ['admin', 'staff', 'teacher', 'student'],
    },
    {
        title: 'Courses & Sessions',
        href: '/courses',
        icon: BookOpen,
        roles: ['admin'],
    },
    {
        title: 'Students & QR Passes',
        href: '/students',
        icon: Users,
        roles: ['admin', 'staff'],
    },
    {
        title: 'Live Scanner',
        href: '/scanner',
        icon: ScanLine,
        roles: ['admin', 'staff'],
    },
    {
        title: 'Billing & Invoices',
        href: '/billing/invoices',
        icon: Wallet,
        roles: ['admin', 'staff'],
    },
    {
        title: 'Teacher Payout Ledgers',
        href: '/admin/ledgers',
        icon: ClipboardList,
        roles: ['admin'],
    },
    {
        title: 'My Classes & Attendance',
        href: '/my-classes',
        icon: GraduationCap,
        roles: ['teacher'],
    },
    {
        title: 'My Commission Ledger',
        href: '/teacher/ledger',
        icon: BookOpenCheck,
        roles: ['teacher'],
    },
    {
        title: 'My QR Pass',
        href: '/portal',
        icon: QrCode,
        roles: ['student'],
    },
    {
        title: 'My Attendance History',
        href: '/portal#attendance',
        icon: ScanLine,
        roles: ['student'],
    },
    {
        title: 'My Invoices & Receipts',
        href: '/portal#invoices',
        icon: Wallet,
        roles: ['student'],
    },
];

export function AppSidebar() {
    const roles = usePage().props.auth.roles;
    const visibleItems = mainNavItems.filter((item) =>
        item.roles.some((role) => roles.includes(role)),
    );

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={visibleItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
