// Plain rules for the files people pick: what fits, what kind it is and how to write its size.

export type FileRules = {
  /** The same words as the accept attribute: image/*, .pdf or application/pdf. */
  accept?: string;
  /** The most bytes one file may have. */
  maxSize?: number;
  /** How many files still fit. */
  maxFiles?: number;
};

export type RefusedFile = { file: File; reason: 'type' | 'size' | 'count' | 'folder' };

type NamedFile = { name: string; type: string };

const rulesOf = (accept: string) =>
  accept
    .toLowerCase()
    .split(',')
    .map((rule) => rule.trim())
    .filter((rule) => rule !== '');

const keeps = ({ name, type }: NamedFile, rule: string) => {
  if (rule === '*' || rule === '*/*') return true;
  if (rule.startsWith('.')) return name.toLowerCase().endsWith(rule);
  return rule.endsWith('/*') ? type.startsWith(rule.slice(0, -1)) : type === rule;
};

export const isAccepted = (file: NamedFile, accept = '') => {
  const rules = rulesOf(accept);
  return rules.length === 0 || rules.some((rule) => keeps(file, rule));
};

const reasonFor = (
  file: File,
  { accept, maxSize = Infinity }: FileRules
): RefusedFile['reason'] | undefined => {
  if (!isAccepted(file, accept)) return 'type';
  return file.size > maxSize ? 'size' : undefined;
};

/** Splits files into those that fit and those that do not, each with its reason. */
export const sortFiles = (files: readonly File[], rules: FileRules = {}) => {
  const { maxFiles = Infinity } = rules;
  const read = files.map((file) => ({ file, reason: reasonFor(file, rules) }));
  const good = read.filter(({ reason }) => reason === undefined).map(({ file }) => file);
  const room = Math.max(0, maxFiles);
  const refused: RefusedFile[] = [
    ...read.flatMap(({ file, reason }) => (reason === undefined ? [] : [{ file, reason }])),
    ...good.slice(room).map((file) => ({ file, reason: 'count' as const })),
  ];
  return { fit: good.slice(0, room), refused };
};

const units = [
  { name: 'GB', bytes: 1_000_000_000, digits: 1 },
  { name: 'MB', bytes: 1_000_000, digits: 1 },
  { name: 'KB', bytes: 1000, digits: 0 },
];

/** 840 KB, 1.2 MB, 7.6 GB. Counts in thousands, as macOS and phones do. */
export const fileSize = (bytes: number, locale = 'en') => {
  const unit = units.find((one) => bytes >= one.bytes);
  if (unit === undefined) return `${bytes} B`;
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: unit.digits });
  return `${number.format(bytes / unit.bytes)} ${unit.name}`;
};

const endings = {
  image: ['avif', 'gif', 'heic', 'jpeg', 'jpg', 'png', 'svg', 'webp'],
  pdf: ['pdf'],
  sheet: ['csv', 'numbers', 'ods', 'xls', 'xlsx'],
  text: ['doc', 'docx', 'md', 'odt', 'pages', 'rtf', 'txt'],
  archive: ['7z', 'gz', 'rar', 'tar', 'zip'],
};

export type FileKind = keyof typeof endings | 'other';

const endingOf = (name: string) => (name.includes('.') ? (name.split('.').at(-1) ?? '') : '');

const kinds = Object.keys(endings) as (keyof typeof endings)[];

/** What to write on the tile of a file, and the kind that gives it a color. */
export const fileKind = (name: string): { kind: FileKind; label: string } => {
  const ending = endingOf(name).toLowerCase();
  return {
    kind: kinds.find((kind) => endings[kind].includes(ending)) ?? 'other',
    label: ending === '' ? 'FILE' : ending.slice(0, 4).toUpperCase(),
  };
};

export const hasFiles = (data: Pick<DataTransfer, 'types'> | null) =>
  data?.types.includes('Files') ?? false;

// A browser hands out the entries of a folder in parts, and an empty part is the last one.
const entriesIn = async (reader: FileSystemDirectoryReader): Promise<FileSystemEntry[]> => {
  const part = await new Promise<FileSystemEntry[]>((resolve, reject) => {
    reader.readEntries(resolve, reject);
  });
  return part.length === 0 ? [] : [...part, ...(await entriesIn(reader))];
};

const filesIn = async (entry: FileSystemEntry): Promise<File[]> => {
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) => {
      (entry as FileSystemFileEntry).file(resolve, reject);
    });
    return [file];
  }
  const inside = await entriesIn((entry as FileSystemDirectoryEntry).createReader());
  return (await Promise.all(inside.map(filesIn))).flat();
};

/**
 * Reads what people drop. The list of a drop is empty one moment later, so the entries are taken
 * before anything waits.
 */
export const readDrop = async ({ files, items }: DataTransfer, openFolders = false) => {
  const dropped = [...items]
    .filter(({ kind }) => kind === 'file')
    .map((item) => ({ entry: item.webkitGetAsEntry(), file: item.getAsFile() }));
  if (dropped.length === 0) return { files: [...files], folders: [] };

  const isFolder = ({ entry }: (typeof dropped)[number]) => entry?.isDirectory ?? false;
  const single = dropped.filter((one) => !isFolder(one)).flatMap(({ file }) => file ?? []);
  const folders = dropped.filter(isFolder);
  if (!openFolders) return { files: single, folders: folders.flatMap(({ file }) => file ?? []) };

  const inside = await Promise.all(folders.flatMap(({ entry }) => (entry ? [filesIn(entry)] : [])));
  return { files: [...single, ...inside.flat()], folders: [] };
};
