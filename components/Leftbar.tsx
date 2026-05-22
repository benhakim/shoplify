"use client";

import { Grid2X2PlusIcon, MessageSquarePlus, Package, ShoppingCart, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const sellerMap: Record<string, React.ComponentType<{ size?: number }>> = {
    ShoppingCart,
    Package,
    Grid2X2PlusIcon,
}
   const adminMap: Record<string, React.ComponentType<{ size?: number }>> = {
 MessageSquarePlus,
 UsersRound,
} 

type Menu = {
    name: string;
    icon: string;
    path: string;
};

type LeftbarProps = {
    menuItems: Menu[];
};


export default function Leftbar({ menuItems }: LeftbarProps) {  
        const pathname = usePathname();
        const sellerRoot = pathname.split("/").slice(0, 2).join("/");
    return (
     <aside className="w-64 bg-white h-full border-r shadow-sm flex flex-col">
        <nav className="flex flex-col gap-2 mt-4">
      {menuItems.map(({ name, icon, path}) => {
        const Icon = sellerRoot === "/seller" ? sellerMap[icon] : adminMap[icon];
        
        return (
            <Link href={path} key={name}
             className={`flex items-center gap-3 px-4
             py-2 text-sm  rounded-lg font-medium transition
             ${pathname === path ? 
             "bg-green-100 text-green-700" 
             : "text-gray-700 hover:bg-gray-100"}`}>
             
               {Icon && <Icon size={18} />}
               {name}
               
            </Link>
                    
        )
        })}
        </nav>
        </aside>
        
    );
}
    
