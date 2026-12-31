# CC UI components

Every component, generated from the docs and the registry: do not edit by hand. Read the
Docs link for the guidelines, every prop, the parts and runnable examples before writing code.
All components at once: `npx shadcn@latest add https://cc-ui.dev/r/ui.json`.
Our colors, corners and fonts, once: `npx shadcn@latest add https://cc-ui.dev/r/style.json`.

## Accordion

An accordion stacks sections under headings, so people open only the ones they need.

- Docs: https://cc-ui.dev/docs/accordion.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/accordion.json`
- Import: `import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel, AccordionPrimitive, AccordionContent } from '@/components/ui/accordion'`

## Alert

An alert tells people about something that matters on the page they are on.

- Docs: https://cc-ui.dev/docs/alert.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/alert.json`
- Import: `import { Alert, AlertTitle, AlertDescription, AlertAction } from '@/components/ui/alert'`

## Alert dialog

An alert dialog stops the work and asks people to confirm an action before it happens.

- Docs: https://cc-ui.dev/docs/alert-dialog.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/alert-dialog.json`
- Import: `import { AlertDialogCreateHandle, AlertDialog, AlertDialogPortal, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogViewport, AlertDialogPopup, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogClose, AlertDialogPrimitive, AlertDialogOverlay, AlertDialogContent } from '@/components/ui/alert-dialog'`

## Area chart

An area chart shows how much there is over time, and what it is made of.

- Docs: https://cc-ui.dev/docs/area-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Autocomplete

An autocomplete suggests matches while people type, and still takes any text they write.

- Docs: https://cc-ui.dev/docs/autocomplete.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/autocomplete.json`
- Import: `import { Autocomplete, AutocompleteInput, AutocompletePopup, AutocompleteItem, AutocompleteSeparator, AutocompleteGroup, AutocompleteGroupLabel, AutocompleteEmpty, AutocompleteRow, AutocompleteValue, AutocompleteList, AutocompleteClear, AutocompleteStatus, AutocompleteCollection, AutocompleteTrigger, useAutocompleteFilter, useAutocompleteFilteredItems, AutocompletePrimitive } from '@/components/ui/autocomplete'`

## Avatar

An avatar shows who a person is, with their photo or their initials.

- Docs: https://cc-ui.dev/docs/avatar.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/avatar.json`
- Import: `import { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarPrimitive } from '@/components/ui/avatar'`

## Badge

A badge names the state of something in a word or a number.

- Docs: https://cc-ui.dev/docs/badge.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/badge.json`
- Import: `import { badgeVariants, Badge } from '@/components/ui/badge'`

## Bar chart

A bar chart compares amounts. The longer the bar, the more there is.

- Docs: https://cc-ui.dev/docs/bar-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Breadcrumb

A breadcrumb shows where a page sits in the site and leads back up in one press.

- Docs: https://cc-ui.dev/docs/breadcrumb.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/breadcrumb.json`
- Import: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@/components/ui/breadcrumb'`

## Button

A button starts an action right away.

- Docs: https://cc-ui.dev/docs/button.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/button.json`
- Import: `import { buttonVariants, Button } from '@/components/ui/button'`

## Calendar

A calendar shows a month as a grid, so people can pick a day, several days or a range.

- Docs: https://cc-ui.dev/docs/calendar.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/calendar.json`
- Import: `import { Calendar } from '@/components/ui/calendar'`

## Candlestick chart

A candlestick chart shows how a price moved on each day.

- Docs: https://cc-ui.dev/docs/candlestick-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Card

A card keeps the content and actions about one thing together on one surface.

- Docs: https://cc-ui.dev/docs/card.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/card.json`
- Import: `import { Card, CardFrame, CardFrameHeader, CardFrameTitle, CardFrameDescription, CardFrameAction, CardFrameFooter, CardHeader, CardTitle, CardDescription, CardAction, CardPanel, CardFooter, CardContent } from '@/components/ui/card'`

## Charts

Every kind of chart, from bars to maps. TanStack Charts draws them, in our look and colors.

- Docs: https://cc-ui.dev/docs/charts.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Checkbox

A checkbox turns one option on or off.

- Docs: https://cc-ui.dev/docs/checkbox.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/checkbox.json`
- Import: `import { Checkbox, CheckboxPrimitive } from '@/components/ui/checkbox'`

## Checkbox group

A checkbox group keeps a list of related options in one value.

