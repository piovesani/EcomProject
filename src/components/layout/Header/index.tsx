import { HeaderIcon } from "./header-icon";
import { User, ShoppingCart, MenuIcon, ArrowRightIcon } from 'lucide-react';
import { HeaderLogo } from "./header-logo";
import ThemeToggle from "./theme-toggle";
import { Link } from "react-router-dom";
import { useState } from 'react';
import { HeaderSearch } from "./header-search";

type MenuProps = {
    label: string;
    href: string;
}
export const Header = () => {
    const menu: MenuProps[] = [
        { label: 'Eletrônicos', href: '/categories/electronics' },
        { label: 'Casa', href: '/categories/home' },
        { label: 'Roupas', href: '/categories/clothing' },
        { label: 'Esportes', href: '/categories/sports' },
        { label: 'Beleza', href: '/categories/beauty' },
    ];

    const [menuOpened, setMenuOpened] = useState(false);

    return (
        <header>
            <div className="w-full max-w-6xl mx-auto p-6">
                <div className="flex items-center">
                    <HeaderLogo />

                    <div className="flex-1">
                        <div className="w-full hidden md:flex items-center px-6 gap-6">
                            <div className="flex-1">
                                <ul className="flex gap-6 font-medium">
                                    {menu.map(item => (
                                        <li key={item.label} className="hover:text-primary">
                                            <Link to={item.href}>
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="w-64">
                                <HeaderSearch />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <ThemeToggle />
                        <HeaderIcon
                            children={<User className="w-6 h-6 text-primary" />}
                            href={'my-orders'}
                        />

                        <HeaderIcon
                            children={<ShoppingCart className="w-6 h-6 text-primary" />}
                            href={'cart'}
                        />

                        <HeaderIcon
                            children={
                            <MenuIcon onClick={() => setMenuOpened(!menuOpened)} className="w-6 h-6 text-primary" />
                        }
                            mobile={true}
                            selected={menuOpened}
                        />
                    </div>
                </div>
            </div>
            {menuOpened && 
                <div className="md:hidden px-6 pb-6">
                    {menu.map(item => (
                        <Link key={item.label} to={item.href}>
                            <div className="py-1 border-b">
                                <div className="p-2 flex justify-between bg-base-200">
                                    <div className="font-medium text-lg text-content">
                                        {item.label}
                                    </div>
                                    <div className="text-primary">
                                        <ArrowRightIcon />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            }
            
            <div className="p-6 pt-0 md:hidden">
                <HeaderSearch />
            </div>
        </header>
    );
}
