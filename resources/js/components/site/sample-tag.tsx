/** Marks made-up content while the website is being built. Never shown on the live site. */
export default function SampleTag({ className = '' }: { className?: string }) {
    return (
        <span
            className={`inline-block rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink ${className}`}
        >
            Sample
        </span>
    );
}
