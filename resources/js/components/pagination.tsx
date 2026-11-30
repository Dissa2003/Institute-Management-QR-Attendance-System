import { Link } from '@inertiajs/react';
import type { Paginator } from '@/types/models';
import { Button } from '@/components/ui/button';

export function Pagination<T>({ paginator }: { paginator: Paginator<T> }) {
    if (paginator.last_page <= 1) {
        return null;
    }

    return (
        <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Pagination">
            <p className="text-sm text-muted-foreground">
                Showing {paginator.from ?? 0}–{paginator.to ?? 0} of {paginator.total}
            </p>
            <div className="flex flex-wrap gap-1">
                {paginator.links.map((link, index) => (
                    <Button
                        key={`${link.label}-${index}`}
                        variant={link.active ? 'default' : 'outline'}
                        size="sm"
                        disabled={!link.url}
                        asChild={Boolean(link.url)}
                    >
                        {link.url ? <Link href={link.url} preserveScroll>{link.label.replace(/&laquo;|&raquo;/g, '')}</Link> : <span>{link.label}</span>}
                    </Button>
                ))}
            </div>
        </nav>
    );
}