- Docs: https://cc-ui.dev/docs/checkbox-group.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/checkbox-group.json`
- Import: `import { CheckboxGroup, CheckboxGroupPrimitive } from '@/components/ui/checkbox-group'`

## Collapsible

A collapsible hides extra content behind a button until people ask for it.

- Docs: https://cc-ui.dev/docs/collapsible.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/collapsible.json`
- Import: `import { Collapsible, CollapsibleTrigger, CollapsiblePanel, CollapsiblePrimitive, CollapsibleContent } from '@/components/ui/collapsible'`

## Combobox

A combobox lets people find and pick items from a long list by typing a few letters.

- Docs: https://cc-ui.dev/docs/combobox.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/combobox.json`
- Import: `import { ComboboxContext, Combobox, ComboboxChipsInput, ComboboxInput, ComboboxTrigger, ComboboxPopup, ComboboxItem, ComboboxSeparator, ComboboxGroup, ComboboxGroupLabel, ComboboxEmpty, ComboboxRow, ComboboxValue, ComboboxList, ComboboxClear, ComboboxStatus, ComboboxCollection, ComboboxChips, ComboboxChip, ComboboxChipRemove, createComboboxItems, useComboboxFilter, useComboboxFilteredItems, ComboboxPrimitive } from '@/components/ui/combobox'`

## Command

A command palette lets people type to find a page or an action and run it from the keyboard.

- Docs: https://cc-ui.dev/docs/command.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/command.json`
- Import: `import { CommandDialog, CommandDialogPortal, CommandCreateHandle, CommandDialogTrigger, CommandDialogBackdrop, CommandDialogViewport, CommandDialogPopup, Command, CommandInput, CommandList, CommandEmpty, CommandPanel, CommandGroup, CommandGroupLabel, CommandCollection, CommandItem, CommandSeparator, CommandShortcut, CommandFooter, CommandDialogPrimitive } from '@/components/ui/command'`

## Context menu

A context menu opens at the pointer on a right-click or a long press, with actions for the thing under it.

- Docs: https://cc-ui.dev/docs/context-menu.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/context-menu.json`
- Import: `import { ContextMenu, ContextMenuPortal, ContextMenuTrigger, ContextMenuPopup, ContextMenuGroup, ContextMenuItem, ContextMenuLinkItem, ContextMenuCheckboxItem, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuGroupLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubPopup, ContextMenuPrimitive } from '@/components/ui/context-menu'`

## Data table

A data table holds many rows of one kind, with the tools to find, sort and change some of them.

- Docs: https://cc-ui.dev/docs/data-table.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/data-table.json`
- Import: `import { useDataTableContext, DataTable, DataTableTools, DataTableTitle, DataTableSearch, DataTableFilter, DataTableReset, DataTableColumns, DataTablePicked, DataTableUnpick, DataTableRows, DataTableLoading, DataTableCards, DataTableFooter, DataTableCount, DataTablePages, pickColumn, openColumn, firstColumnStays, headerStays } from '@/components/ui/data-table'`

## Date picker

A date picker opens a calendar from a button, so a form field stays one line tall.

- Docs: https://cc-ui.dev/docs/date-picker.md
- Install: nothing of its own. The page shows which parts to put together.

## Description list

A description list shows the facts about one thing, each with its name.

- Docs: https://cc-ui.dev/docs/description-list.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/description-list.json`
- Import: `import { DescriptionList, DescriptionItem, DescriptionLabel, DescriptionValue, DescriptionNote } from '@/components/ui/description-list'`

## Dialog

A dialog opens a short task over the page and returns people to it when they finish.

- Docs: https://cc-ui.dev/docs/dialog.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/dialog.json`
- Import: `import { DialogCreateHandle, Dialog, DialogPortal, DialogTrigger, DialogClose, DialogBackdrop, DialogViewport, DialogPopup, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogPanel, DialogPrimitive, DialogOverlay, DialogContent } from '@/components/ui/dialog'`

## Distribution chart

A distribution chart shows where most values are, and how far the others go.

- Docs: https://cc-ui.dev/docs/distribution-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Drawer

A drawer slides a panel in from the edge of the screen, and a swipe sends it back.

