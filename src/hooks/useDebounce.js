import { useState, useEffect } from "react";

export function useDebounce(value, delay = 400) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Set timer untuk memperbarui nilai setelah delay selesai
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cleanup function: batalkan timer sebelumnya jika value berubah sebelum delay habis
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
}