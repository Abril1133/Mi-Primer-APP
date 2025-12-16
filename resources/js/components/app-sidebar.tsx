import { NavFooter } from '@/components/nav-footer';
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

import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';

import {
    BookOpen,
    Folder,
    LayoutGrid,
    Users,
    Flag,
    Building2,
} from 'lucide-react';

import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Pilotos',
        href: '/pilotos',
        icon: Users,
    },
    {
        title: 'Parrilla',
        href: '/parrilla',
        icon: Flag,
    },
    {
        title: 'Escuderías',
        href: '/escuderias',
        icon: Building2,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="bg-[#0A0A0A] border-r border-[#D00000]"
        >
            <SidebarHeader className="border-b border-[#D00000]">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="hover:bg-[#D00000]/20 transition-all duration-200"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="text-white">
                <div className="px-3 py-4 uppercase tracking-widest text-xs text-[#D00000] font-bold">
                    Panel F1
                </div>
                <NavMain items={mainNavItems} />

                {/* Línea roja separadora */}
                <div className="mx-4 my-4 border-t border-[#D00000]/40" />
            </SidebarContent>

            <SidebarFooter className="border-t border-[#D00000]/40">
                <NavFooter
                    items={footerNavItems}
                    className="mt-auto text-white"
                />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