- Docs: https://cc-ui.dev/docs/drawer.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/drawer.json`
- Import: `import { DrawerCreateHandle, DrawerProvider, DrawerIndentBackground, DrawerIndent, Drawer, DrawerPortal, DrawerTrigger, DrawerClose, DrawerSwipeArea, DrawerBackdrop, DrawerViewport, DrawerPopup, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, DrawerPanel, DrawerBar, DrawerContent, DrawerMenu, DrawerMenuItem, DrawerMenuSeparator, DrawerMenuGroup, DrawerMenuGroupLabel, DrawerMenuTrigger, DrawerMenuCheckboxItem, DrawerMenuRadioGroup, DrawerMenuRadioItem, DrawerPrimitive } from '@/components/ui/drawer'`

## Empty

An empty state tells people why there is nothing here yet and what to do next.

- Docs: https://cc-ui.dev/docs/empty.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/empty.json`
- Import: `import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty'`

## Field

A field ties a label, a hint and an error message to one form control.

- Docs: https://cc-ui.dev/docs/field.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/field.json`
- Import: `import { Field, FieldLabel, FieldItem, FieldDescription, FieldError, FieldRequired, FieldControl, FieldValidity, FieldPrimitive } from '@/components/ui/field'`

## Fieldset

A fieldset groups related fields under one heading.

- Docs: https://cc-ui.dev/docs/fieldset.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/fieldset.json`
- Import: `import { Fieldset, FieldsetLegend, FieldsetPrimitive } from '@/components/ui/fieldset'`

## File upload

A file upload takes files from people, shows how far each one is, and says what to do when one fails.

- Docs: https://cc-ui.dev/docs/file-upload.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/file-upload.json`
- Import: `import { useFileUpload, FileUpload, FileUploadArea, FileUploadOverlay, FileUploadPapers, FileUploadHeader, FileUploadTitle, FileUploadDescription, FileUploadTrigger, FileUploadList, FileUploadItem, FileUploadItemIcon, FileUploadItemContent, FileUploadItemName, FileUploadItemNote, FileUploadItemProgress, FileUploadItemRemove } from '@/components/ui/file-upload'`

## Form

A form checks every field and sends the values in one go.

- Docs: https://cc-ui.dev/docs/form.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/form.json`
- Import: `import { Form, focusFirstError, FormPrimitive } from '@/components/ui/form'`

## Frame

A frame sets a section apart on a tinted ground, with its content in white panels.

- Docs: https://cc-ui.dev/docs/frame.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/frame.json`
- Import: `import { Frame, FramePanel, FrameHeader, FrameTitle, FrameDescription, FrameFooter } from '@/components/ui/frame'`

## Gantt chart

A gantt chart shows when each task starts and ends, and which ones run side by side.

- Docs: https://cc-ui.dev/docs/gantt-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Group

A group joins a few related controls into one row, so people read them as one tool.

- Docs: https://cc-ui.dev/docs/group.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/group.json`
- Import: `import { groupVariants, Group, GroupText, GroupSeparator, ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from '@/components/ui/group'`

## Heatmap

A heatmap shows a table of numbers as colors, so the high ones stand out.

- Docs: https://cc-ui.dev/docs/heatmap.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Image viewer

An image viewer lets a small picture grow to its full size, and puts it back where it was.

- Docs: https://cc-ui.dev/docs/image-viewer.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/image-viewer.json`
- Import: `import { imageViewerWords, useImageViewer, ImageViewer, ImageViewerTrigger, ImageViewerPopup, ImageViewerExtra, ImageViewerHeader, ImageViewerNote, ImageViewerStage, ImageViewerPicture, ImageViewerMap, ImageViewerMessage, ImageViewerFooter, ImageViewerArrows, ImageViewerPlace, ImageViewerZoom, ImageViewerDownload, ImageZoom } from '@/components/ui/image-viewer'`

## Input

An input takes one line of text that people type.

- Docs: https://cc-ui.dev/docs/input.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/input.json`
- Import: `import { Input, InputPrimitive } from '@/components/ui/input'`

## Input group

An input group joins an input with the icons, text and buttons that belong to it, in one frame.

- Docs: https://cc-ui.dev/docs/input-group.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/input-group.json`
- Import: `import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput, InputGroupTextarea } from '@/components/ui/input-group'`

## Kbd

A key shows people which key to press, alone or as part of a shortcut.

- Docs: https://cc-ui.dev/docs/kbd.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/kbd.json`
- Import: `import { Kbd, KbdGroup } from '@/components/ui/kbd'`

## Label

A label names a control, so people know what to enter or choose.

- Docs: https://cc-ui.dev/docs/label.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/label.json`
- Import: `import { Label } from '@/components/ui/label'`

## Line chart

A line chart shows how a number changes over time.

- Docs: https://cc-ui.dev/docs/line-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Listbox

