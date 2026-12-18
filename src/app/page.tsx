import { AppPagination } from "@/components/ui/app-pagination";
import { Button } from "@/components/ui/button";
import Listings from "@/features/listings/Listings";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Listings />
      <AppPagination />
    </div>
  );
}
