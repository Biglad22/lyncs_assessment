// this is for small scale demo apps that work with one currency (Naira)
export function formatAmount(amount: number): string {
    // simple formatter that prefixes the Naira sign and adds
    // commas for thousands – Intl.NumberFormat does the heavy lifting
    return `₦${amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}