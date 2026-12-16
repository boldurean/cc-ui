import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

const currentPage = 2;
const lastPage = 12;
const nearbyPages = [1, 2, 3];

const pageHref = (page: number) => `?page=${page}`;

export function Pagination1() {
  return (
    <Pagination>
      <PaginationContent className="max-[22.5rem]:gap-0">
        <PaginationItem>
          <PaginationPrevious href={pageHref(currentPage - 1)} />
        </PaginationItem>
        {nearbyPages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink href={pageHref(page)} isActive={page === currentPage}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href={pageHref(lastPage)}>{lastPage}</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href={pageHref(currentPage + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
