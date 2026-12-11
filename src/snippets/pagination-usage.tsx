import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

export const OrdersPages = () => (
  <Pagination>
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious href="/orders?page=3" />
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="/orders?page=1">1</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="/orders?page=4" isActive>
          4
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="/orders?page=12">12</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationNext href="/orders?page=5" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);
