/** Lets a long email address break before its @ on a narrow screen, and not in the middle of a word. */
export function Breakable({ children }: { children: string }) {
    const [name, domain] = children.split('@');

    return domain ? (
        <>
            {name}
            <wbr />@{domain}
        </>
    ) : (
        children
    );
}
