import Leftbar from "@/components/Leftbar";
import Logout from "@/components/Logout";
import { getServerSession } from "next-auth";
import Image from "next/image";


export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await getServerSession();
    const username = session?.user?.username;
    const menuItems = [
        {name: "Sellers Request", icon: "MessageSquarePlus", path: "/admin/dashboard"},
        {name: "Sellers Account", icon: "UsersRound", path: "/admin/dashboard/sellers"},
    ];
        
    return (
        <div className="h-screen flex flex-col overflow-hidden bg-gray-50">
           <header className="flex-none flex justify-between items-center
           px-6 py-4 bg-white shadow-md">
            <div className="flex items-center gap-3">
         <Image src="/images/logo.png" alt="Logo" width={40} height={40}
         className="object-contain" />
           <h1 className="text-lg font-semibold text-green-600 tracking-wide">
            Admin
           </h1>
            </div>
            <div className="flex items-center space-x-2">
           <Image src="/images/user.png" alt="User" width={30} height={30}
           className="object-contain" />
           <h1 className="text-base font-semibold text-green-600
           bg-green-200 px-1 rounded-md">{username}</h1>
           <Logout  path={"/admin"}/>
            </div>
            </header> 
            <div className="flex flex-1 overflow-hidden">
                <div className="h-full flex-none">
               <Leftbar  menuItems={menuItems}/>
                </div>
                </div>
             
            <main className="flex-1 overflow-y-auto p-6 h-full bg-gray-50">
                {children}
            </main>
            </div>
        
    );
}
