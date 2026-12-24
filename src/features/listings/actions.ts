import { Auction, PagedResult } from "@/lib/types";

export async function getListings(pageNumber = 1, pageSize = 4, searchTerm?: string | string[]): Promise<PagedResult<Auction>> {
    const query = new URLSearchParams({
        pageNumber: pageNumber?.toString() || String(1),
        pageSize: pageSize?.toString() || String(8),
    });

    if (searchTerm) query.set("searchTerm", searchTerm.toString());

    const res = await fetch(
        `http://localhost:6001/search?${query}`
    );

    if (!res.ok) throw new Error('Failed to fetch data');

    return res.json();
}