"use client";

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function UrlCleaner() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (searchParams.has('aila')) {
            // Remove the 'aila' query parameter from the URL without triggering a full refresh
            // This ensures that if the user manually refreshes the page, the parameter is gone
            // and the AILA solution disappears as requested.
            const newUrl = window.location.pathname;
            window.history.replaceState(null, '', newUrl);
        }
    }, [searchParams, router]);

    return null;
}
