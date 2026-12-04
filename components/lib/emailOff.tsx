// Cloudflare's "Email Address Obfuscation" rewrites every email address in the HTML
// into a link to /cdn-cgi/l/email-protection, decoded by JavaScript in the browser.
// Crawlers see that URL as a broken (404) link on every page that shows an email.
// Cloudflare skips anything between <!--email_off--> and <!--/email_off-->, so these
// helpers wrap only the places that print an address; protection stays on elsewhere.

const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Wraps an HTML string (e.g. rich text from Strapi) so Cloudflare leaves its emails alone. */
export function emailOff(html?: string | null): string {
    if (!html) return "";
    return `<!--email_off-->${html}<!--/email_off-->`;
}

/** A plain mailto link that Cloudflare won't obfuscate. */
export function EmailLink({
    email,
    className,
    target,
}: {
    email?: string | null;
    className?: string;
    target?: string;
}) {
    if (!email) return null;
    const e = escapeHtml(email.trim());
    const attrs = [
        `href="mailto:${e}"`,
        className ? `class="${escapeHtml(className)}"` : "",
        target ? `target="${escapeHtml(target)}"` : "",
    ]
        .filter(Boolean)
        .join(" ");
    return <span dangerouslySetInnerHTML={{ __html: emailOff(`<a ${attrs}>${e}</a>`) }} />;
}

/**
 * Links in Strapi rich text that point at the bare domain (https://www.britamarabia.com)
 * redirect to /en. Point them at the current language's home page instead.
 */
export function localiseRootLinks(html: string | null | undefined, lang: string): string {
    if (!html) return "";
    return html.replace(/href=(["'])https?:\/\/(?:www\.)?britamarabia\.com\/?\1/gi, `href=$1/${lang}$1`);
}
