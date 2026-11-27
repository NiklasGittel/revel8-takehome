import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

type AccountsPaginationProps = {
    offset: number
    limit: number
    total: number
    onOffsetChange: (offset: number) => void
    onLimitChange: (limit: number) => void
}

const PAGE_SIZES = [25, 50, 100, 200]

const AccountsPagination = ({
    offset,
    limit,
    total,
    onOffsetChange,
    onLimitChange,
}: AccountsPaginationProps) => {
    const page = Math.floor(offset / limit) + 1
    const pageCount = Math.max(1, Math.ceil(total / limit))
    const firstShown = total === 0 ? 0 : offset + 1
    const lastShown = Math.min(offset + limit, total)

    return (
        <div className="flex items-center justify-center gap-3 whitespace-nowrap">
            <span className="text-muted-foreground">
                {firstShown}–{lastShown} of {total}
            </span>
            <Button
                size="icon"
                variant="outline"
                aria-label="Previous page"
                disabled={offset === 0}
                onClick={() => onOffsetChange(Math.max(0, offset - limit))}
            >
                <ChevronLeftIcon />
            </Button>
            <span>
                Page {page} of {pageCount}
            </span>
            <Button
                size="icon"
                variant="outline"
                aria-label="Next page"
                disabled={offset + limit >= total}
                onClick={() => onOffsetChange(offset + limit)}
            >
                <ChevronRightIcon />
            </Button>
            <label className="flex items-center gap-2">
                <span className="text-muted-foreground">Per page</span>
                <select
                    className="h-8 rounded-md border border-input bg-transparent px-2"
                    value={limit}
                    onChange={event => onLimitChange(Number(event.target.value))}
                >
                    {PAGE_SIZES.map(size => (
                        <option key={size} value={size}>
                            {size}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    )
}

export default AccountsPagination