A listbox is a list that is always open, to pick one thing or several.

- Docs: https://cc-ui.dev/docs/listbox.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/listbox.json`
- Import: `import { Listbox, ListboxLabel, ListboxList, ListboxItem, ListboxGroup, ListboxGroupLabel, ListboxPrimitive } from '@/components/ui/listbox'`

## Map

A map shows numbers where they belong, in rooms, on floors or in countries.

- Docs: https://cc-ui.dev/docs/map.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Menu

A menu opens a short list of actions or settings from a button, so they stay out of the way until people need them.

- Docs: https://cc-ui.dev/docs/menu.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/menu.json`
- Import: `import { MenuCreateHandle, Menu, MenuPortal, MenuTrigger, MenuPopup, MenuGroup, MenuItem, MenuLinkItem, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuGroupLabel, MenuSeparator, MenuShortcut, MenuSub, MenuSubTrigger, MenuSubPopup, MenuPrimitive, DropdownMenuCreateHandle, DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from '@/components/ui/menu'`

## Meter

A meter shows how much of something there is, as a bar filled between a low and a high value.

- Docs: https://cc-ui.dev/docs/meter.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/meter.json`
- Import: `import { Meter, MeterLabel, MeterTrack, MeterIndicator, MeterValue, MeterPrimitive } from '@/components/ui/meter'`

## Navigation menu

A navigation menu groups the links of a site under a few headings, with one panel that moves between them.

- Docs: https://cc-ui.dev/docs/navigation-menu.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/navigation-menu.json`
- Import: `import { navigationMenuTriggerStyle, NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuIcon, NavigationMenuContent, NavigationMenuLink, NavigationMenuViewport, NavigationMenuPopup, NavigationMenuPrimitive } from '@/components/ui/navigation-menu'`

## Network

A network shows what hangs together, such as devices, teams or files.

- Docs: https://cc-ui.dev/docs/network.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Number field

A number field takes a number that people type, or nudge up and down with buttons.

- Docs: https://cc-ui.dev/docs/number-field.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/number-field.json`
- Import: `import { NumberFieldContext, NumberField, NumberFieldGroup, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput, NumberFieldScrubArea, CursorGrowIcon, NumberFieldPrimitive } from '@/components/ui/number-field'`

## OTP field

An OTP field takes a short one-time code, one character to a box.

- Docs: https://cc-ui.dev/docs/otp-field.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/otp-field.json`
- Import: `import { OTPField, OTPFieldInput, OTPFieldSeparator, OTPFieldPrimitive } from '@/components/ui/otp-field'`

## Pagination

Pagination splits a long list into pages and lets people move between them.

- Docs: https://cc-ui.dev/docs/pagination.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/pagination.json`
- Import: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination'`

## Paper Loader

An implementation of the Paper Loader, the working indicator of the Paper design tool. Two rows of dots that shimmer while content is on its way.

- Docs: https://cc-ui.dev/docs/paper-loader.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/loader.json`
- Import: `import { loaderColumns, loaderRhythms, loaderWidth, seedFrom, dotTiming, cellsOf, useLoaderVisible, Loader } from '@/components/ui/loader'`

## Password field

A password field hides what people type, and shows it when they ask.

- Docs: https://cc-ui.dev/docs/password-field.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/password-field.json`
- Import: `import { PasswordField, PasswordFieldPrimitive } from '@/components/ui/password-field'`

## Pie chart

A pie chart shows the parts of one whole.

- Docs: https://cc-ui.dev/docs/pie-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Popover

A popover opens a small panel next to a button, for a quick task that keeps the page in view.

- Docs: https://cc-ui.dev/docs/popover.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/popover.json`
- Import: `import { PopoverCreateHandle, Popover, PopoverTrigger, PopoverPopup, PopoverClose, PopoverTitle, PopoverDescription, PopoverPrimitive, PopoverContent } from '@/components/ui/popover'`

## Preview card

A preview card shows a glimpse of what is behind a link while the pointer rests on it.

- Docs: https://cc-ui.dev/docs/preview-card.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/preview-card.json`
- Import: `import { PreviewCardCreateHandle, PreviewCard, PreviewCardTrigger, PreviewCardPopup, PreviewCardPrimitive, HoverCard, HoverCardTrigger, HoverCardContent } from '@/components/ui/preview-card'`

## Progress

A progress bar shows how far a task has come and how much is left.

