
import {CarFront} from "lucide-react";
import Link from "next/link";
import SearchInput from "./SearchInput";
import LoginButton from "./LoginButton";
import { getCurrentUser } from "@/lib/auth";
import { UserMenu } from "./UserMenu";

export default async function NavBar() {
    const user = await getCurrentUser();

    return (
        <div>
            <header className="sticky top-0 z-50 p-3 bg-background items-center shadow-lg flex justify-between">
                <Link href="/" className="flex items-center gap-2 text-3xl font-semibold text-red-500">
                    <CarFront size={50} />
                    <div>Carsties Auctions</div>
                </Link>
                <SearchInput />
                {user ? (
                    <UserMenu user={user} />
                ) : (
                    <LoginButton />
                )}
            </header>
        </div>
    );
}