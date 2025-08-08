export function getIconByExtension(fileurl: string) {
  if (!fileurl || typeof fileurl !== 'string') return '/icons/file.svg'

  const ext = getFileExtension(fileurl);

  switch (ext) {
    case 'pdf':
      return '/icons/pdf-file.png';
    case 'docx':
    case 'doc':
      return '/icons/word-file.png';
    default:
      return '/icons/file.svg';
  }
}

function getFileExtension(fileurl: string): string | null {
  const parts = fileurl.split('.');
  if (parts.length > 1) {
    return parts.pop()?.toLowerCase() || null;
  }
  return null;
}

export const generatePagination = (currentPage: number, totalPages: number) => {
  // If there are no pages, return an empty array.
  if (totalPages <= 0) {
    return [];
  }

  // If the total number of pages is 5 or less,
  // display all pages without any ellipsis.
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  // If the current page is among the first 3 pages,
  // show the first 3, an ellipsis, and the last 2 pages.
  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages - 1, totalPages];
  }

  // If the current page is among the last 3 pages,
  // show the first 2, an ellipsis, and the last 3 pages.
  if (currentPage >= totalPages - 2) {
    return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
  }

  // If the current page is somewhere in the middle,
  // show the first page, an ellipsis, the current page and its neighbors,
  // another ellipsis, and the last page.
  return [
    1,
    '...',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    '...',
    totalPages,
  ];
};

export function extractFilePathFromPublicUrl(publicUrl: string): string | null {
  const parts = publicUrl.split('/object/public/');
  if (parts.length !== 2) return null;

  const url = parts[1].split('/').slice(1).join('/');
  console.log('Extracted file path:', url);
  return url;
}