- Docs: https://cc-ui.dev/docs/progress.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/progress.json`
- Import: `import { Progress, ProgressLabel, ProgressTrack, ProgressIndicator, ProgressValue, ProgressPrimitive } from '@/components/ui/progress'`

## Radar chart

A radar chart compares a few things in many topics at once.

- Docs: https://cc-ui.dev/docs/radar-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Radio group

A radio group lets people pick exactly one option from a short list.

- Docs: https://cc-ui.dev/docs/radio-group.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/radio-group.json`
- Import: `import { RadioGroup, Radio, RadioGroupPrimitive, RadioPrimitive, RadioGroupItem } from '@/components/ui/radio-group'`

## Resizable

Panels side by side that people make wider, narrower or fold away.

- Docs: https://cc-ui.dev/docs/resizable.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/resizable.json`
- Import: `import { placeAt, placeAfterKey, useResizablePanel, ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable'`

## Sankey

A sankey shows where things come from and where they go.

- Docs: https://cc-ui.dev/docs/sankey.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Scatter chart

A scatter chart shows whether two numbers have to do with each other.

- Docs: https://cc-ui.dev/docs/scatter-chart.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Scroll area

A scroll area lets content scroll inside a fixed space, with a thin scrollbar that shows only while people use it.

- Docs: https://cc-ui.dev/docs/scroll-area.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/scroll-area.json`
- Import: `import { ScrollArea, ScrollBar, ScrollAreaPrimitive } from '@/components/ui/scroll-area'`

## Segmented control

A segmented control shows a few related choices side by side, with a white thumb on the one that is on.

- Docs: https://cc-ui.dev/docs/segmented-control.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/segmented-control.json`
- Import: `import { segmentedControlItemSizeClassNames, segmentedControlItemLayoutClassName, segmentedControlIndicatorSurfaceClassName, SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'`

## Select

A select lets people pick one option from a short list that opens over the page.

- Docs: https://cc-ui.dev/docs/select.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/select.json`
- Import: `import { Select, SelectFilter, selectTriggerVariants, selectTriggerIconClassName, SelectButton, SelectTrigger, SelectValue, SelectPopup, SelectSearch, SelectEmpty, SelectItem, SelectSeparator, SelectGroup, SelectLabel, SelectGroupLabel, SelectPrimitive, SelectContent } from '@/components/ui/select'`

## Separator

A separator divides content into groups with a thin line.

- Docs: https://cc-ui.dev/docs/separator.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/separator.json`
- Import: `import { Separator, SeparatorPrimitive } from '@/components/ui/separator'`

## Sheet

A sheet slides a full-height panel over the side of the page, for details or a task that needs room.

- Docs: https://cc-ui.dev/docs/sheet.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/sheet.json`
- Import: `import { SheetCreateHandle, Sheet, SheetPortal, SheetTrigger, SheetClose, SheetBackdrop, SheetViewport, SheetPopup, SheetHeader, SheetFooter, SheetTitle, SheetDescription, SheetPanel, SheetPrimitive, SheetOverlay, SheetContent } from '@/components/ui/sheet'`

## Sidebar

A sidebar holds the main navigation of an app. It folds away or to icons, and becomes a sheet on phones.

- Docs: https://cc-ui.dev/docs/sidebar.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/sidebar.json`
- Import: `import { SidebarContext, useSidebar, SidebarProvider, Sidebar, SidebarTrigger, SidebarRail, SidebarInset, SidebarInput, SidebarHeader, SidebarFooter, SidebarSeparator, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarMenuBadge, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton } from '@/components/ui/sidebar'`

## Skeleton

A skeleton holds the shape of content while it loads.

- Docs: https://cc-ui.dev/docs/skeleton.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/skeleton.json`
- Import: `import { Skeleton } from '@/components/ui/skeleton'`

## Slider

A slider sets a value inside a range when people drag a handle along a track.

- Docs: https://cc-ui.dev/docs/slider.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/slider.json`
- Import: `import { Slider, SliderValue, SliderPrimitive } from '@/components/ui/slider'`

## Sparkline

A sparkline is a tiny chart next to a number.

- Docs: https://cc-ui.dev/docs/sparkline.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`

## Spinner

A spinner shows that something is working when you can't tell how long it will take.

- Docs: https://cc-ui.dev/docs/spinner.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/spinner.json`
- Import: `import { Spinner } from '@/components/ui/spinner'`

## Stepper

A stepper leads people through a task in steps, and shows where they are.

- Docs: https://cc-ui.dev/docs/stepper.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/stepper.json`
- Import: `import { useSteps, Stepper, StepperItem, StepperTrigger, StepperMarker, StepperContent, StepperTitle, StepperNote, StepperPanel, StepperStatus } from '@/components/ui/stepper'`

## Switch

A switch turns a setting on or off, and the change applies at once.

- Docs: https://cc-ui.dev/docs/switch.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/switch.json`
- Import: `import { Switch, SwitchPrimitive } from '@/components/ui/switch'`

## Table

A table lines up records in rows and columns, so people can scan and compare them.

- Docs: https://cc-ui.dev/docs/table.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/table.json`
- Import: `import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption, firstColumnStays, headerStays } from '@/components/ui/table'`

## Tabs

Tabs split related content into panels and show one at a time, so people switch without leaving the page.

- Docs: https://cc-ui.dev/docs/tabs.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/tabs.json`
- Import: `import { Tabs, TabsList, TabsTab, TabsPanel, TabsPrimitive, TabsTrigger, TabsContent } from '@/components/ui/tabs'`

## Text editor

A text editor takes an answer, a note or a guide, with lists, links and bold words.

- Docs: https://cc-ui.dev/docs/text-editor.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/text-editor.json`
- Import: `import { linkOptions, useTextEditor, useWritten, TextEditor, TextEditorTools, TextEditorLine, TextEditorTool, TextEditorMore, TextEditorKind, TextEditorLink, TextEditorWords, TextEditorFooter, TextEditorLimit } from '@/components/ui/text-editor'`

## Textarea

A textarea takes text that runs over more than one line.

- Docs: https://cc-ui.dev/docs/textarea.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/textarea.json`
- Import: `import { Textarea, FieldPrimitive } from '@/components/ui/textarea'`

## Time field

A time field takes a time of the day, typed in any way or picked from a list.

- Docs: https://cc-ui.dev/docs/time-field.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/time-field.json`
- Import: `import { TimeField } from '@/components/ui/time-field'`

## Timeline

A timeline shows what happened to one thing, in order, and what comes next.

- Docs: https://cc-ui.dev/docs/timeline.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/timeline.json`
- Import: `import { Timeline, TimelineItem, TimelineMarker, TimelineContent, TimelineHeader, TimelineTitle, TimelineTime, TimelineNote } from '@/components/ui/timeline'`

## Toast

A toast confirms an action with a short message that slides in and leaves on its own.

- Docs: https://cc-ui.dev/docs/toast.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/toast.json`
- Import: `import { toastManager, anchoredToastManager, ToastProvider, AnchoredToastProvider, ToastPrimitive } from '@/components/ui/toast'`

## Toggle

A toggle is a button that stays pressed until people press it again.

- Docs: https://cc-ui.dev/docs/toggle.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/toggle.json`
- Import: `import { toggleVariants, Toggle, TogglePrimitive } from '@/components/ui/toggle'`

## Toggle group

A toggle group keeps a row of related toggles in step, so one press can release the others.

- Docs: https://cc-ui.dev/docs/toggle-group.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/toggle-group.json`
- Import: `import { ToggleGroupContext, ToggleGroup, ToggleGroupItem, ToggleGroupSeparator, ToggleGroupPrimitive } from '@/components/ui/toggle-group'`

## Toolbar

A toolbar groups the controls for one area in a single bar that people move through with the arrow keys.

- Docs: https://cc-ui.dev/docs/toolbar.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/toolbar.json`
- Import: `import { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator, ToolbarPrimitive } from '@/components/ui/toolbar'`

## Tooltip

A tooltip names a control when the pointer rests on it or the keyboard moves to it.

- Docs: https://cc-ui.dev/docs/tooltip.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/tooltip.json`
- Import: `import { TooltipCreateHandle, TooltipProvider, Tooltip, TooltipTrigger, TooltipPopup, TooltipPrimitive, TooltipContent } from '@/components/ui/tooltip'`

## Tree

A tree shows things that lie in other things, such as files in folders or servers in racks.

- Docs: https://cc-ui.dev/docs/tree.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/tree.json`
- Import: `import { checkedOf, toggleChecked, stepFrom, findFrom, Tree, TreeItem, TreeNote, TreeAction } from '@/components/ui/tree'`

## Treemap

A treemap shows what takes up the most room, in groups.

- Docs: https://cc-ui.dev/docs/treemap.md
- Install: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`
- Import: `import { Chart, RendererChart } from '@/components/ui/charts'`
