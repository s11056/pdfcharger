/**
 * Original English tool content written for PDFCharger
 *
 * Replaces the upstream copy in ./en.ts for the tools listed here. A tool with
 * an entry here is indexed by search engines (see src/config/indexing.ts), so
 * only add one once its copy is genuinely rewritten and checked against what
 * the tool actually does.
 */

import { ToolContent } from '@/types/tool';

export const toolContentEnOriginal: Record<string, ToolContent> = {
  // ==================== ORGANIZE ====================
  'merge-pdf': {
    title: 'Combine Files & Merge PDF',
    seoTitle: 'Merge PDF Files Online, Free and Without Uploading',
    metaDescription: 'Merge PDFs, photos, Word, Excel and PowerPoint files into one PDF in your browser. Drag to reorder, add bookmarks, no upload and no sign-up.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'merge pdf without uploading', 'combine word and pdf', 'merge images into pdf'],
    description: `
      <p>Merge PDF puts several files into a single PDF in the order you choose. It isn't limited to PDFs: you can drop in photos (JPG, PNG, WebP, BMP, TIFF, SVG), Word, Excel and PowerPoint files, OpenDocument files, CSV and plain text, and each one becomes pages in the finished document.</p>
      <p>That's useful because real paperwork is rarely all one format. A visa or job application might need a filled-in form, a scanned ID, a photo of a certificate and a cover letter written in Word. Instead of converting each one separately and then merging, you can do it in one step.</p>
      <h3>How the merge works</h3>
      <p>PDF pages are copied across as they are, so text stays selectable and nothing is re-compressed. Images are placed on pages at full resolution. Office documents are converted by a copy of LibreOffice that runs inside your browser, which is why the first Office file takes longer: the converter is downloaded once and then cached.</p>
      <p>If you tick <strong>Preserve bookmarks</strong>, each source file gets a bookmark named after it, so the reader can jump straight to "Passport scan" or "Payslip March" in a long bundle.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Password-protected PDFs need unlocking first with <a href="/en/tools/decrypt-pdf/">Decrypt PDF</a>.</li>
        <li>The merged file is roughly the size of the inputs added together. If it's too big for an upload form, run it through <a href="/en/tools/compress-pdf/">Compress PDF</a>.</li>
        <li>Your files are read and combined on your device. Nothing is sent to a server, so there is no queue and no waiting for an upload.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your files', description: 'Drag PDFs, images or Office documents onto the page, or click to choose them. You can add more at any point.' },
      { step: 2, title: 'Put them in order', description: 'Drag the file cards into the order they should appear. The first card becomes the first pages of the PDF.' },
      { step: 3, title: 'Choose bookmarks', description: 'Leave "Preserve bookmarks" on if you want a bookmark for each file, which makes long bundles easier to navigate.' },
      { step: 4, title: 'Merge and download', description: 'Click Merge Files to PDF. Non-PDF files are converted on the fly, then everything is joined and the PDF is ready to save.' },
    ],
    useCases: [
      { title: 'Application packs', description: 'Combine a form, ID scans, certificates and a cover letter into the single PDF that most online portals ask for.', icon: 'briefcase' },
      { title: 'Expense claims', description: 'Turn a pile of receipt photos and invoice PDFs into one file your finance team can check page by page.', icon: 'file-text' },
      { title: 'Course notes', description: 'Join lecture slides, handouts and your own typed notes into one document you can search and print.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Can I merge Word or Excel files with PDFs?', answer: 'Yes. Word (.docx, .doc, .odt, .rtf), Excel (.xlsx, .xls, .ods, .csv) and PowerPoint (.pptx, .ppt, .odp) files are converted to PDF pages in your browser and merged with everything else.' },
      { question: 'Does merging reduce quality?', answer: 'No. Existing PDF pages are copied without being re-compressed, and images are placed at their original resolution.' },
      { question: 'Why is the first Office file slow?', answer: 'Office files are converted by LibreOffice running in your browser. The converter is downloaded the first time you use it and cached afterwards, so later conversions start much faster.' },
      { question: 'Are my files uploaded?', answer: 'No. The merge happens on your own device, so your documents are never sent to a server.' },
    ],
  },

  'split-pdf': {
    title: 'Split PDF',
    seoTitle: 'Split PDF: By Page Range, Bookmark, or Every N Pages',
    metaDescription: 'Split a PDF by page ranges, odd/even pages, bookmarks, every N pages or into equal parts. Free, runs in your browser, download as ZIP.',
    keywords: ['split pdf', 'split pdf by pages', 'split pdf by bookmarks', 'separate pdf pages', 'split pdf into equal parts', 'pdf splitter'],
    description: `
      <p>Split PDF breaks one document into smaller ones. It offers six ways to decide where the cuts go, because "split this PDF" means different things depending on the file in front of you.</p>
      <h3>Choosing a split method</h3>
      <ul>
        <li><strong>Page range</strong>: type ranges such as <code>1-3, 7, 10-12</code> to pull out exactly those pages.</li>
        <li><strong>Even / odd</strong>: separate odd and even pages, which is handy for fixing double-sided scans that came out of the scanner in the wrong order.</li>
        <li><strong>Every page</strong>: one PDF per page, for example to file each page of a multi-invoice export separately.</li>
        <li><strong>Visual select</strong>: click page thumbnails when you'd rather see the pages than remember their numbers.</li>
        <li><strong>Bookmarks</strong>: cut at each bookmark, so a report with chapters becomes one file per chapter with no counting.</li>
        <li><strong>N equal parts / every N pages</strong>: break a large file into pieces that fit an upload limit or an email attachment size.</li>
      </ul>
      <p>When the split produces several files you can download them one at a time or together as a ZIP.</p>
      <h3>Good to know</h3>
      <p>Pages are copied, not re-rendered, so text, links and image quality are unchanged. Bookmark splitting needs the PDF to actually contain bookmarks; if it has none you'll get the whole document back as one file. To remove pages rather than export them, <a href="/en/tools/delete-pages/">Delete Pages</a> is quicker.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page or click to choose it. Page thumbnails load so you can see what you are working with.' },
      { step: 2, title: 'Pick a split method', description: 'Choose page ranges, odd/even, every page, visual selection, bookmarks, or a fixed number of parts.' },
      { step: 3, title: 'Set the details', description: 'Enter the ranges, click the pages you want, or set how many parts or pages per file you need.' },
      { step: 4, title: 'Split and download', description: 'Click Split PDF. Save each file individually or download them all as a ZIP.' },
    ],
    useCases: [
      { title: 'Upload limits', description: 'Break a 40 MB scan into four parts so each fits a portal that only accepts 10 MB per file.', icon: 'archive' },
      { title: 'One chapter at a time', description: 'Split a textbook or manual by its bookmarks and send students or colleagues only the chapter they need.', icon: 'book-open' },
      { title: 'Separate statements', description: 'Turn a bulk export of payslips or invoices into one PDF per page for filing.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Does splitting change the quality?', answer: 'No. Pages are copied into the new files as they are, so text stays selectable and images keep their resolution.' },
      { question: 'What happens if I choose bookmarks and the PDF has none?', answer: 'You get the whole PDF back as a single file. Use page ranges or every N pages instead.' },
      { question: 'Can I get all the parts at once?', answer: 'Yes. When there is more than one output file, a Download All as ZIP button appears.' },
      { question: 'Is there a page limit?', answer: 'There is no fixed limit. Very large files take longer and use more memory because everything runs on your own device.' },
    ],
  },

  'compress-pdf': {
    title: 'Compress PDF',
    seoTitle: 'Compress PDF: Reduce File Size or Hit an Exact KB Target',
    metaDescription: 'Shrink a PDF for email or an upload limit. Choose a quality level or type a target size in KB. Runs in your browser, so files are never uploaded.',
    keywords: ['compress pdf', 'reduce pdf size', 'compress pdf to 100kb', 'shrink pdf', 'make pdf smaller', 'compress pdf without uploading'],
    description: `
      <p>Compress PDF makes a file smaller so it fits an email attachment, a job portal or an exam form. You can either pick a quality level and let it do its best, or type a <strong>target file size</strong> in KB and let it work towards that number.</p>
      <h3>How it reaches a target size</h3>
      <p>Most of a PDF's weight is usually images, especially in scans and phone photos. The tool starts gently: it tidies the file structure and recompresses images at high quality, which is often enough on its own and leaves text sharp and selectable. If the file is still too big it lowers image quality step by step, and only as a last resort turns pages into images at a lower resolution. It stops at the first setting that fits, so you get the best quality that meets the limit.</p>
      <p>For common limits there are ready-made pages: <a href="/en/compress-pdf-to/100kb/">100 KB</a>, <a href="/en/compress-pdf-to/200kb/">200 KB</a>, <a href="/en/compress-pdf-to/500kb/">500 KB</a> and <a href="/en/compress-pdf-to/1mb/">1 MB</a>.</p>
      <h3>The three engines</h3>
      <ul>
        <li><strong>Standard</strong> packs the file's internal objects more tightly. Safe for any PDF.</li>
        <li><strong>Condense</strong> optimises the structure while keeping links and form fields working.</li>
        <li><strong>Photon</strong> turns each page into an image at the DPI you choose. It gives the biggest savings on scans, but text stops being selectable and links and forms are lost.</li>
      </ul>
      <h3>Good to know</h3>
      <p>A PDF that is mostly text is often already small, and won't shrink much. If you can't reach a very low target, remove pages you don't need with <a href="/en/tools/delete-pages/">Delete Pages</a> or split the file. You can compress up to 10 files at once and download them as a ZIP.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop one PDF, or up to ten for a batch, onto the page.' },
      { step: 2, title: 'Choose quality or a target size', description: 'Pick Low, Medium, High or Maximum quality, or type the size the file must be under, in KB.' },
      { step: 3, title: 'Pick an engine if you need to', description: 'Standard suits most files. Use Photon for heavy scans, knowing it makes pages into images.' },
      { step: 4, title: 'Compress and check', description: 'Click Compress. The original and new sizes are shown side by side before you download.' },
    ],
    useCases: [
      { title: 'Exam and job portals', description: 'Get a scanned certificate or mark sheet under the 100 KB or 200 KB limit many application forms set.', icon: 'graduation-cap' },
      { title: 'Email attachments', description: 'Bring a 30 MB report down to a size that mail servers will accept.', icon: 'mail' },
      { title: 'Archiving scans', description: 'Store years of scanned letters and receipts in far less space without making them unreadable.', icon: 'archive' },
    ],
    faq: [
      { question: 'Will the text still be selectable?', answer: 'Yes with Standard and Condense. With Photon, or if the target size forces the last-resort step, pages become images; run OCR PDF afterwards if you need searchable text.' },
      { question: 'Why did my file barely shrink?', answer: 'Text-only PDFs are already compact. The big savings come from images. Removing pages or lowering the target quality are the remaining options.' },
      { question: 'Can it hit an exact size like 100 KB?', answer: 'It aims for the highest quality that comes in under the size you type. For very large scans with many pages, the limit may be impossible without removing pages.' },
      { question: 'Is the file uploaded to compress it?', answer: 'No. Compression runs in your browser using WebAssembly, so the document stays on your device.' },
    ],
  },

  'organize-pdf': {
    title: 'Organize PDF',
    seoTitle: 'Reorder PDF Pages: Drag, Duplicate or Delete',
    metaDescription: 'Rearrange the pages of a PDF by dragging thumbnails. Duplicate, delete or reverse pages, then save. Free and private, nothing is uploaded.',
    keywords: ['reorder pdf pages', 'rearrange pdf pages', 'organize pdf', 'move pages in pdf', 'sort pdf pages', 'reverse pdf page order'],
    description: `
      <p>Organize PDF shows every page as a thumbnail so you can put them in the right order by dragging. It's the tool to use when a scan came out jumbled, a merged file has sections in the wrong place, or you want to move an appendix to the end.</p>
      <p>Besides moving pages you can <strong>duplicate</strong> a page (useful for a form that needs two copies of the same sheet), <strong>delete</strong> pages you don't want, and <strong>reverse</strong> the whole order in one click, which fixes documents scanned back-to-front.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Nothing changes until you click Apply Changes, and Reset Order puts everything back if you change your mind.</li>
        <li>Pages are moved, not re-rendered, so quality is unchanged.</li>
        <li>A PDF must keep at least one page, so the last page can't be deleted.</li>
        <li>To sort odd and even pages from a one-sided scan of a double-sided document, <a href="/en/tools/alternate-merge/">Alternate Merge</a> is faster than dragging pages one by one.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page. Every page appears as a thumbnail.' },
      { step: 2, title: 'Drag pages into place', description: 'Drag a thumbnail to its new position, or use the arrows to nudge it one step.' },
      { step: 3, title: 'Duplicate, delete or reverse', description: 'Use the buttons on each page, or Reverse Order for the whole document.' },
      { step: 4, title: 'Apply and download', description: 'Click Apply Changes and save the reordered PDF.' },
    ],
    useCases: [
      { title: 'Fixing scans', description: 'Put pages back in order after a document was fed into the scanner in the wrong sequence.', icon: 'scan' },
      { title: 'Restructuring reports', description: 'Move the summary to the front and the appendices to the back before sending a report.', icon: 'layout' },
      { title: 'Preparing forms', description: 'Duplicate a sheet that must be filled in twice, and drop the instruction pages you do not need.', icon: 'copy' },
    ],
    faq: [
      { question: 'Can I undo a change?', answer: 'Yes. Until you click Apply Changes, Reset Order restores the original order.' },
      { question: 'Can I move pages between two different PDFs?', answer: 'Merge the two files first with Merge PDF, then reorder the pages of the combined document here.' },
      { question: 'Does reordering affect links or bookmarks?', answer: 'Page content is unchanged. Bookmarks that point to a page may point to its new position or need recreating, depending on how the original file was built.' },
    ],
  },

  'delete-pages': {
    title: 'Delete Pages',
    seoTitle: 'Delete Pages from a PDF',
    metaDescription: 'Remove blank, duplicate or unwanted pages from a PDF. Click thumbnails or type ranges like 2, 5-7. Free, in your browser, no upload.',
    keywords: ['delete pdf pages', 'remove pages from pdf', 'delete page from pdf', 'remove blank page pdf', 'pdf page remover'],
    description: `
      <p>Delete Pages removes the pages you don't want and saves the rest as a new PDF. Select pages by clicking their thumbnails, or type numbers and ranges such as <code>1, 3-5, 8</code> if you already know them.</p>
      <p>It's one of the quickest ways to make a file smaller and tidier: drop the blank backs of a double-sided scan, the terms and conditions pages nobody asked for, or the duplicate page that crept into a merge.</p>
      <h3>Good to know</h3>
      <ul>
        <li>The original file on your device isn't touched; you download a new copy without the deleted pages.</li>
        <li>At least one page has to remain.</li>
        <li>If you have a lot of blank pages, <a href="/en/tools/remove-blank-pages/">Remove Blank Pages</a> finds them for you.</li>
        <li>To keep a few pages and drop the rest, <a href="/en/tools/extract-pages/">Extract Pages</a> is the same job from the other side.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page. Thumbnails of every page appear.' },
      { step: 2, title: 'Select pages to remove', description: 'Click the pages you want gone, or type numbers and ranges in the box.' },
      { step: 3, title: 'Delete and download', description: 'Click Delete Pages and save the shorter PDF.' },
    ],
    useCases: [
      { title: 'Cleaning up scans', description: 'Remove blank backs and test pages from a stack of scanned paper.', icon: 'scan' },
      { title: 'Meeting size limits', description: 'Drop unneeded pages so a file fits under an upload or email limit without lowering quality.', icon: 'archive' },
      { title: 'Sharing only what matters', description: 'Take out internal notes or pricing pages before sending a document to a client.', icon: 'shield' },
    ],
    faq: [
      { question: 'Can I get deleted pages back?', answer: 'Your original file is unchanged, so you can always start again from it. The downloaded copy simply does not contain the deleted pages.' },
      { question: 'Does deleting pages remove hidden data on those pages?', answer: 'Yes. The pages and their content are not copied into the new file.' },
      { question: 'Is there a faster way to find blank pages?', answer: 'Remove Blank Pages detects nearly empty pages automatically.' },
    ],
  },

  'extract-pages': {
    title: 'Extract Pages',
    seoTitle: 'Extract Pages from a PDF into a New File',
    metaDescription: 'Pull selected pages out of a PDF into a new document. Click thumbnails or type ranges, including odd or even. Free and private.',
    keywords: ['extract pages from pdf', 'save pages of pdf', 'pdf page extractor', 'copy pages from pdf', 'extract odd pages pdf'],
    description: `
      <p>Extract Pages copies the pages you choose into a brand-new PDF, leaving the original as it was. Click thumbnails to pick pages, or type a selection such as <code>1-5, 8, 10-12</code>. The words <code>odd</code> and <code>even</code> also work.</p>
      <p>Use it when you need part of a document rather than all of it: the signature page of a contract, the two pages of a bank statement a landlord asked for, or a single chapter from a long report.</p>
      <h3>Extract, split or delete?</h3>
      <p>Extract gives you <em>one</em> file containing your selection. If you want several files out of one PDF, use <a href="/en/tools/split-pdf/">Split PDF</a>. If it's easier to say which pages you don't want, use <a href="/en/tools/delete-pages/">Delete Pages</a>.</p>
      <p>Pages are copied, not re-rendered, so the extracted pages look and behave exactly like the originals.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page to load its thumbnails.' },
      { step: 2, title: 'Choose pages', description: 'Click the pages you need, or type ranges such as 2-4, 9 or odd.' },
      { step: 3, title: 'Extract and download', description: 'Click Extract Pages to get a new PDF with just those pages.' },
    ],
    useCases: [
      { title: 'Sending proof', description: 'Share only the statement or payslip pages a landlord or lender asked for, not the whole document.', icon: 'file-check' },
      { title: 'Signature pages', description: 'Pull the pages that need signing out of a long contract.', icon: 'file-signature' },
      { title: 'Study packs', description: 'Take the relevant chapters from several long PDFs to build a shorter revision pack.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Does the original PDF change?', answer: 'No. You download a new file; the original stays as it was.' },
      { question: 'Can I extract odd or even pages only?', answer: 'Yes. Type odd or even in the page range box, or use the Odd and Even buttons.' },
      { question: 'Will the extracted pages keep their quality?', answer: 'Yes. They are copied exactly, with text, images and links intact.' },
    ],
  },

  'rotate-pdf': {
    title: 'Rotate PDF',
    seoTitle: 'Rotate PDF Pages and Save Them That Way',
    metaDescription: 'Turn sideways or upside-down PDF pages and save the fix permanently. Rotate one page, odd/even pages or all pages. Free, no upload.',
    keywords: ['rotate pdf', 'rotate pdf pages', 'turn pdf sideways', 'rotate pdf and save', 'fix upside down pdf', 'rotate single page pdf'],
    description: `
      <p>Rotate PDF turns pages by 90° or 180° and saves the new orientation into the file, so it opens the right way up for everyone, not just in your own viewer.</p>
      <p>You can rotate pages one at a time by clicking the buttons on their thumbnails, or apply a rotation to all pages, odd pages only or even pages only. Odd/even is the quick fix for double-sided scans where every second page came out upside down.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Rotation is lossless: the page content isn't re-rendered, so text stays sharp and selectable.</li>
        <li>Rotating in a PDF viewer often only changes your view, not the file. Saving here changes the file itself.</li>
        <li>For a scan that's only slightly crooked, try <a href="/en/tools/deskew-pdf/">Deskew PDF</a> or <a href="/en/tools/rotate-custom/">Rotate by Custom Degrees</a> instead.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page to see every page as a thumbnail.' },
      { step: 2, title: 'Rotate pages', description: 'Click the rotate buttons on individual pages, or rotate all, odd or even pages at once.' },
      { step: 3, title: 'Save', description: 'Click Rotate PDF and download the corrected file.' },
    ],
    useCases: [
      { title: 'Phone scans', description: 'Fix pages that a scanning app saved sideways.', icon: 'smartphone' },
      { title: 'Mixed orientation reports', description: 'Turn wide tables and charts to landscape while keeping text pages portrait.', icon: 'bar-chart' },
      { title: 'Double-sided scans', description: 'Flip every even page in one go when the back sides came out upside down.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Will rotating reduce quality?', answer: 'No. Rotation changes an instruction in the file rather than redrawing the page, so nothing is lost.' },
      { question: 'Can I rotate just one page?', answer: 'Yes. Use the rotate buttons on that page\'s thumbnail.' },
      { question: 'Why does my viewer show the page rotated but the file does not stay that way?', answer: 'Many viewers only rotate the on-screen view. This tool writes the rotation into the PDF so it stays when you send it.' },
    ],
  },

  'crop-pdf': {
    title: 'Crop PDF',
    seoTitle: 'Crop PDF Margins and Pages',
    metaDescription: 'Trim white margins or crop PDF pages to the area you need. Drag to set the crop, apply it to one page or all. Free, private, in your browser.',
    keywords: ['crop pdf', 'trim pdf margins', 'crop pdf pages', 'remove white space pdf', 'pdf cropper'],
    description: `
      <p>Crop PDF trims pages to the area you mark. Drag the crop box over a page preview, or type exact top, bottom, left and right margins, then apply it to that page or to every page.</p>
      <p>Wide margins waste space on small screens and e-readers, and some documents have printer marks or scanner borders you'd rather not see. Cropping makes the content fill the page.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Zoom in to place the edges precisely; fullscreen mode helps on large pages.</li>
        <li>Cropping changes the visible page area. Depending on the file, content outside the crop can still exist in the PDF, so don't use cropping to hide sensitive information. Use <a href="/en/tools/redact-pdf/">Redact PDF</a> for that.</li>
        <li>For printing, see our guide to <a href="/en/blog/crop-pdf-margins-for-printing/">cropping margins for print</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page to open a preview.' },
      { step: 2, title: 'Mark the crop', description: 'Drag the crop box, or type exact margin values for each edge.' },
      { step: 3, title: 'Choose pages', description: 'Leave "Apply to all pages" on for a uniform crop, or turn it off to crop pages individually.' },
      { step: 4, title: 'Crop and download', description: 'Click Crop PDF and save the trimmed file.' },
    ],
    useCases: [
      { title: 'Reading on small screens', description: 'Remove wide margins so text is larger on phones, tablets and e-readers.', icon: 'tablet' },
      { title: 'Cleaning scans', description: 'Trim dark scanner edges and punch-hole shadows from scanned pages.', icon: 'scan' },
      { title: 'Print layouts', description: 'Cut away crop marks and bleed before printing on a normal office printer.', icon: 'printer' },
    ],
    faq: [
      { question: 'Is cropped content deleted?', answer: 'Not always. Cropping hides the area outside the box, but the content can remain in the file. To permanently remove content, use Redact PDF.' },
      { question: 'Can I crop each page differently?', answer: 'Yes. Turn off "Apply to all pages" and set the crop for each page.' },
      { question: 'Does cropping lower the quality?', answer: 'No. The page is not re-rendered; only its visible area changes.' },
    ],
  },

  'page-numbers': {
    title: 'Page Numbers',
    seoTitle: 'Add Page Numbers to a PDF',
    metaDescription: 'Number PDF pages as 1, 2, 3, Roman numerals or "Page X of Y". Choose position, start number, font and skip the cover. Free and private.',
    keywords: ['add page numbers to pdf', 'number pdf pages', 'pdf page numbering', 'page x of y pdf', 'roman numeral page numbers pdf'],
    description: `
      <p>Add Page Numbers stamps a number on each page of a PDF. Choose plain numbers, Roman numerals or "Page X of Y", or build your own format with <code>{page}</code> and <code>{total}</code>, plus any prefix or suffix you like.</p>
      <h3>Options that matter in practice</h3>
      <ul>
        <li><strong>Position</strong>: top or bottom, left, centre or right.</li>
        <li><strong>Start number</strong>: begin at 5 if this PDF continues an earlier document.</li>
        <li><strong>Skip first page</strong>: leave the cover unnumbered.</li>
        <li><strong>Odd/even positions</strong>: put numbers on the outside edge of each page for double-sided printing, so they're always on the edge you see when flicking through.</li>
        <li><strong>Font size, colour and margin</strong>: match the look of the document.</li>
      </ul>
      <p>A live preview shows exactly where the number will land before you save. Numbers are added as real text on top of the page, so the existing content isn't changed.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page to see a preview.' },
      { step: 2, title: 'Pick a format and position', description: 'Choose 1, 2, 3, Roman numerals, Page X of Y or a custom format, and where on the page it goes.' },
      { step: 3, title: 'Fine-tune', description: 'Set the start number, skip the cover, or use different positions for odd and even pages.' },
      { step: 4, title: 'Apply and download', description: 'Click Add Page Numbers and save the numbered PDF.' },
    ],
    useCases: [
      { title: 'Theses and dissertations', description: 'Number the main text while leaving the title page clean.', icon: 'graduation-cap' },
      { title: 'Legal bundles', description: 'Add "Page X of Y" so every page of a bundle can be referred to precisely.', icon: 'scale' },
      { title: 'Printed booklets', description: 'Put numbers on the outer edge of alternating pages for double-sided printing.', icon: 'printer' },
    ],
    faq: [
      { question: 'Can I start numbering from a number other than 1?', answer: 'Yes. Set the Start Number to whatever the first numbered page should show.' },
      { question: 'Can I leave the cover page without a number?', answer: 'Yes. Tick "Skip first page".' },
      { question: 'Will numbers cover my content?', answer: 'Use the preview and the margin setting to place the number in empty space. It is drawn on top of the page, so check pages with content close to the edge.' },
    ],
  },

  'add-watermark': {
    title: 'Add Watermark',
    seoTitle: 'Add a Watermark to a PDF (Text or Image)',
    metaDescription: 'Stamp CONFIDENTIAL, DRAFT or your logo on PDF pages. Set position, angle, size and opacity. Free, and your document never leaves your device.',
    keywords: ['add watermark to pdf', 'pdf watermark', 'watermark pdf free', 'confidential watermark pdf', 'add logo to pdf'],
    description: `
      <p>Add Watermark places text such as <em>CONFIDENTIAL</em>, <em>DRAFT</em> or <em>COPY</em>, or an image like your logo, across the pages of a PDF.</p>
      <p>You control the position (centre, diagonal or any corner), the angle, font size, colour and opacity. A low opacity diagonal watermark marks a document clearly without making it hard to read; a small corner logo brands it without getting in the way.</p>
      <h3>Why watermark?</h3>
      <ul>
        <li>Make it obvious a document is a draft before it's approved.</li>
        <li>Discourage people from forwarding confidential material.</li>
        <li>Add a "copy for [purpose]" line to ID documents you send to a landlord or employer, so the copy is less useful to anyone else.</li>
      </ul>
      <h3>Good to know</h3>
      <p>A watermark is added on top of the page. It deters casual misuse but someone with editing software can still remove it. For stronger protection, combine it with <a href="/en/tools/flatten-pdf/">Flatten PDF</a> and <a href="/en/tools/encrypt-pdf/">Encrypt PDF</a>. Image watermarks accept PNG and JPG; a PNG with a transparent background looks best.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the document onto the page.' },
      { step: 2, title: 'Choose text or image', description: 'Type your watermark text or select a PNG/JPG logo.' },
      { step: 3, title: 'Style it', description: 'Pick the position, angle, size, colour and opacity until the preview looks right.' },
      { step: 4, title: 'Apply and download', description: 'Add the watermark and save the new PDF.' },
    ],
    useCases: [
      { title: 'Drafts', description: 'Mark versions that are not final so nobody signs or publishes the wrong one.', icon: 'edit' },
      { title: 'ID copies', description: 'Add a purpose line across a scanned passport or licence before you send it.', icon: 'shield' },
      { title: 'Branding', description: 'Put your logo on price lists, portfolios and proposals.', icon: 'award' },
    ],
    faq: [
      { question: 'Can the watermark be removed?', answer: 'Someone with PDF editing software may be able to. Flattening and encrypting the PDF afterwards makes that harder.' },
      { question: 'Can I use my logo?', answer: 'Yes. Choose Image Watermark and select a PNG or JPG file.' },
      { question: 'Will the watermark hide the text underneath?', answer: 'Not if you lower the opacity. Around 20–30% is usually readable and still clearly visible.' },
    ],
  },

  'edit-pdf': {
    title: 'Edit PDF',
    seoTitle: 'Edit PDF Online: Text, Highlights, Drawings and Images',
    metaDescription: 'Change existing text, highlight, draw, add images and shapes, or redact areas of a PDF in your browser. Free, no sign-up, nothing uploaded.',
    keywords: ['edit pdf', 'pdf editor online free', 'edit text in pdf', 'annotate pdf', 'highlight pdf', 'add image to pdf'],
    description: `
      <p>Edit PDF opens your document in a full editor in the browser. You can change existing text, add new text boxes, highlight, underline or strike through, draw freehand, add rectangles, circles and arrows, insert images, and black out areas with the redact tool.</p>
      <h3>Changing existing text</h3>
      <p>Click into a line or paragraph and type. The editor tries to reuse the font already in the PDF so your changes match. When that isn't possible (some PDFs only include the characters they originally used), it falls back to a similar font and tells you, so you can check the spacing before saving. If replacement text is longer than the original area, you'll get a warning to review the layout.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Editing a PDF that has a certificate-based digital signature invalidates that signature, and the editor warns you about this.</li>
        <li>Redacted areas are permanently removed when you save. For whole-document redaction or searching for names and numbers, <a href="/en/tools/find-and-redact/">Find and Redact</a> is more thorough.</li>
        <li>Scanned PDFs are pictures of text. Run <a href="/en/tools/ocr-pdf/">OCR PDF</a> first to make the text editable.</li>
        <li>Undo and redo work for text changes, so you can experiment safely.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Open your PDF', description: 'Drop the file onto the page. It opens in the editor with a toolbar above it.' },
      { step: 2, title: 'Pick a tool', description: 'Choose text, highlight, draw, shapes, image or redact from the toolbar.' },
      { step: 3, title: 'Make your changes', description: 'Click on the page to type, mark up or place items. Use undo if something goes wrong.' },
      { step: 4, title: 'Save', description: 'Click Save & Download to get the edited PDF.' },
    ],
    useCases: [
      { title: 'Fixing typos', description: 'Correct a date, name or figure without going back to the original Word file.', icon: 'edit' },
      { title: 'Reviewing documents', description: 'Highlight and annotate a contract or paper before sending comments back.', icon: 'search' },
      { title: 'Filling non-fillable forms', description: 'Type onto forms that were never set up with fields, and add a signature image.', icon: 'clipboard' },
    ],
    faq: [
      { question: 'Can I edit text that is already in the PDF?', answer: 'Yes, for PDFs with real text. For scans, run OCR PDF first.' },
      { question: 'Why does my edited text look slightly different?', answer: 'Some PDFs only contain the characters they originally used. When a needed character is missing, a similar fallback font is used and you are warned so you can check it.' },
      { question: 'Is the redact tool permanent?', answer: 'Yes. Redacted areas are removed when the PDF is saved and cannot be recovered from the new file.' },
      { question: 'Does the editor upload my file?', answer: 'No. The editor runs entirely in your browser.' },
    ],
  },

  // ==================== CONVERT TO PDF ====================
  'jpg-to-pdf': {
    title: 'JPG to PDF',
    seoTitle: 'JPG to PDF: Turn Photos into One PDF',
    metaDescription: 'Convert JPG photos into a PDF. Reorder images, pick page size, orientation and margins. Free, works on phone or computer, nothing uploaded.',
    keywords: ['jpg to pdf', 'convert jpg to pdf', 'photo to pdf', 'images to pdf', 'jpeg to pdf', 'combine jpg into pdf'],
    description: `
      <p>JPG to PDF turns one photo or a whole batch into a single PDF, one image per page, in the order you set by dragging.</p>
      <p>It's the usual way to send photos of paper documents: forms, receipts, handwritten notes, certificates. Many websites accept PDF but not images, and a single PDF is easier to send and file than ten separate photos.</p>
      <h3>Page options</h3>
      <ul>
        <li><strong>Page size</strong>: A4, Letter and others, or <em>Fit to Image</em> so each page is exactly the photo's size.</li>
        <li><strong>Orientation</strong>: Auto matches each photo, or force portrait or landscape.</li>
        <li><strong>Margins</strong>: none, small, medium or large.</li>
        <li><strong>Fit mode</strong>: fit the whole image on the page, fill the page, or keep the original size.</li>
      </ul>
      <h3>Good to know</h3>
      <p>Phone photos are large, so a PDF of many photos can be big. <a href="/en/tools/compress-pdf/">Compress PDF</a> brings it down. To make the text in photographed pages searchable, run <a href="/en/tools/ocr-pdf/">OCR PDF</a> on the result. iPhone HEIC photos are handled by <a href="/en/tools/heic-to-pdf/">HEIC to PDF</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your photos', description: 'Drop JPG files onto the page or choose them from your phone or computer.' },
      { step: 2, title: 'Order them', description: 'Drag the images into the order the pages should follow.' },
      { step: 3, title: 'Set page options', description: 'Choose page size, orientation, margins and fit mode.' },
      { step: 4, title: 'Convert', description: 'Click Convert to PDF and download the file.' },
    ],
    useCases: [
      { title: 'Document photos', description: 'Turn photos of a signed form into a PDF you can email or upload.', icon: 'smartphone' },
      { title: 'Receipts', description: 'Collect a month of receipt photos into one PDF for an expense claim.', icon: 'file-text' },
      { title: 'Homework and notes', description: 'Submit photographed handwritten work as a single PDF.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'How many photos can I convert at once?', answer: 'As many as your device can handle. Very large batches take longer because everything runs locally.' },
      { question: 'Will my photos lose quality?', answer: 'Images are placed in the PDF without unnecessary recompression. Use Compress PDF afterwards only if you need a smaller file.' },
      { question: 'Does it work on a phone?', answer: 'Yes. Open the page in your phone\'s browser and choose photos from your gallery.' },
    ],
  },

  'image-to-pdf': {
    title: 'Image to PDF',
    seoTitle: 'Image to PDF: Convert JPG, PNG, WebP, HEIC and More',
    metaDescription: 'Convert JPG, PNG, WebP, BMP, TIFF, SVG and HEIC images into one PDF. Reorder pages, set size and margins. Free and private, in your browser.',
    keywords: ['image to pdf', 'convert images to pdf', 'png to pdf', 'webp to pdf', 'pictures to pdf', 'multiple images to pdf'],
    description: `
      <p>Image to PDF accepts almost any image you have, including JPG, PNG, WebP, BMP, TIFF, SVG and iPhone HEIC photos, and puts them into one PDF in the order you choose. You can mix formats in the same batch.</p>
      <p>That matters when images come from different places: a screenshot (PNG), a phone photo (HEIC or JPG), a downloaded image (WebP) and a diagram (SVG) can all end up in one tidy document.</p>
      <h3>Layout options</h3>
      <p>Choose a standard page size or fit each page to its image, set orientation and margins, and decide whether images should fit the page, fill it, or keep their original size. You can centre images and set the export quality for SVG drawings.</p>
      <h3>Good to know</h3>
      <p>SVG files are vector drawings; they're rendered at the quality you pick, so choose a higher setting for diagrams that will be printed. If the resulting file is large, use <a href="/en/tools/compress-pdf/">Compress PDF</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add images', description: 'Drop any mix of JPG, PNG, WebP, BMP, TIFF, SVG or HEIC files onto the page.' },
      { step: 2, title: 'Arrange', description: 'Drag images into the order you want the pages in.' },
      { step: 3, title: 'Choose layout', description: 'Set page size, orientation, margins and how images fit the page.' },
      { step: 4, title: 'Convert', description: 'Click Convert to PDF and save the result.' },
    ],
    useCases: [
      { title: 'Screenshots', description: 'Collect screenshots of an issue or a conversation into one PDF for a report or complaint.', icon: 'monitor' },
      { title: 'Portfolios', description: 'Combine artwork and photos in different formats into a portfolio PDF.', icon: 'image' },
      { title: 'Mixed-source documents', description: 'Put scans, phone photos and downloaded images of a document into one file.', icon: 'layers' },
    ],
    faq: [
      { question: 'Can I mix different image formats?', answer: 'Yes. JPG, PNG, WebP, BMP, TIFF, SVG and HEIC can all go into the same PDF.' },
      { question: 'Are transparent PNGs supported?', answer: 'Yes. Transparent areas appear as the page background.' },
      { question: 'Are my images uploaded?', answer: 'No. Conversion happens in your browser.' },
    ],
  },

  'heic-to-pdf': {
    title: 'HEIC to PDF',
    seoTitle: 'HEIC to PDF: Convert iPhone Photos to PDF',
    metaDescription: 'Turn iPhone HEIC photos into a PDF any website or printer accepts. Combine many photos into one file. Free, on any device, no upload.',
    keywords: ['heic to pdf', 'convert heic to pdf', 'iphone photo to pdf', 'heif to pdf', 'heic converter'],
    description: `
      <p>iPhones save photos as HEIC by default. It's an efficient format, but many websites, Windows apps and printers don't accept it. HEIC to PDF converts those photos into a standard PDF that opens everywhere.</p>
      <p>You can add many photos at once (.heic or .heif) and they'll be combined into one PDF, one photo per page. If you also have JPG or PNG images to include, use <a href="/en/tools/image-to-pdf/">Image to PDF</a>, which accepts HEIC alongside other formats.</p>
      <h3>Why convert in the browser?</h3>
      <p>The photos people convert are often of ID cards, signed forms or medical letters. This tool decodes HEIC on your own device, so those images aren't sent to a conversion server. It works on Windows, Mac, Android and iPhone alike.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Photos are large; use <a href="/en/tools/compress-pdf/">Compress PDF</a> for upload limits.</li>
        <li>Our longer guide covers <a href="/en/blog/best-free-heic-to-pdf-converter/">what to look for in a HEIC converter</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add HEIC photos', description: 'Choose photos from your iPhone or drop .heic files from your computer.' },
      { step: 2, title: 'Order them', description: 'Drag the photos into the order you want.' },
      { step: 3, title: 'Convert', description: 'Click Convert to PDF.' },
      { step: 4, title: 'Download', description: 'Save the PDF to your device.' },
    ],
    useCases: [
      { title: 'Online applications', description: 'Upload photographed documents to portals that reject HEIC files.', icon: 'globe' },
      { title: 'Printing', description: 'Print iPhone photos of documents from a Windows PC or office printer.', icon: 'printer' },
      { title: 'Sharing with anyone', description: 'Send photos in a format every device can open.', icon: 'mail' },
    ],
    faq: [
      { question: 'What is a HEIC file?', answer: 'HEIC (High Efficiency Image Container) is the photo format iPhones use by default. It is smaller than JPG at similar quality but is not supported everywhere.' },
      { question: 'Can I convert several photos into one PDF?', answer: 'Yes. Add them all and they become pages of one PDF.' },
      { question: 'Do I need to change my iPhone camera settings?', answer: 'No. You can keep shooting in HEIC and convert only the photos that need to be PDFs.' },
    ],
  },

  'word-to-pdf': {
    title: 'Word to PDF',
    seoTitle: 'Word to PDF: Convert DOCX Without Uploading',
    metaDescription: 'Convert Word documents (.docx, .doc, .odt, .rtf) to PDF in your browser using a built-in LibreOffice engine. Free, private, no account.',
    keywords: ['word to pdf', 'docx to pdf', 'convert word to pdf', 'doc to pdf', 'odt to pdf', 'word to pdf without uploading'],
    description: `
      <p>Word to PDF converts .docx, .doc, .odt and .rtf files into PDF. The conversion is done by LibreOffice, the open-source office suite, compiled to run inside your browser, so the document never leaves your computer.</p>
      <p>A PDF looks the same on every device and can't be accidentally edited, which is why CVs, cover letters, assignments and contracts are usually sent as PDF rather than Word files.</p>
      <h3>What to expect</h3>
      <ul>
        <li><strong>First conversion is slower.</strong> The converter is a large download the first time. After that it's cached and starts quickly.</li>
        <li><strong>Fonts.</strong> If your document uses a font that isn't available in the converter, a similar font is substituted, which can shift line breaks slightly. Standard fonts convert faithfully.</li>
        <li><strong>Layout.</strong> Headings, tables, images, headers and footers carry across. Complex documents with unusual layout tricks are worth a quick check before sending.</li>
      </ul>
      <p>To go the other way, use <a href="/en/tools/pdf-to-docx/">PDF to Word</a>. To combine several Word files into one PDF, <a href="/en/tools/merge-pdf/">Merge PDF</a> accepts Word files directly.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your document', description: 'Drop a .docx, .doc, .odt or .rtf file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF. The first time, wait for the converter to load.' },
      { step: 3, title: 'Check and download', description: 'Save the PDF and give it a quick look, especially if the document uses unusual fonts.' },
    ],
    useCases: [
      { title: 'Job applications', description: 'Send your CV as a PDF so it looks exactly as you designed it.', icon: 'briefcase' },
      { title: 'Assignments', description: 'Submit coursework in the PDF format most learning platforms prefer.', icon: 'graduation-cap' },
      { title: 'Contracts', description: 'Turn a finished agreement into a PDF before sending it for signing.', icon: 'file-signature' },
    ],
    faq: [
      { question: 'Do I need Microsoft Word installed?', answer: 'No. The conversion uses LibreOffice running in your browser.' },
      { question: 'Why does the first conversion take longer?', answer: 'The converter is downloaded the first time and cached. Later conversions start much faster.' },
      { question: 'Why do some line breaks differ from Word?', answer: 'Usually because a font used in the document is not available and a close substitute was used. Using common fonts avoids this.' },
      { question: 'Is my document uploaded?', answer: 'No. It is converted on your device.' },
    ],
  },

  'excel-to-pdf': {
    title: 'Excel to PDF',
    seoTitle: 'Excel to PDF: Convert Spreadsheets Privately',
    metaDescription: 'Convert Excel (.xlsx, .xls), OpenDocument (.ods) and CSV files to PDF in your browser. Free, no upload, no account needed.',
    keywords: ['excel to pdf', 'xlsx to pdf', 'convert spreadsheet to pdf', 'csv to pdf', 'xls to pdf'],
    description: `
      <p>Excel to PDF turns spreadsheets into PDFs you can send to people who don't need, or shouldn't have, the editable file. It accepts .xlsx, .xls, .ods and .csv, and converts them with LibreOffice running inside your browser.</p>
      <p>Spreadsheets often contain salaries, prices, customer lists or accounts. Converting locally means that data stays on your computer.</p>
      <h3>Tips for a clean PDF</h3>
      <ul>
        <li>Set the <strong>print area</strong> and <strong>page orientation</strong> in your spreadsheet first. Wide sheets usually look better in landscape.</li>
        <li>Hide working columns you don't want in the PDF before converting.</li>
        <li>Each sheet in the workbook becomes pages in the PDF.</li>
        <li>The first conversion downloads the converter; later ones are faster.</li>
      </ul>
      <p>Need the data back out of a PDF? <a href="/en/tools/pdf-to-excel/">PDF to Excel</a> extracts tables into a spreadsheet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your spreadsheet', description: 'Drop an .xlsx, .xls, .ods or .csv file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF and wait for the converter on first use.' },
      { step: 3, title: 'Download', description: 'Save the PDF and check that wide sheets fit as you expected.' },
    ],
    useCases: [
      { title: 'Sending invoices and quotes', description: 'Share a fixed copy of figures that the recipient cannot change.', icon: 'file-text' },
      { title: 'Reports', description: 'Turn monthly figures into a PDF for a board pack or email.', icon: 'bar-chart' },
      { title: 'Timetables and rotas', description: 'Publish a schedule that prints the same for everyone.', icon: 'grid' },
    ],
    faq: [
      { question: 'Are all sheets converted?', answer: 'Yes, each sheet in the workbook becomes part of the PDF. Hide or delete sheets you do not want first.' },
      { question: 'My columns are cut off. What can I do?', answer: 'Set the page to landscape or "fit to page width" in your spreadsheet before converting.' },
      { question: 'Are formulas kept?', answer: 'The PDF shows the calculated values. Formulas are not part of a PDF.' },
    ],
  },

  'pptx-to-pdf': {
    title: 'PowerPoint to PDF',
    seoTitle: 'PowerPoint to PDF: Convert Slides in Your Browser',
    metaDescription: 'Convert PowerPoint (.pptx, .ppt) and OpenDocument (.odp) presentations to PDF, privately in your browser. Free and no sign-up.',
    keywords: ['powerpoint to pdf', 'pptx to pdf', 'ppt to pdf', 'convert slides to pdf', 'presentation to pdf'],
    description: `
      <p>PowerPoint to PDF converts .pptx, .ppt and .odp presentations into PDF, one slide per page. It uses LibreOffice compiled to run in your browser, so the presentation isn't uploaded.</p>
      <p>A PDF is the easiest way to share slides as a handout: it opens on any device, is usually smaller than the original, and nobody can accidentally move things around.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Animations and transitions don't carry over; each slide appears in its final state.</li>
        <li>Embedded video and audio aren't included in the PDF.</li>
        <li>Unusual fonts may be substituted with a similar one.</li>
        <li>The first conversion takes longer while the converter loads.</li>
      </ul>
      <p>To print several slides per sheet, run the result through <a href="/en/tools/n-up-pdf/">N-Up PDF</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your presentation', description: 'Drop a .pptx, .ppt or .odp file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF.' },
      { step: 3, title: 'Download', description: 'Save the PDF of your slides.' },
    ],
    useCases: [
      { title: 'Handouts', description: 'Give attendees a PDF of the slides after a talk or lesson.', icon: 'presentation' },
      { title: 'Submitting presentations', description: 'Hand in slides in a format that looks the same on the marker\'s computer.', icon: 'graduation-cap' },
      { title: 'Client pitches', description: 'Send a proposal deck that cannot be edited.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Are speaker notes included?', answer: 'The PDF contains the slides themselves. Notes are not added as separate pages.' },
      { question: 'Do animations work in the PDF?', answer: 'No. Each slide is shown as it looks at the end of its animations.' },
      { question: 'Is my presentation uploaded?', answer: 'No. Conversion happens on your device.' },
    ],
  },

  // ==================== CONVERT FROM PDF ====================
  'pdf-to-jpg': {
    title: 'PDF to JPG',
    seoTitle: 'PDF to JPG: Save PDF Pages as Images',
    metaDescription: 'Convert PDF pages to JPG images. Choose DPI, quality and pages, or put several pages on one image. Free, private, nothing uploaded.',
    keywords: ['pdf to jpg', 'convert pdf to jpg', 'pdf to image', 'save pdf page as jpg', 'pdf to jpeg'],
    description: `
      <p>PDF to JPG renders pages of a PDF as JPG images. Pick which pages, the resolution (DPI) and the quality, then download single images or a ZIP of all of them.</p>
      <h3>Choosing settings</h3>
      <ul>
        <li><strong>150 DPI</strong> is plenty for viewing on screen and sharing on chat apps.</li>
        <li><strong>300 DPI</strong> is the usual choice for printing.</li>
        <li><strong>Quality</strong> trades file size against sharpness; around 85% is a good default.</li>
      </ul>
      <p>You can also combine several pages into one image with a grid layout, for example a 2×2 contact sheet, and keep the cover as its own image.</p>
      <h3>JPG or PNG?</h3>
      <p>JPG gives small files and suits photos and scans. For pages that are mostly text, line art or screenshots, <a href="/en/tools/pdf-to-png/">PDF to PNG</a> keeps edges crisper.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Pick pages and resolution', description: 'Enter a page range or leave it empty for all pages, and set the DPI and quality.' },
      { step: 3, title: 'Optional: combine pages', description: 'Choose a grid layout to put several pages on one image.' },
      { step: 4, title: 'Convert and download', description: 'Save individual images or a ZIP of them all.' },
    ],
    useCases: [
      { title: 'Social media and chat', description: 'Share a page of a document as an image that previews instantly.', icon: 'smartphone' },
      { title: 'Presentations', description: 'Insert a page from a report into slides as a picture.', icon: 'presentation' },
      { title: 'Upload forms that want images', description: 'Some portals only accept a JPG of a certificate or ID. Convert the PDF page.', icon: 'globe' },
    ],
    faq: [
      { question: 'What DPI should I use?', answer: '150 DPI for screens, 300 DPI for print. Higher values make larger files.' },
      { question: 'Can I convert only some pages?', answer: 'Yes. Enter a page range such as 1-3, 5.' },
      { question: 'Can I get all images at once?', answer: 'Yes. Download them together as a ZIP file.' },
    ],
  },

  'pdf-to-png': {
    title: 'PDF to PNG',
    seoTitle: 'PDF to PNG: Sharp, Lossless Page Images',
    metaDescription: 'Convert PDF pages to lossless PNG images with crisp text and lines. Choose DPI and pages. Free, private conversion in your browser.',
    keywords: ['pdf to png', 'convert pdf to png', 'pdf page to png', 'pdf to transparent png', 'pdf to image lossless'],
    description: `
      <p>PDF to PNG saves PDF pages as PNG images. PNG is lossless, so text, lines, charts and diagrams stay perfectly sharp with none of the fuzzy edges JPG compression can add.</p>
      <p>Choose the pages and resolution you need. Higher DPI gives more detail for printing or zooming in; 150 DPI is enough for screens.</p>
      <h3>When PNG is the better choice</h3>
      <ul>
        <li>Pages that are mostly text, tables or vector drawings.</li>
        <li>Images that will be edited further, where repeated JPG saves would degrade them.</li>
        <li>Documentation and slides where crisp edges matter.</li>
      </ul>
      <p>For photos and scanned pages, <a href="/en/tools/pdf-to-jpg/">PDF to JPG</a> gives much smaller files with no visible difference.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Choose pages and DPI', description: 'Pick a page range and resolution.' },
      { step: 3, title: 'Convert', description: 'Render the pages as PNG images.' },
      { step: 4, title: 'Download', description: 'Save the images one by one or as a ZIP.' },
    ],
    useCases: [
      { title: 'Documentation', description: 'Put sharp page images into wikis, manuals and help articles.', icon: 'book' },
      { title: 'Design work', description: 'Bring a PDF page into an image editor without compression artefacts.', icon: 'palette' },
      { title: 'Charts and diagrams', description: 'Export a chart from a report with clean lines and readable labels.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Why are PNG files bigger than JPG?', answer: 'PNG keeps every pixel exactly. That is ideal for text and diagrams but makes larger files for photos.' },
      { question: 'What resolution should I pick?', answer: '150 DPI for screen, 300 DPI for print or close-up detail.' },
      { question: 'Is my PDF uploaded?', answer: 'No. Pages are rendered in your browser.' },
    ],
  },

  'pdf-to-docx': {
    title: 'PDF to Word',
    seoTitle: 'PDF to Word: Convert to an Editable DOCX',
    metaDescription: 'Convert a PDF to an editable Word document in your browser. Keeps paragraphs, tables and images where possible. Free, private, no upload.',
    keywords: ['pdf to word', 'pdf to docx', 'convert pdf to word', 'editable word from pdf', 'pdf to word without uploading'],
    description: `
      <p>PDF to Word converts a PDF into a .docx file you can edit in Word, LibreOffice or Google Docs. It rebuilds paragraphs, headings, tables and images rather than just placing a picture of each page in the document.</p>
      <h3>Check your PDF first</h3>
      <p>Open the PDF and try to select a single word. If you can, the file has real text and will convert well. If the whole page selects as one block, or nothing selects, it's a scan: there's no text to convert, only an image of it. Run <a href="/en/tools/ocr-pdf/">OCR PDF</a> first, then convert.</p>
      <h3>What to expect</h3>
      <ul>
        <li>Simple documents (letters, reports, CVs) usually convert cleanly.</li>
        <li>Heavily designed pages (magazines, posters, multi-column layouts) may need tidying in Word.</li>
        <li>The first conversion downloads the conversion engine, so it's slower. After that it's cached.</li>
      </ul>
      <p>If you only need to change a few words, <a href="/en/tools/edit-pdf/">Edit PDF</a> lets you change the text directly and keeps the design exactly as it was. Our guide on <a href="/en/blog/best-free-pdf-to-word-converter/">choosing a PDF to Word converter</a> goes into more detail.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page. Unlock it first if it has a password.' },
      { step: 2, title: 'Set options', description: 'Keep "Preserve formatting" and "Extract images" on for the closest match to the original.' },
      { step: 3, title: 'Convert', description: 'Click Convert to DOCX. Wait for the engine to load the first time.' },
      { step: 4, title: 'Download and review', description: 'Open the .docx and check tables and page breaks.' },
    ],
    useCases: [
      { title: 'Updating old documents', description: 'Edit a policy or template when only the PDF survives.', icon: 'history' },
      { title: 'Reusing content', description: 'Copy sections of a report into a new document without retyping.', icon: 'copy' },
      { title: 'Updating a CV', description: 'Get your CV back into Word when you only kept the PDF.', icon: 'user' },
    ],
    faq: [
      { question: 'Why is my Word file full of images instead of text?', answer: 'The PDF is a scan. Run OCR PDF first to recognise the text, then convert.' },
      { question: 'Will the layout be identical?', answer: 'Simple documents come very close. Complex designs may need adjusting, because Word and PDF describe layout differently.' },
      { question: 'Can I convert a password-protected PDF?', answer: 'Remove the password first with Decrypt PDF (you will need to know it).' },
      { question: 'Is my PDF uploaded?', answer: 'No. Conversion runs in your browser.' },
    ],
  },

  'pdf-to-excel': {
    title: 'PDF to Excel',
    seoTitle: 'PDF to Excel: Extract Tables into a Spreadsheet',
    metaDescription: 'Pull tables out of a PDF into an Excel file, one sheet per page. Works on bank statements, invoices and reports. Free and private.',
    keywords: ['pdf to excel', 'pdf to xlsx', 'extract tables from pdf', 'convert pdf table to excel', 'bank statement pdf to excel'],
    description: `
      <p>PDF to Excel finds the tables in a PDF and writes them into an .xlsx file so you can sort, filter and total the numbers. Tables from each page go into their own sheet.</p>
      <p>The most common use is financial: bank statements, invoices and price lists usually arrive as PDFs, and retyping them is slow and error-prone. Because these documents are sensitive, the extraction runs on your own device.</p>
      <h3>Getting good results</h3>
      <ul>
        <li>Works best on PDFs generated by software, with real text in clear rows and columns.</li>
        <li>Scanned statements need <a href="/en/tools/ocr-pdf/">OCR PDF</a> first.</li>
        <li>Check totals after converting. Merged cells and tables without lines can occasionally be split differently from how they look.</li>
      </ul>
      <p>For a single table you want to clean up, <a href="/en/tools/extract-tables/">Extract Tables</a> also offers CSV, JSON and Markdown output.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF containing tables onto the page.' },
      { step: 2, title: 'Keep table detection on', description: 'Leave "Auto-detect tables" ticked.' },
      { step: 3, title: 'Convert', description: 'Click Convert to Excel.' },
      { step: 4, title: 'Download and check', description: 'Open the workbook and check a few totals against the PDF.' },
    ],
    useCases: [
      { title: 'Bank statements', description: 'Analyse spending or prepare tax figures without retyping transactions.', icon: 'database' },
      { title: 'Supplier price lists', description: 'Compare prices by loading a PDF price list into a spreadsheet.', icon: 'bar-chart' },
      { title: 'Research data', description: 'Reuse tables published in papers and reports.', icon: 'search' },
    ],
    faq: [
      { question: 'Does it work on scanned PDFs?', answer: 'Run OCR PDF first so there is text to extract.' },
      { question: 'Why is one table split across columns oddly?', answer: 'Tables without ruling lines or with merged cells are harder to detect. Tidy them in Excel after converting.' },
      { question: 'Where do tables from different pages go?', answer: 'Each page\'s tables go into a separate sheet.' },
    ],
  },

  'pdf-to-cbz': {
    title: 'PDF to CBZ',
    seoTitle: 'PDF to CBZ: Convert Comics and Manga for Reader Apps',
    metaDescription: 'Convert a PDF comic or manga into a CBZ archive with series metadata and right-to-left reading. Choose JPG, PNG or WebP. Free and private.',
    keywords: ['pdf to cbz', 'convert pdf to cbz', 'pdf comic to cbz', 'manga pdf to cbz', 'comicinfo.xml'],
    description: `
      <p>PDF to CBZ turns a comic, manga or graphic novel PDF into a CBZ file, the format comic reader apps and library managers expect. Each page becomes an image inside the archive.</p>
      <p>Unlike a plain conversion, it also writes <strong>series metadata</strong> (title, series, issue, volume, writer, publisher, genre) into ComicInfo.xml and metadata.opf, so library apps can file the book correctly. For manga you can set <strong>right-to-left</strong> reading.</p>
      <h3>Picking image settings</h3>
      <ul>
        <li><strong>JPG at about 85%</strong>: the best all-round choice.</li>
        <li><strong>PNG</strong>: perfect line art, much bigger files.</li>
        <li><strong>WebP</strong>: smaller than JPG, but check your reader supports it.</li>
        <li><strong>Greyscale</strong>: noticeably smaller for black-and-white manga, and suits e-ink readers.</li>
      </ul>
      <p>Comic files are large, and converting locally means no long upload. See <a href="/en/blog/pdf-to-cbz-for-comic-readers/">our guide to PDF and CBZ for comic readers</a>, or go the other way with <a href="/en/tools/cbz-to-pdf/">CBZ to PDF</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the PDF', description: 'Drop your comic or manga PDF onto the page.' },
      { step: 2, title: 'Fill in details', description: 'Add title, series, issue, volume and other metadata you want readers to show.' },
      { step: 3, title: 'Choose image settings', description: 'Pick JPG, PNG or WebP, resolution, quality, and right-to-left if it\'s manga.' },
      { step: 4, title: 'Convert', description: 'Download the .cbz file and add it to your reader.' },
    ],
    useCases: [
      { title: 'Comic library apps', description: 'Get proper series and issue sorting in library managers.', icon: 'book' },
      { title: 'Manga on tablets', description: 'Read right-to-left with page turns in the correct direction.', icon: 'tablet' },
      { title: 'E-ink readers', description: 'Make smaller greyscale files that turn pages faster.', icon: 'book-open' },
    ],
    faq: [
      { question: 'What is a CBZ file?', answer: 'A ZIP archive of page images, with optional metadata, used by comic reader apps.' },
      { question: 'Will my reader show the series and issue?', answer: 'Apps that read ComicInfo.xml or metadata.opf will pick up the details you enter.' },
      { question: 'Which image format should I use?', answer: 'JPG at around 85% for most comics; PNG for line art; WebP if your reader supports it.' },
    ],
  },

  // ==================== OCR, OPTIMIZE ====================
  'ocr-pdf': {
    title: 'OCR PDF',
    seoTitle: 'OCR PDF: Make Scanned PDFs Searchable',
    metaDescription: 'Recognise text in scanned PDFs and photos. Get a searchable PDF or plain text, in many languages. Free OCR that runs in your browser.',
    keywords: ['ocr pdf', 'searchable pdf', 'scanned pdf to text', 'pdf text recognition', 'ocr online free', 'make pdf searchable'],
    description: `
      <p>OCR (optical character recognition) reads the words in a scan or photo and adds them to the file as real text. After OCR you can search the PDF, select and copy text, and convert it to Word properly.</p>
      <p>The <strong>searchable PDF</strong> output keeps each page looking exactly as scanned, with an invisible text layer underneath. Or choose a plain <strong>text file</strong> if you only need the words.</p>
      <h3>Getting accurate results</h3>
      <ul>
        <li><strong>Choose the right language</strong>, and add a second one for mixed-language documents.</li>
        <li><strong>Higher quality</strong> settings are slower but help with small print and faint ink.</li>
        <li><strong>Straight, well-lit scans</strong> work best. Fix crooked ones with <a href="/en/tools/deskew-pdf/">Deskew PDF</a> first.</li>
        <li>Limit to a <strong>page range</strong> when you only need part of a long document.</li>
      </ul>
      <p>Language data downloads the first time you use each language, so the first run is slower. The recognition itself happens on your device. More on this in <a href="/en/blog/best-free-ocr-tool/">our OCR guide</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your scan', description: 'Drop a scanned PDF, or a JPG, PNG or WebP photo of a page.' },
      { step: 2, title: 'Choose languages', description: 'Select the language or languages the document is written in.' },
      { step: 3, title: 'Pick output and quality', description: 'Choose searchable PDF or text, and a quality level.' },
      { step: 4, title: 'Run OCR', description: 'Click Start OCR, preview the recognised text, then download.' },
    ],
    useCases: [
      { title: 'Searchable archives', description: 'Make years of scanned letters and records findable by keyword.', icon: 'search' },
      { title: 'Before converting to Word', description: 'Give PDF to Word real text to work with.', icon: 'file-text' },
      { title: 'Quoting from books and papers', description: 'Copy text from a scanned page instead of retyping it.', icon: 'book-open' },
    ],
    faq: [
      { question: 'Does OCR change how my scan looks?', answer: 'No. The searchable PDF keeps the page image and adds an invisible text layer.' },
      { question: 'Why is the first run slow?', answer: 'Language data is downloaded the first time you use each language, then reused.' },
      { question: 'Can it read handwriting?', answer: 'Neat, printed-style handwriting sometimes works; joined-up handwriting usually does not recognise reliably.' },
      { question: 'Are my scans uploaded?', answer: 'No. Recognition runs in your browser.' },
    ],
  },

  'pdf-to-pdfa': {
    title: 'PDF to PDF/A',
    seoTitle: 'PDF to PDF/A: Convert for Archiving and Court Filing',
    metaDescription: 'Convert PDFs to PDF/A-1b, 2b or 3b for long-term archiving and portals that require it. Embeds fonts, flattens transparency. Free and private.',
    keywords: ['pdf to pdf/a', 'convert to pdfa', 'pdf/a-2b', 'pdf/a converter', 'archive pdf', 'pdf/a for court filing'],
    description: `
      <p>PDF/A is a version of PDF made for long-term storage. Fonts are embedded, nothing depends on outside resources, and features that might stop working in future are left out. Courts, government portals, universities and archives often require it.</p>
      <h3>Which level?</h3>
      <ul>
        <li><strong>PDF/A-1b</strong>: the oldest and strictest. Use it only if you're told to.</li>
        <li><strong>PDF/A-2b</strong>: the sensible default, and what most portals accept.</li>
        <li><strong>PDF/A-3b</strong>: like 2b, but allows other files (such as an XML invoice) to be embedded.</li>
      </ul>
      <p>The tool embeds fonts and flattens transparency where the chosen level requires it. You can convert several files at once.</p>
      <h3>Before converting</h3>
      <p>Fill in and <a href="/en/tools/flatten-pdf/">flatten</a> any forms, remove passwords (PDF/A can't be encrypted), and tidy the metadata, since the archive will keep it. Complex files can occasionally fail a strict validator; if your submission is checked formally, open the result in a reader that shows PDF/A status. Our guide explains <a href="/en/blog/convert-pdf-to-pdfa-without-uploading/">PDF/A in more detail</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDFs', description: 'Drop one or more PDFs onto the page.' },
      { step: 2, title: 'Pick a level', description: 'Choose PDF/A-2b unless you have been told otherwise.' },
      { step: 3, title: 'Convert', description: 'Fonts are embedded and transparency flattened as the level requires.' },
      { step: 4, title: 'Download', description: 'Save each file or download all as a ZIP.' },
    ],
    useCases: [
      { title: 'Court and legal filing', description: 'Meet e-filing rules that require PDF/A.', icon: 'scale' },
      { title: 'Thesis submission', description: 'Many universities require the final thesis in PDF/A.', icon: 'graduation-cap' },
      { title: 'Records retention', description: 'Store contracts and HR records in a format designed to last.', icon: 'archive' },
    ],
    faq: [
      { question: 'Which PDF/A level should I choose?', answer: 'PDF/A-2b, unless the portal or archive asks for a specific level.' },
      { question: 'Can a PDF/A file have a password?', answer: 'No. Encryption is not allowed in PDF/A.' },
      { question: 'Is the result guaranteed to pass validation?', answer: 'Typical documents convert well. Very complex or damaged files may need extra work, so check the result if your submission is strictly validated.' },
    ],
  },

  'linearize-pdf': {
    title: 'Linearize PDF',
    seoTitle: 'Linearize PDF: Fast Web View for Large Files',
    metaDescription: 'Optimise a PDF for Fast Web View so the first page opens before the whole file downloads. Batch convert, see before and after sizes. Free.',
    keywords: ['linearize pdf', 'fast web view pdf', 'optimize pdf for web', 'web optimized pdf', 'pdf byte serving'],
    description: `
      <p>Linearizing (also called "Fast Web View") reorganises a PDF so the first page's data sits at the start of the file. A browser or viewer can then show page one while the rest is still downloading, instead of making the reader wait for the whole file.</p>
      <p>It makes a real difference for large PDFs you host on a website: catalogues, manuals, brochures and reports. For small files or ones sent by email it doesn't matter much.</p>
      <h3>Options</h3>
      <p><strong>Use object streams</strong> packs the file more tightly and usually makes it smaller. Turn it off only if you need compatibility with very old PDF readers. You can process several files at once and compare the original and optimised sizes.</p>
      <p>Linearizing doesn't change how the document looks. Read more in <a href="/en/blog/linearize-pdf-fast-web-view/">our guide to Fast Web View</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDFs', description: 'Drop one or more PDFs onto the page.' },
      { step: 2, title: 'Choose options', description: 'Leave object streams on for a smaller file.' },
      { step: 3, title: 'Linearize', description: 'Process the files and compare sizes.' },
      { step: 4, title: 'Download', description: 'Save the web-optimised PDFs and upload them to your site.' },
    ],
    useCases: [
      { title: 'Product catalogues', description: 'Let visitors start reading a 50 MB catalogue straight away.', icon: 'globe' },
      { title: 'Manuals and documentation', description: 'Make large manuals on support pages open quickly.', icon: 'book' },
      { title: 'Reports on websites', description: 'Publish annual or research reports that open instantly in the browser.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Does linearizing reduce quality?', answer: 'No. It reorganises the file; the content stays the same.' },
      { question: 'Do I need it for files I email?', answer: 'Not really. It helps files that are opened over the web from a server.' },
      { question: 'Will it make the file smaller?', answer: 'Often slightly, especially with object streams on, but compression is not its main purpose. Use Compress PDF for that.' },
    ],
  },

  // ==================== SECURITY & SIGNING ====================
  'sign-pdf': {
    title: 'Sign PDF',
    seoTitle: 'Sign a PDF: Draw, Type or Upload Your Signature',
    metaDescription: 'Sign PDFs for free in your browser. Draw, type, upload or scan your signature, place it anywhere and reuse it. No account and no upload.',
    keywords: ['sign pdf', 'sign pdf online free', 'add signature to pdf', 'electronic signature pdf', 'e-sign pdf'],
    description: `
      <p>Sign PDF lets you add your signature to a document and download the signed copy. Draw it with a mouse or finger, type your name in a handwriting-style font, upload an image of it, or scan a photo of your signature on paper.</p>
      <p>You can place as many signatures and initials as the document needs, on any page, and move and resize each one to fit the line. Signatures you create can be saved in a <strong>signature library</strong> stored in your browser, so you don't have to redraw them next time. Because the library is on your device, not in an online account, nobody else can get at it.</p>
      <h3>Make the signature permanent</h3>
      <p>The <strong>Flatten signature</strong> option (recommended) merges your signature into the page so it can't be moved or removed in a PDF editor. To also stop changes to the document, add a password with <a href="/en/tools/encrypt-pdf/">Encrypt PDF</a>.</p>
      <h3>Is this legally valid?</h3>
      <p>In many countries an electronic signature like this is accepted for everyday agreements such as leases, offer letters and consent forms. Some documents require a certificate-based digital signature or a handwritten one. Rules vary by country and document type, so check what's required if it matters. For certificate-based signatures, see <a href="/en/tools/digital-sign-pdf/">Digital Signature</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the document', description: 'Drop the PDF you need to sign onto the page.' },
      { step: 2, title: 'Create your signature', description: 'Click the signature tool, then draw, type, upload or scan your signature.' },
      { step: 3, title: 'Place it', description: 'Click where it belongs, then drag and resize. Repeat for initials on other pages.' },
      { step: 4, title: 'Save', description: 'Keep "Flatten signature" ticked and click Save Signed PDF.' },
    ],
    useCases: [
      { title: 'Rental agreements', description: 'Sign and return a lease without printing and scanning it.', icon: 'file-signature' },
      { title: 'Offer letters and HR forms', description: 'Sign onboarding paperwork from your phone or laptop.', icon: 'briefcase' },
      { title: 'School consent forms', description: 'Sign permission slips and return them by email.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Do I need an account?', answer: 'No. There is no sign-up and no limit on the number of documents.' },
      { question: 'Where is my saved signature stored?', answer: 'In your browser on this device only. It is not uploaded or synced anywhere.' },
      { question: 'What does flattening do?', answer: 'It merges the signature into the page so it cannot be moved or deleted as a separate object.' },
      { question: 'Is the document uploaded?', answer: 'No. Signing happens in your browser.' },
    ],
  },

  'form-filler': {
    title: 'Form Filler',
    seoTitle: 'Fill PDF Forms Online',
    metaDescription: 'Fill in PDF form fields, tick boxes and drop-downs in your browser and save the completed form. Free, no account, never uploaded.',
    keywords: ['fill pdf form', 'pdf form filler', 'fill in pdf online', 'complete pdf form', 'fillable pdf'],
    description: `
      <p>Form Filler opens a PDF form and lets you type into its fields, tick checkboxes, pick options from drop-downs and choose radio buttons, then save the completed form.</p>
      <p>Forms are full of personal details: addresses, dates of birth, ID and tax numbers. Filling them here means those details never leave your device.</p>
      <h3>After you fill it in</h3>
      <ul>
        <li><strong>Sign</strong> with <a href="/en/tools/sign-pdf/">Sign PDF</a> if the form needs a signature.</li>
        <li><strong>Flatten</strong> with <a href="/en/tools/flatten-pdf/">Flatten PDF</a> so the answers can't be changed and display the same in every viewer.</li>
      </ul>
      <h3>No fields to click?</h3>
      <p>Some PDFs look like forms but were never given fillable fields. For those, use <a href="/en/tools/edit-pdf/">Edit PDF</a> to type on top of the page, or create real fields with <a href="/en/tools/form-creator/">Form Creator</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the form', description: 'Drop the PDF form onto the page.' },
      { step: 2, title: 'Fill in fields', description: 'Click each field to type, tick boxes and choose options.' },
      { step: 3, title: 'Save', description: 'Click Save Form and download the completed PDF.' },
      { step: 4, title: 'Optional: sign and flatten', description: 'Add a signature and flatten the form before sending it.' },
    ],
    useCases: [
      { title: 'Government forms', description: 'Complete official applications without printing.', icon: 'clipboard-check' },
      { title: 'Medical and insurance forms', description: 'Fill in patient and claim forms that contain private details.', icon: 'shield' },
      { title: 'Job and school applications', description: 'Complete application forms and save a copy for your records.', icon: 'user' },
    ],
    faq: [
      { question: 'Why can\'t I click on the form?', answer: 'The PDF probably has no fillable fields. Use Edit PDF to type on it, or Form Creator to add fields.' },
      { question: 'Can someone change my answers afterwards?', answer: 'They can until you flatten the form. Flatten PDF makes the answers part of the page.' },
      { question: 'Is my information uploaded?', answer: 'No. The form is filled and saved in your browser.' },
    ],
  },

  'flatten-pdf': {
    title: 'Flatten PDF',
    seoTitle: 'Flatten PDF: Lock Form Fields and Annotations',
    metaDescription: 'Flatten PDF form fields and annotations into the page so they cannot be edited and look the same everywhere. Free, private, in your browser.',
    keywords: ['flatten pdf', 'flatten pdf form', 'make pdf non editable', 'flatten annotations pdf', 'lock pdf form fields'],
    description: `
      <p>Flatten PDF turns form fields and annotations into ordinary page content. After flattening, the filled-in answers, comments, highlights and signatures are part of the page itself, like ink on paper.</p>
      <h3>Why flatten?</h3>
      <ul>
        <li><strong>Stop changes.</strong> Nobody can click into a field and change your answers.</li>
        <li><strong>Consistent display.</strong> Some viewers, printers and upload systems ignore form fields or show them blank. A flattened file looks the same everywhere.</li>
        <li><strong>Preparing for archive.</strong> Interactive fields are a common cause of PDF/A conversion problems.</li>
      </ul>
      <p>You can flatten form fields, annotations, or both.</p>
      <h3>Good to know</h3>
      <p>Flattening is one-way. Keep the unflattened original if you might need to edit the form again. Flattening doesn't hide content: anything visible stays visible, so use <a href="/en/tools/redact-pdf/">Redact PDF</a> to remove sensitive information.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the filled-in form or annotated PDF onto the page.' },
      { step: 2, title: 'Choose what to flatten', description: 'Tick form fields, annotations, or both.' },
      { step: 3, title: 'Flatten and download', description: 'Click Flatten PDF and save the result.' },
    ],
    useCases: [
      { title: 'Submitting forms', description: 'Send a completed form whose answers cannot be altered.', icon: 'clipboard-check' },
      { title: 'Signed documents', description: 'Fix a signature in place so it cannot be moved or removed.', icon: 'file-signature' },
      { title: 'Printing', description: 'Make sure fields and comments actually appear on paper.', icon: 'printer' },
    ],
    faq: [
      { question: 'Can I undo flattening?', answer: 'Not in the flattened file. Keep your original if you need to edit it later.' },
      { question: 'Why do my form answers disappear when printed or uploaded?', answer: 'Some software ignores form fields. Flattening makes the answers part of the page so they always show.' },
      { question: 'Does flattening make the PDF secure?', answer: 'It stops casual edits. For stronger protection, add a password with Encrypt PDF.' },
    ],
  },

  'encrypt-pdf': {
    title: 'Encrypt PDF',
    seoTitle: 'Password Protect a PDF',
    metaDescription: 'Add an open password and permission restrictions to a PDF: block printing, copying or editing. Encrypted in your browser, never uploaded.',
    keywords: ['password protect pdf', 'encrypt pdf', 'lock pdf', 'add password to pdf', 'restrict pdf printing', 'pdf security'],
    description: `
      <p>Encrypt PDF adds password protection to a PDF. It's encrypted inside your browser, so neither the document nor the password is sent anywhere, which is the point when the file is confidential.</p>
      <h3>Two kinds of password</h3>
      <ul>
        <li><strong>User password</strong>: needed to open the document at all.</li>
        <li><strong>Owner password</strong>: needed to change permissions or remove the protection.</li>
      </ul>
      <h3>Permissions</h3>
      <p>With an owner password you can allow or block printing, modifying, copying text and images, adding comments, filling forms, assembling (inserting, deleting or rotating pages), and access for accessibility tools.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Send the password by a different route than the file, for example by text message rather than in the same email.</li>
        <li>Permission restrictions depend on the viewer respecting them. An open password is real encryption; permissions alone are more of a polite request.</li>
        <li>There's no way to recover a forgotten user password, so store it somewhere safe.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the document onto the page.' },
      { step: 2, title: 'Set an open password', description: 'Enter a user password if people should need one to open the file.' },
      { step: 3, title: 'Set permissions', description: 'Enter an owner password and untick anything you want to block.' },
      { step: 4, title: 'Encrypt and download', description: 'Save the protected PDF.' },
    ],
    useCases: [
      { title: 'Sending personal documents', description: 'Protect tax returns, payslips and ID scans before emailing them.', icon: 'lock' },
      { title: 'Client deliverables', description: 'Stop a report being edited or copied while allowing it to be read.', icon: 'briefcase' },
      { title: 'Exam papers', description: 'Keep papers locked until the agreed time and share the password then.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'What is the difference between user and owner passwords?', answer: 'The user password opens the file. The owner password controls permissions and removing protection.' },
      { question: 'Can I recover a lost password?', answer: 'No. Keep a record of the password somewhere safe.' },
      { question: 'Is my password sent anywhere?', answer: 'No. Both the PDF and the password stay in your browser.' },
    ],
  },

  'decrypt-pdf': {
    title: 'Decrypt PDF',
    seoTitle: 'Remove a PDF Password (When You Know It)',
    metaDescription: 'Unlock a password-protected PDF you have the password for, and save a copy that opens without one. Free and processed in your browser.',
    keywords: ['remove pdf password', 'unlock pdf', 'decrypt pdf', 'pdf password remover', 'open protected pdf'],
    description: `
      <p>Decrypt PDF removes password protection from a PDF so it opens without a password. You need to know the password; this tool doesn't guess or crack passwords.</p>
      <p>Typical reasons: bank statements and payslips that arrive locked with your date of birth or account number, which then can't be merged, compressed, converted or uploaded to a portal that rejects protected files.</p>
      <h3>Two kinds of protection</h3>
      <ul>
        <li><strong>Open password</strong>: the PDF asks for a password before it opens. Enter it to unlock.</li>
        <li><strong>Permission restrictions only</strong>: the PDF opens but printing or copying is blocked. Leave the password box empty; the restrictions are removed.</li>
      </ul>
      <p>Only remove protection from documents you own or have the right to modify. The password is checked in your browser and isn't sent anywhere.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the protected PDF', description: 'Drop the locked file onto the page.' },
      { step: 2, title: 'Enter the password', description: 'Type the open password, or leave it empty if the file only has permission restrictions.' },
      { step: 3, title: 'Decrypt and download', description: 'Save the unlocked copy.' },
    ],
    useCases: [
      { title: 'Bank statements', description: 'Unlock statements so they can be merged or uploaded for a loan or visa application.', icon: 'database' },
      { title: 'Before other tools', description: 'Remove the password so you can compress, merge or convert the file.', icon: 'refresh-cw' },
      { title: 'Archiving', description: 'Store copies that you will still be able to open in years to come.', icon: 'archive' },
    ],
    faq: [
      { question: 'Can it unlock a PDF if I forgot the password?', answer: 'No. You need the password. This tool removes protection; it does not crack it.' },
      { question: 'What if the PDF opens but I cannot print it?', answer: 'Leave the password box empty. Permission-only restrictions are removed without a password.' },
      { question: 'Is my password uploaded?', answer: 'No. It is used only in your browser.' },
    ],
  },

  'redact-pdf': {
    title: 'Redact PDF',
    seoTitle: 'Redact PDF: Permanently Black Out Sensitive Information',
    metaDescription: 'Permanently remove text and images from PDF pages, not just cover them. Redacted pages are rebuilt so hidden text cannot be copied back.',
    keywords: ['redact pdf', 'black out pdf text', 'permanently remove text pdf', 'pdf redaction tool free', 'hide information in pdf'],
    description: `
      <p>Redact PDF permanently removes the information you mark. That's different from drawing a black box: a box on top of text often leaves the text underneath, and anyone can copy it out or remove the box.</p>
      <h3>How it removes content</h3>
      <p>Every page you redact is rendered as an image with your marks burned in, and that page is rebuilt from the image in a brand-new PDF. The hidden text simply isn't in the file any more. Pages you didn't touch are copied across unchanged, so their text stays selectable.</p>
      <p>The tool also strips document metadata and removes annotations and form fields by default, and because the output is a fresh file, earlier saved versions don't come along.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Redacted pages become images, so their remaining text is no longer selectable. Run <a href="/en/tools/ocr-pdf/">OCR PDF</a> afterwards if needed; the blacked-out content can't come back because it isn't visible.</li>
        <li>For names or numbers repeated across many pages, <a href="/en/tools/find-and-redact/">Find and Redact</a> searches the whole document.</li>
        <li>Read <a href="/en/blog/how-to-redact-a-pdf-properly/">how to redact a PDF properly</a> for a checklist.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the document onto the page. It never leaves your device.' },
      { step: 2, title: 'Mark areas', description: 'Draw boxes over the names, numbers, signatures or images to remove.' },
      { step: 3, title: 'Apply redactions', description: 'Redacted pages are rebuilt so the content is gone.' },
      { step: 4, title: 'Check and download', description: 'Try selecting text under a redaction in the result. Nothing should copy.' },
    ],
    useCases: [
      { title: 'Sharing statements', description: 'Hide account numbers and balances before sending a statement as proof of address.', icon: 'shield' },
      { title: 'Legal disclosure', description: 'Remove privileged or personal details before documents are shared.', icon: 'scale' },
      { title: 'HR and medical records', description: 'Remove names and identifiers before records are shared for review.', icon: 'user' },
    ],
    faq: [
      { question: 'Is this different from drawing a black rectangle?', answer: 'Yes. A rectangle covers text but often leaves it in the file. This tool rebuilds redacted pages so the text is gone.' },
      { question: 'Why is text on redacted pages no longer selectable?', answer: 'Redacted pages are rebuilt from an image. Run OCR PDF if you need searchable text on them.' },
      { question: 'Are untouched pages changed?', answer: 'No. Pages without redactions are copied across as they are.' },
    ],
  },

  'remove-metadata': {
    title: 'Remove Metadata',
    seoTitle: 'Remove PDF Metadata: Author, Dates and Software',
    metaDescription: 'Strip author, title, creation dates and software details from a PDF before sharing it. Choose which fields to remove. Free and private.',
    keywords: ['remove pdf metadata', 'delete pdf author', 'clear pdf properties', 'pdf metadata remover', 'anonymize pdf'],
    description: `
      <p>Every PDF carries hidden properties: title, author, subject, keywords, the software that created it, and creation and modification dates. They're easy to forget and can reveal more than you intended, such as the author's full name or company, the original title of a recycled template, or that a "new" document was actually written two years ago.</p>
      <p>Remove Metadata lets you choose which of those fields to clear and saves a clean copy. Select them all, or keep, say, the title and remove everything else.</p>
      <h3>When to use it</h3>
      <ul>
        <li>Before sending a CV made from someone else's template.</li>
        <li>Before publishing a document online.</li>
        <li>For anonymous review, such as peer review or a tender.</li>
      </ul>
      <p>This tool handles the standard document properties. For deeper cleaning of hidden content such as scripts, attachments and embedded data, use <a href="/en/tools/sanitize-pdf/">Sanitize PDF</a>. See <a href="/en/blog/remove-pdf-metadata/">our guide to PDF metadata</a> for what each field reveals.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Choose fields', description: 'Tick the metadata fields to remove, or Select All.' },
      { step: 3, title: 'Remove and download', description: 'Save the clean copy. The removed fields are listed.' },
    ],
    useCases: [
      { title: 'Anonymous submissions', description: 'Remove your name before a blind review.', icon: 'eye' },
      { title: 'Publishing online', description: 'Avoid leaking internal names and software versions.', icon: 'globe' },
      { title: 'Reused templates', description: 'Clear the previous author and title from a template you adapted.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Does removing metadata change the content?', answer: 'No. Only the document properties are cleared; pages look the same.' },
      { question: 'How do I see a PDF\'s metadata first?', answer: 'Use View Metadata, or open the document properties in your PDF reader.' },
      { question: 'Is this enough to anonymise a document?', answer: 'It clears the properties. Names in the text itself, images or attachments need redacting or sanitizing separately.' },
    ],
  },

  // ==================== BATCH 2 ====================
  'pdf-multi-tool': {
    title: 'PDF Multi Tool',
    seoTitle: 'PDF Multi Tool: Reorder, Rotate, Delete and Combine Pages in One Place',
    metaDescription: 'Work on the pages of several PDFs at once: drag to reorder, rotate, duplicate, delete or add blank pages, with undo. Free and private, in your browser.',
    keywords: ['pdf page editor', 'pdf multi tool', 'organize pdf pages', 'rearrange pdf', 'edit pdf pages online', 'pdf page manager'],
    description: `
      <p>PDF Multi Tool puts every page of one or more PDFs on a single board so you can fix a document in one pass, instead of running it through five separate tools. Add several files and their pages appear together, ready to be mixed.</p>
      <h3>What you can do</h3>
      <ul>
        <li><strong>Organize</strong>: drag pages into a new order, including moving pages between the files you added.</li>
        <li><strong>Rotate</strong>: turn single pages left or right, or rotate them all.</li>
        <li><strong>Delete</strong>: click pages to mark them, then remove them together.</li>
        <li><strong>Duplicate</strong>: copy a page, for example a form you need twice.</li>
        <li><strong>Add blank pages</strong>: insert one or more empty pages at any position, useful for double-sided printing or notes.</li>
      </ul>
      <p><strong>Undo and redo</strong> work across all of these, so you can experiment. When the board looks right, export a new PDF, or download only the pages you've selected.</p>
      <h3>When to use a single-purpose tool instead</h3>
      <p>For one quick job, the dedicated tools are faster: <a href="/en/tools/merge-pdf/">Merge PDF</a> also accepts images and Office files, and <a href="/en/tools/split-pdf/">Split PDF</a> can cut a file into many parts at once. The Multi Tool shines when a document needs several fixes at the same time, such as a scan with pages out of order, some sideways and a few blank.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add PDFs', description: 'Drop one or more PDFs onto the page. You can add more files later.' },
      { step: 2, title: 'Pick a mode', description: 'Choose Organize, Rotate, Delete, Duplicate or Add Blank from the toolbar.' },
      { step: 3, title: 'Work on the pages', description: 'Drag, click and rotate. Use undo if you change your mind.' },
      { step: 4, title: 'Export', description: 'Export the whole document as a new PDF, or download only the selected pages.' },
    ],
    useCases: [
      { title: 'Messy scans', description: 'Reorder, straighten up and remove blank pages from a batch scan in one go.', icon: 'scan' },
      { title: 'Combining sections', description: 'Take chapters from several PDFs and arrange them into one document.', icon: 'layers' },
      { title: 'Print preparation', description: 'Add blank pages so chapters start on a right-hand page when printed double-sided.', icon: 'printer' },
    ],
    faq: [
      { question: 'Can I move pages between different PDFs?', answer: 'Yes. Add several files and their pages appear on the same board, so you can drag pages between them.' },
      { question: 'Can I undo mistakes?', answer: 'Yes. Undo and redo cover reordering, rotation, deletion, duplication and blank pages.' },
      { question: 'Is quality affected?', answer: 'No. Pages are copied and rearranged, not re-rendered.' },
    ],
  },

  'alternate-merge': {
    title: 'Alternate Merge',
    seoTitle: 'Alternate Merge: Combine Front and Back Scans into One PDF',
    metaDescription: 'Interleave the pages of two PDFs, 1-1-2-2-3-3, to rebuild a double-sided document from separate front and back scans. Free and private.',
    keywords: ['interleave pdf', 'merge odd and even pages', 'combine front and back scans', 'alternate merge pdf', 'collate pdf pages', 'duplex scan pdf'],
    description: `
      <p>Many scanners with a document feeder only scan one side of the paper. The usual workaround is to scan all the fronts, flip the stack, and scan all the backs, which leaves you with two PDFs in the wrong order. Alternate Merge zips them back together: page 1 from the first file, page 1 from the second, page 2 from the first, and so on.</p>
      <h3>The reverse option</h3>
      <p>When you flip a stack of paper and scan the backs, they come out in reverse order: the back of the last page first. Tick <strong>Reverse second document</strong> and the tool reads the second file backwards, so every back lands behind its front.</p>
      <h3>Good to know</h3>
      <ul>
        <li>You can interleave more than two files; pages are taken from each in the order shown.</li>
        <li>If one file has more pages than the other, the extra pages are added at the end.</li>
        <li>Blank backs are common in mixed documents. Remove them afterwards with <a href="/en/tools/remove-blank-pages/">Remove Blank Pages</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add the fronts and backs', description: 'Upload the PDF of front sides first, then the PDF of back sides.' },
      { step: 2, title: 'Check the order', description: 'Drag the files so the fronts come first.' },
      { step: 3, title: 'Reverse if needed', description: 'Tick "Reverse second document" if you scanned the backs by flipping the stack.' },
      { step: 4, title: 'Interleave and download', description: 'Click Interleave PDFs and check a few pages of the result.' },
    ],
    useCases: [
      { title: 'Single-sided scanners', description: 'Rebuild double-sided contracts and forms scanned on a one-sided feeder.', icon: 'scan' },
      { title: 'Printed handouts', description: 'Recombine a document that was printed and scanned in two passes.', icon: 'printer' },
      { title: 'Side-by-side translations', description: 'Alternate pages of an original and its translation for easy comparison.', icon: 'globe' },
    ],
    faq: [
      { question: 'My backs are in the wrong order. What do I do?', answer: 'Tick "Reverse second document". Flipping a stack to scan the backs reverses their order.' },
      { question: 'What if the files have different page counts?', answer: 'Pages are alternated while both files have pages left, then the remaining pages are added at the end.' },
      { question: 'Can I remove blank backs afterwards?', answer: 'Yes. Run the result through Remove Blank Pages.' },
    ],
  },

  'rotate-custom': {
    title: 'Rotate by Custom Degrees',
    seoTitle: 'Rotate PDF Pages by Any Angle',
    metaDescription: 'Rotate PDF pages by a precise angle, not just 90°. Set each page individually or all at once. Free, private, runs in your browser.',
    keywords: ['rotate pdf custom angle', 'rotate pdf 45 degrees', 'straighten pdf page', 'rotate pdf any angle', 'pdf custom rotation'],
    description: `
      <p>Most PDF tools can only turn pages a quarter turn at a time. Rotate by Custom Degrees lets you type an exact angle for each page, or set one angle for the whole document.</p>
      <p>It's useful when a page needs a deliberate angle, for example a diagram meant to be read diagonally, or when you know exactly how far off a scan is and want to correct it by hand.</p>
      <h3>Which rotation tool?</h3>
      <ul>
        <li><strong>Sideways or upside down</strong>: use <a href="/en/tools/rotate-pdf/">Rotate PDF</a>, which turns pages by 90° or 180° without any quality change.</li>
        <li><strong>A few degrees crooked</strong>: try <a href="/en/tools/deskew-pdf/">Deskew PDF</a> first. It measures the tilt and corrects it automatically.</li>
        <li><strong>A specific angle</strong>: that's this tool.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page to see its pages.' },
      { step: 2, title: 'Set the angle', description: 'Type an angle for individual pages, or use "Set all pages to" and Apply to All.' },
      { step: 3, title: 'Rotate and download', description: 'Click Rotate PDF and save the result.' },
    ],
    useCases: [
      { title: 'Manual straightening', description: 'Correct a scan by the exact amount it is off when automatic deskewing misjudges it.', icon: 'ruler' },
      { title: 'Design layouts', description: 'Set a page at a deliberate angle for a poster or presentation.', icon: 'palette' },
      { title: 'Photographed documents', description: 'Level a page photographed at a slight angle.', icon: 'smartphone' },
    ],
    faq: [
      { question: 'Should I use this or Deskew PDF?', answer: 'For crooked scans, try Deskew PDF first; it detects the angle for you. Use this tool when you want to set the angle yourself.' },
      { question: 'Can I rotate pages by different amounts?', answer: 'Yes. Each page can have its own angle.' },
      { question: 'For a simple 90° turn?', answer: 'Use Rotate PDF, which turns pages losslessly.' },
    ],
  },

  'deskew-pdf': {
    title: 'Deskew PDF',
    seoTitle: 'Deskew PDF: Automatically Straighten Crooked Scans',
    metaDescription: 'Detect and fix tilted pages in scanned PDFs automatically. Batch up to 10 files and download as ZIP. Free, private, nothing uploaded.',
    keywords: ['deskew pdf', 'straighten scanned pdf', 'fix crooked scan', 'auto rotate scanned pages', 'skewed pdf fix'],
    description: `
      <p>Paper rarely goes through a scanner perfectly straight, and phone scans are often a few degrees off. Deskew PDF measures how tilted each page is and rotates it back to level, so lines of text run straight across the page.</p>
      <p>Straight pages aren't just neater. <a href="/en/tools/ocr-pdf/">OCR</a> is noticeably more accurate on level text, and straight pages print and compress better too. If you're going to OCR a scan, deskew it first.</p>
      <h3>Settings</h3>
      <ul>
        <li><strong>Detection threshold</strong> controls how small a tilt is corrected. The default works for most scans; raise it to catch subtler skew.</li>
        <li><strong>Analysis DPI</strong> is the resolution used to measure the angle. Higher is more accurate but slower.</li>
      </ul>
      <p>You can process up to ten files at once and download them together as a ZIP.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add scanned PDFs', description: 'Drop up to ten scanned PDFs onto the page.' },
      { step: 2, title: 'Adjust if needed', description: 'The default threshold and DPI suit most scans.' },
      { step: 3, title: 'Deskew', description: 'Click Deskew PDFs and wait while each page is measured and straightened.' },
      { step: 4, title: 'Download', description: 'Save each file or download all as a ZIP.' },
    ],
    useCases: [
      { title: 'Before OCR', description: 'Straighten pages so text recognition is more accurate.', icon: 'search' },
      { title: 'Archiving paper records', description: 'Make scanned archives look tidy and consistent.', icon: 'archive' },
      { title: 'Phone scans', description: 'Level pages photographed at a slight angle.', icon: 'smartphone' },
    ],
    faq: [
      { question: 'Does it work on PDFs that were not scanned?', answer: 'Digitally created PDFs are already straight, so there is nothing to correct.' },
      { question: 'A page was rotated the wrong way. Why?', answer: 'Pages with very little text, or mostly pictures, give the detector less to measure. Fix those with Rotate by Custom Degrees.' },
      { question: 'Should I deskew before or after OCR?', answer: 'Before. OCR reads straight lines of text more accurately.' },
    ],
  },

  'remove-blank-pages': {
    title: 'Remove Blank Pages',
    seoTitle: 'Remove Blank Pages from a PDF Automatically',
    metaDescription: 'Find and delete blank pages in scanned PDFs, even with scanner noise. Review the suggestions, keep or remove any page, then save. Free and private.',
    keywords: ['remove blank pages pdf', 'delete empty pages pdf', 'blank page remover', 'remove white pages scan'],
    description: `
      <p>Double-sided scans of single-sided documents are full of blank backs, and many printed reports have "this page intentionally left blank" pages. Remove Blank Pages finds them so you don't have to click through every page yourself.</p>
      <h3>How detection works</h3>
      <p>A scanned "blank" page is rarely perfectly white: it has specks of dust, faint show-through from the other side, or a light grey tone. The tool measures how much information is on each page and marks pages that fall below a threshold. The <strong>sensitivity</strong> slider sets that threshold: higher values treat pages with a little noise as blank too.</p>
      <h3>You stay in control</h3>
      <p>Suggested blank pages are greyed out with a red bar. Click any page to override the decision: force-keep a page that looks blank but matters (a mostly empty signature page, for example), or force-delete one the detector kept. Nothing is removed until you apply.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the scanned or printed PDF onto the page.' },
      { step: 2, title: 'Review suggestions', description: 'Blank pages are marked automatically. Adjust the sensitivity if too many or too few are marked.' },
      { step: 3, title: 'Override', description: 'Click a page to force keep or force delete it.' },
      { step: 4, title: 'Apply and download', description: 'Remove the blank pages and save the shorter PDF.' },
    ],
    useCases: [
      { title: 'Duplex scans', description: 'Drop the empty backs from double-sided scanning of one-sided pages.', icon: 'scan' },
      { title: 'Smaller files', description: 'Remove pages that add size but no content before emailing or uploading.', icon: 'archive' },
      { title: 'Cleaner printouts', description: 'Stop wasting paper on empty pages in reports and exports.', icon: 'printer' },
    ],
    faq: [
      { question: 'Will it delete a page that only has a signature?', answer: 'It might mark a nearly empty page as blank. Review the marked pages and click any you want to keep.' },
      { question: 'My scan has grey "blank" pages that are not detected.', answer: 'Raise the sensitivity so pages with light noise or show-through count as blank.' },
      { question: 'Is the original changed?', answer: 'No. You download a new PDF without the removed pages.' },
    ],
  },

  'header-footer': {
    title: 'Header & Footer',
    seoTitle: 'Add a Header and Footer to a PDF',
    metaDescription: 'Add header and footer text to every page of a PDF: a title, company name, confidentiality notice or date. Set size and colour. Free and private.',
    keywords: ['add header to pdf', 'add footer to pdf', 'pdf header footer', 'add text to top of pdf pages', 'confidential footer pdf'],
    description: `
      <p>Add Header and Footer writes a line of text at the top and/or bottom of every page. It's the quick way to label a document consistently without going back to the file it was made from.</p>
      <h3>Common uses</h3>
      <ul>
        <li>A document title or case reference at the top of every page of a bundle.</li>
        <li>"Confidential", "Draft" or "For internal use only" in the footer.</li>
        <li>Your business name and contact details on a price list or quote.</li>
        <li>A submission name or candidate number on every page of coursework.</li>
      </ul>
      <p>Choose the font size and colour, and use the preview to check the text fits before saving. The text is added on top of each page; existing content isn't moved, so check pages whose content runs close to the edge.</p>
      <p>Only need numbers? <a href="/en/tools/page-numbers/">Add Page Numbers</a> has more numbering formats and positions. For a large diagonal label, use <a href="/en/tools/add-watermark/">Add Watermark</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Write the text', description: 'Type the header text, the footer text, or both.' },
      { step: 3, title: 'Style it', description: 'Set font size and colour, and check the preview.' },
      { step: 4, title: 'Apply and download', description: 'Click Add Header & Footer and save the PDF.' },
    ],
    useCases: [
      { title: 'Legal and case bundles', description: 'Put a case reference on every page so loose pages can be matched up.', icon: 'scale' },
      { title: 'Confidential documents', description: 'Add a confidentiality notice to every page.', icon: 'shield' },
      { title: 'Coursework', description: 'Add your name or candidate number where the instructions ask for it.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Can I add only a footer?', answer: 'Yes. Leave the header empty.' },
      { question: 'Will the text cover my content?', answer: 'It is drawn near the top and bottom edges. Check the preview, especially on pages with content close to the edge.' },
      { question: 'Can I add page numbers too?', answer: 'For flexible numbering formats and positions, use Add Page Numbers.' },
    ],
  },

  'add-stamps': {
    title: 'Add Stamps',
    seoTitle: 'Add a Stamp to a PDF: Approved, Paid, Your Logo or Seal',
    metaDescription: 'Place stamp images like APPROVED, PAID or a company seal anywhere on PDF pages. Resize and move them, then save. Free and private, in your browser.',
    keywords: ['add stamp to pdf', 'pdf stamp', 'approved stamp pdf', 'company seal on pdf', 'paid stamp pdf'],
    description: `
      <p>Add Stamps places an image stamp exactly where you want it on a PDF page: "Approved", "Paid", "Received", a company seal, or a logo. Unlike a watermark, which repeats across the page, a stamp is a single mark you position and size by hand, the way you'd use a rubber stamp.</p>
      <h3>Tips</h3>
      <ul>
        <li>A PNG with a transparent background looks most natural, because the page shows through around the stamp.</li>
        <li>Place the stamp where it doesn't cover important figures or signatures.</li>
        <li>To stop the stamp being moved or removed later, run the result through <a href="/en/tools/flatten-pdf/">Flatten PDF</a>.</li>
      </ul>
      <p>For a stamp on every page, such as "COPY" or "DRAFT", <a href="/en/tools/add-watermark/">Add Watermark</a> is quicker.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the document onto the page and wait for the viewer to load.' },
      { step: 2, title: 'Choose a stamp image', description: 'Pick the stamp tool and add your stamp image.' },
      { step: 3, title: 'Place it', description: 'Click where it belongs, then drag to move and resize.' },
      { step: 4, title: 'Save', description: 'Click Save Stamped PDF.' },
    ],
    useCases: [
      { title: 'Invoices', description: 'Mark invoices as PAID with the date for your records.', icon: 'file-check' },
      { title: 'Approvals', description: 'Stamp documents as APPROVED or REVIEWED before passing them on.', icon: 'check-circle' },
      { title: 'Official seals', description: 'Add a company or organisation seal where one is required.', icon: 'award' },
    ],
    faq: [
      { question: 'What image formats can I use?', answer: 'PNG or JPG. A PNG with a transparent background looks best.' },
      { question: 'Can I add several stamps?', answer: 'Yes, on any pages you like.' },
      { question: 'Can someone remove the stamp?', answer: 'Flatten the PDF afterwards to merge the stamp into the page so it cannot be moved as a separate object.' },
    ],
  },

  'form-creator': {
    title: 'Form Creator',
    seoTitle: 'Create a Fillable PDF Form: Add Text Fields, Checkboxes and Dropdowns',
    metaDescription: 'Turn any PDF into a fillable form. Add text fields, checkboxes, radio buttons and dropdowns, then save. Free, no sign-up, nothing uploaded.',
    keywords: ['create fillable pdf', 'make pdf fillable', 'pdf form creator', 'add form fields to pdf', 'fillable form maker free'],
    description: `
      <p>Form Creator turns a flat PDF (a form you designed in a word processor, or a scanned paper form) into one people can fill in on screen. Click on the page to place fields where the answers should go.</p>
      <h3>Field types</h3>
      <ul>
        <li><strong>Text fields</strong> for names, dates and answers, with a multiline option for longer text.</li>
        <li><strong>Checkboxes</strong> for yes/no and "tick all that apply".</li>
        <li><strong>Radio buttons</strong> for a single choice from a group.</li>
        <li><strong>Dropdowns</strong> for long fixed lists; type the options one per line.</li>
      </ul>
      <p>Drag fields to move them, pull the corner to resize, and give each a clear name. You can save your work as a project and come back to it later; projects are stored in your browser.</p>
      <h3>Before you send it</h3>
      <p>Test the form in <a href="/en/tools/form-filler/">Form Filler</a> and in another PDF reader. Our guide to <a href="/en/blog/best-free-pdf-form-filler-and-creator/">filling and creating PDF forms</a> has a checklist. For forms that react to answers, see <a href="/en/tools/form-logic-designer/">Form Logic Designer</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the form you designed, or a scanned paper form.' },
      { step: 2, title: 'Pick a field type', description: 'Choose text field, checkbox, radio or dropdown from the toolbar.' },
      { step: 3, title: 'Place and size fields', description: 'Click on the page, then drag and resize. Set each field\'s name and options.' },
      { step: 4, title: 'Create the form', description: 'Click Create Form and download the fillable PDF.' },
    ],
    useCases: [
      { title: 'Client intake', description: 'Send new clients a form they can fill in and return without printing.', icon: 'clipboard' },
      { title: 'Event registration', description: 'Make a sign-up form with checkboxes for sessions and a dropdown for dietary needs.', icon: 'user' },
      { title: 'Digitising paper forms', description: 'Turn an old scanned form into one that can be completed on screen.', icon: 'scan' },
    ],
    faq: [
      { question: 'Can I edit the form later?', answer: 'Yes. Save it as a project, or open the PDF again and adjust the fields.' },
      { question: 'Will the form work in other PDF readers?', answer: 'The fields are standard PDF form fields that mainstream readers support. Test in the reader your recipients will use.' },
      { question: 'Can people sign the form?', answer: 'They can add a signature with Sign PDF after filling it in.' },
    ],
  },

  'png-to-pdf': {
    title: 'PNG to PDF',
    seoTitle: 'PNG to PDF: Convert Screenshots and Graphics to PDF',
    metaDescription: 'Convert PNG screenshots, diagrams and graphics into a PDF without losing sharpness. Reorder pages and choose page size. Free and private.',
    keywords: ['png to pdf', 'convert png to pdf', 'screenshot to pdf', 'png images to pdf', 'combine png into pdf'],
    description: `
      <p>PNG to PDF turns PNG images into PDF pages. PNG is the format of most screenshots, diagrams and exported graphics, and it's lossless, so text and sharp edges in your images stay crisp in the PDF.</p>
      <p>Add several PNGs to combine them into one document in the order you choose. You can fit each page to its image, or place images on standard A4 or Letter pages with margins, and choose to fit, fill or keep the original size.</p>
      <h3>Handy options</h3>
      <ul>
        <li><strong>Split into multiple PDFs</strong>: set how many images go in each PDF and download a ZIP, handy for turning a folder of screenshots into separate files.</li>
        <li><strong>Transparent areas</strong> show as the page background.</li>
      </ul>
      <p>Mixing PNG with JPG, HEIC or other formats? Use <a href="/en/tools/image-to-pdf/">Image to PDF</a>, which accepts them all.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add PNG images', description: 'Drop your PNG files onto the page.' },
      { step: 2, title: 'Order them', description: 'Drag the images into the order you want.' },
      { step: 3, title: 'Choose layout', description: 'Set page size, orientation, margins and fit mode.' },
      { step: 4, title: 'Convert', description: 'Click Convert to PDF and download.' },
    ],
    useCases: [
      { title: 'Bug reports and evidence', description: 'Collect screenshots into one PDF to send to support or keep as a record.', icon: 'monitor' },
      { title: 'Diagrams and charts', description: 'Put exported diagrams into a PDF without blurring their lines.', icon: 'bar-chart' },
      { title: 'Design proofs', description: 'Send a client a PDF of PNG mock-ups.', icon: 'palette' },
    ],
    faq: [
      { question: 'Will my screenshots stay sharp?', answer: 'Yes. PNG images are placed in the PDF without lossy recompression.' },
      { question: 'Can I make one PDF per image?', answer: 'Yes. Use "Split into multiple PDFs" with 1 image per PDF and download them as a ZIP.' },
      { question: 'Can I add JPG photos too?', answer: 'Use Image to PDF for a mix of formats.' },
    ],
  },

  'n-up-pdf': {
    title: 'N-Up PDF',
    seoTitle: 'N-Up PDF: Print 2, 4 or More Pages per Sheet',
    metaDescription: 'Put several PDF pages on one sheet: 2-up, 4-up, 9-up or a custom grid. Add borders, margins and choose reading order. Free, private, saves paper.',
    keywords: ['n-up pdf', 'multiple pages per sheet pdf', '2 pages per sheet pdf', '4 up pdf', 'print slides as handouts'],
    description: `
      <p>N-Up PDF places several pages side by side on each sheet. Print a 40-slide deck as ten 4-up sheets, read two pages of a book side by side, or make a compact handout.</p>
      <h3>Layout choices</h3>
      <ul>
        <li><strong>Pages per sheet</strong>: 2, 4, 6, 9 and more, or a custom grid of columns and rows.</li>
        <li><strong>Output page size and orientation</strong>: 2-up usually looks best on landscape paper, 4-up on portrait.</li>
        <li><strong>Reading order</strong>: left to right then down, or top to bottom.</li>
        <li><strong>Margins, gutters and borders</strong>: add space and a thin border so pages are easy to tell apart.</li>
      </ul>
      <p>A preview shows how many sheets you'll end up with before you create the file.</p>
      <h3>Good to know</h3>
      <p>Each page gets smaller, so check that text is still readable, especially at 6-up and beyond. Unlike "print multiple pages" in a print dialog, this creates a PDF you can share, so everyone prints the same layout.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Pick a layout', description: 'Choose how many pages per sheet, or set a custom grid.' },
      { step: 3, title: 'Adjust details', description: 'Set paper size, orientation, reading order, margins and borders.' },
      { step: 4, title: 'Create and download', description: 'Create the N-up PDF and print or share it.' },
    ],
    useCases: [
      { title: 'Lecture handouts', description: 'Print slides four or six to a page to save paper.', icon: 'presentation' },
      { title: 'Proofreading', description: 'See spreads of a document side by side.', icon: 'book-open' },
      { title: 'Cheat sheets', description: 'Shrink several reference pages onto one sheet.', icon: 'grid' },
    ],
    faq: [
      { question: 'How many pages per sheet should I use?', answer: '2-up for normal reading, 4-up for slides, 6-up or more only for large text.' },
      { question: 'Can I add lines between pages?', answer: 'Yes. Turn on borders and choose a colour.' },
      { question: 'Is this different from my printer\'s multiple-pages setting?', answer: 'The result is the same on paper, but this creates a PDF you can send so everyone gets the same layout.' },
    ],
  },

  'pdf-to-greyscale': {
    title: 'PDF to Greyscale',
    seoTitle: 'Convert PDF to Greyscale (Black and White)',
    metaDescription: 'Turn a colour PDF into greyscale to save ink or meet submission rules. Choose the conversion method, quality and pages. Free and private.',
    keywords: ['pdf to greyscale', 'pdf to black and white', 'convert pdf to grayscale', 'remove colour from pdf', 'pdf grayscale converter'],
    description: `
      <p>PDF to Greyscale removes colour from a PDF. That saves colour ink when printing, meets portals and printers that require black-and-white documents, and shows you how a document will look on a mono printer before you print a hundred copies.</p>
      <h3>Conversion methods</h3>
      <ul>
        <li><strong>Luminosity</strong> (recommended) weights colours the way the eye perceives brightness, so reds and greens stay distinguishable.</li>
        <li><strong>Average</strong> simply averages the colour channels.</li>
        <li><strong>Lightness</strong> uses the midpoint of the brightest and darkest channel, which gives a flatter result.</li>
      </ul>
      <h3>Good to know</h3>
      <p>Pages are rendered as greyscale images, so text on converted pages is no longer selectable. Choose a higher quality for small print, and limit the conversion to a page range if only some pages need it. If you need searchable text afterwards, run <a href="/en/tools/ocr-pdf/">OCR PDF</a> on the result.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the colour PDF onto the page.' },
      { step: 2, title: 'Pick a method', description: 'Luminosity suits most documents.' },
      { step: 3, title: 'Choose quality and pages', description: 'Set quality and, if needed, a page range.' },
      { step: 4, title: 'Convert', description: 'Download the greyscale PDF.' },
    ],
    useCases: [
      { title: 'Saving ink', description: 'Print colour reports in black and white without colour cartridges.', icon: 'printer' },
      { title: 'Submission rules', description: 'Meet portals or print shops that require greyscale files.', icon: 'file-check' },
      { title: 'Checking contrast', description: 'See whether charts still make sense without colour.', icon: 'eye' },
    ],
    faq: [
      { question: 'Will the text still be selectable?', answer: 'No. Pages are rendered as greyscale images. Run OCR PDF afterwards if you need selectable text.' },
      { question: 'Which method should I choose?', answer: 'Luminosity. It keeps colours that differ in brightness distinguishable.' },
      { question: 'Will the file get smaller?', answer: 'It depends on the original. Image-heavy colour files often shrink; text-only files may grow because pages become images.' },
    ],
  },

  'pdf-to-pptx': {
    title: 'PDF to PowerPoint',
    seoTitle: 'PDF to PowerPoint: Turn PDF Pages into Slides',
    metaDescription: 'Convert a PDF into a PowerPoint file with one slide per page. Choose image quality. Free, runs in your browser, no upload.',
    keywords: ['pdf to powerpoint', 'pdf to pptx', 'convert pdf to slides', 'pdf to ppt', 'pdf pages to slides'],
    description: `
      <p>PDF to PowerPoint creates a .pptx file with one slide for each page of your PDF. It's the quickest way to present a PDF in a slideshow, or to drop pages of a report into an existing deck.</p>
      <h3>How it converts</h3>
      <p>Each page is placed on its slide as a high-quality image, so the slide looks exactly like the PDF page, with fonts, charts and layout intact. The trade-off is that the text on the slide is part of the image, not editable text boxes. You can still add your own text, shapes and notes on top.</p>
      <h3>Choosing quality</h3>
      <ul>
        <li><strong>150 DPI</strong> is a good balance for projecting.</li>
        <li><strong>200–300 DPI</strong> keeps small print sharp on large screens, at a bigger file size.</li>
        <li><strong>72 DPI</strong> keeps the file small for email.</li>
      </ul>
      <p>If you need to edit the text itself, convert with <a href="/en/tools/pdf-to-docx/">PDF to Word</a> instead and copy the text into your slides.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Pick image quality', description: 'Medium (150 DPI) suits most presentations.' },
      { step: 3, title: 'Convert', description: 'Click Convert to PowerPoint.' },
      { step: 4, title: 'Download and present', description: 'Open the .pptx and add notes or extra slides.' },
    ],
    useCases: [
      { title: 'Presenting a report', description: 'Show pages of a PDF report in a meeting as slides.', icon: 'presentation' },
      { title: 'Reusing pages in a deck', description: 'Copy individual slides into an existing presentation.', icon: 'copy' },
      { title: 'Teaching', description: 'Turn worksheet pages into slides you can annotate in class.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Can I edit the text on the slides?', answer: 'No. Each slide contains an image of the page. Add new text boxes on top, or use PDF to Word to get editable text.' },
      { question: 'Will the slides look like the PDF?', answer: 'Yes. Because each page is an image, fonts and layout are preserved exactly.' },
      { question: 'Is my PDF uploaded?', answer: 'No. Conversion happens in your browser.' },
    ],
  },

  'extract-images': {
    title: 'Extract Images from PDF',
    seoTitle: 'Extract Images from a PDF',
    metaDescription: 'Save the photos and graphics embedded in a PDF as image files. Filter out tiny icons, download one by one or as ZIP. Free and private.',
    keywords: ['extract images from pdf', 'save images from pdf', 'pdf image extractor', 'get pictures out of pdf', 'download images from pdf'],
    description: `
      <p>Extract Images pulls out the pictures embedded in a PDF (photos, illustrations, logos and charts saved as images) and saves them as separate image files. You get the images themselves, not screenshots of the pages.</p>
      <h3>Filtering out the clutter</h3>
      <p>PDFs often contain lots of tiny images: bullets, icons, decorative lines and background tiles. Set a <strong>minimum width, height or file size</strong> to skip them and keep only the images you care about.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Each image is extracted as it was stored in the PDF, which is often at higher resolution than it appears on the page.</li>
        <li>Charts and diagrams drawn as vector shapes aren't images, so they won't be extracted. Use <a href="/en/tools/pdf-to-png/">PDF to PNG</a> to capture the whole page, or <a href="/en/tools/vector-extractor/">Vector Extractor</a>.</li>
        <li>In a scanned PDF, each page is usually one big image, so you'll get one image per page.</li>
        <li>Only reuse images you have the right to use.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add PDFs', description: 'Select one or more PDFs.' },
      { step: 2, title: 'Set filters', description: 'Set minimum width, height or size to skip small icons.' },
      { step: 3, title: 'Extract', description: 'Click Extract Images and browse the results.' },
      { step: 4, title: 'Download', description: 'Save individual images or download them all as a ZIP.' },
    ],
    useCases: [
      { title: 'Recovering your photos', description: 'Get photos back out of a brochure or report when you no longer have the originals.', icon: 'image' },
      { title: 'Reusing logos and graphics', description: 'Pull your own logo or product shots from a PDF for a new document.', icon: 'palette' },
      { title: 'Research', description: 'Collect figures from papers for notes and presentations, with proper attribution.', icon: 'book' },
    ],
    faq: [
      { question: 'Why are some charts missing?', answer: 'Charts drawn as vector shapes are not images. Convert the page with PDF to PNG instead.' },
      { question: 'Are images extracted at full quality?', answer: 'Yes. They are saved as stored in the PDF, often at higher resolution than displayed.' },
      { question: 'Why did I get one image per page?', answer: 'The PDF is probably a scan, where each page is a single image.' },
    ],
  },

  'extract-tables': {
    title: 'Extract Tables from PDF',
    seoTitle: 'Extract Tables from a PDF to CSV, JSON or Markdown',
    metaDescription: 'Find tables in a PDF and export them as CSV, JSON or Markdown. Set page range and minimum size. Free, private, nothing uploaded.',
    keywords: ['extract tables from pdf', 'pdf table to csv', 'pdf table extractor', 'pdf to json table', 'pdf table to markdown'],
    description: `
      <p>Extract Tables finds the tables in a PDF and gives you their contents as structured data. Choose the format that fits what you'll do next:</p>
      <ul>
        <li><strong>CSV</strong> opens in any spreadsheet program and imports into most databases.</li>
        <li><strong>JSON</strong> is easy to process in code and scripts.</li>
        <li><strong>Markdown</strong> pastes straight into documentation, wikis and notes.</li>
      </ul>
      <h3>Tuning the detection</h3>
      <p>Set a <strong>page range</strong> to look only where the tables are, and a <strong>minimum number of columns and rows</strong> so that two-column layouts and short lists aren't mistaken for tables. You can also include the page number with each table so you know where it came from.</p>
      <h3>Good to know</h3>
      <p>Detection works on PDFs with real text. Run scans through <a href="/en/tools/ocr-pdf/">OCR PDF</a> first. For an Excel workbook with one sheet per page, use <a href="/en/tools/pdf-to-excel/">PDF to Excel</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF with tables onto the page.' },
      { step: 2, title: 'Choose a format', description: 'CSV, JSON or Markdown.' },
      { step: 3, title: 'Narrow it down', description: 'Set a page range and minimum columns and rows if needed.' },
      { step: 4, title: 'Extract and download', description: 'Click Extract Tables and save the file.' },
    ],
    useCases: [
      { title: 'Data analysis', description: 'Load tables from reports into a spreadsheet or script.', icon: 'database' },
      { title: 'Documentation', description: 'Move a table from a PDF manual into a wiki as Markdown.', icon: 'book' },
      { title: 'Automation', description: 'Feed table data as JSON into your own tools.', icon: 'zap' },
    ],
    faq: [
      { question: 'Does it work on scanned PDFs?', answer: 'Run OCR PDF first so the tables contain real text.' },
      { question: 'It picked up text that is not a table.', answer: 'Raise the minimum columns and rows so only real tables are detected.' },
      { question: 'Can I get Excel output?', answer: 'Use PDF to Excel for an .xlsx workbook, or open the CSV in Excel.' },
    ],
  },

  'find-and-redact': {
    title: 'Find and Redact',
    seoTitle: 'Find and Redact: Search a PDF and Black Out Every Match',
    metaDescription: 'Search a PDF for names, numbers or patterns and redact every match at once. Supports whole words, case and regular expressions. Free and private.',
    keywords: ['find and redact pdf', 'redact all instances pdf', 'search and redact', 'redact names in pdf', 'regex redaction pdf'],
    description: `
      <p>When a name, account number or email address appears dozens of times in a long document, marking each one by hand is slow and it's easy to miss one. Find and Redact searches the whole PDF and lets you redact every match in one go.</p>
      <h3>Searching precisely</h3>
      <ul>
        <li>Enter several terms at once, separated by commas or one per line.</li>
        <li><strong>Case sensitive</strong> and <strong>whole words only</strong> avoid catching parts of other words.</li>
        <li><strong>Regular expressions</strong> match patterns rather than fixed text, such as any 10-digit number or any email address.</li>
      </ul>
      <p>Every match is listed with its page so you can review them, filter by page, and untick any that shouldn't be redacted. Choose the redaction colour, and optionally print replacement text such as <code>[REDACTED]</code> in the box.</p>
      <h3>Good to know</h3>
      <p>Search only finds real text. Text inside scanned images or photos won't be found; use <a href="/en/tools/redact-pdf/">Redact PDF</a> to mark those areas by hand. Afterwards, check the result by trying to search for or copy one of the redacted terms. Our guide on <a href="/en/blog/how-to-redact-a-pdf-properly/">redacting a PDF properly</a> covers the rest of the checklist.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the document onto the page.' },
      { step: 2, title: 'Enter search terms', description: 'Type names, numbers or patterns, and set case, whole-word or regex options.' },
      { step: 3, title: 'Review matches', description: 'Check the list and untick anything that should stay.' },
      { step: 4, title: 'Redact and download', description: 'Apply the redactions and verify the result.' },
    ],
    useCases: [
      { title: 'Anonymising documents', description: 'Remove every mention of a person before sharing a report.', icon: 'user' },
      { title: 'Financial records', description: 'Black out all account and card numbers with one pattern.', icon: 'database' },
      { title: 'Disclosure', description: 'Redact the same confidential terms throughout a long bundle.', icon: 'scale' },
    ],
    faq: [
      { question: 'Can it find text in scanned pages?', answer: 'No, only real text. Use Redact PDF to mark areas on scans, or run OCR first to find what is there.' },
      { question: 'How do I match all email addresses?', answer: 'Turn on regular expressions and use a pattern for emails, then review the matches before redacting.' },
      { question: 'Can I skip some matches?', answer: 'Yes. Untick any match in the list before applying.' },
    ],
  },

  'sanitize-pdf': {
    title: 'Sanitize PDF',
    seoTitle: 'Sanitize PDF: Remove Scripts, Attachments, Links and Hidden Data',
    metaDescription: 'Strip JavaScript, attachments, external links, form actions, metadata and annotations from a PDF before you share or open it. Free and private.',
    keywords: ['sanitize pdf', 'remove javascript from pdf', 'clean pdf', 'remove attachments pdf', 'safe pdf', 'strip hidden data pdf'],
    description: `
      <p>Sanitize PDF removes the parts of a PDF that can do something rather than just display: scripts, embedded files, links to outside websites and form actions that send data somewhere. It can also strip metadata and annotations. What's left is the visible document.</p>
      <h3>What you can remove</h3>
      <ul>
        <li><strong>JavaScript</strong>: code that runs when the document opens or when you click.</li>
        <li><strong>Attachments</strong>: other files hidden inside the PDF.</li>
        <li><strong>External links</strong>: links that open websites.</li>
        <li><strong>Form actions</strong>: buttons that submit data to a server.</li>
        <li><strong>Metadata</strong>: author, software and dates.</li>
        <li><strong>Annotations</strong>: comments, highlights and markups.</li>
      </ul>
      <h3>When to use it</h3>
      <p>Before publishing a document, or sharing one that came from outside your organisation, sanitizing removes content that could be unwanted or unsafe. It's also a sensible step before archiving. See <a href="/en/blog/can-a-pdf-have-a-virus/">can a PDF have a virus?</a> for background. For deeper removal of hidden layers and earlier versions, use <a href="/en/tools/deep-sanitize/">Deep Metadata Sanitizer</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page. It is processed in your browser.' },
      { step: 2, title: 'Choose what to remove', description: 'Tick scripts, attachments, links, form actions, metadata or annotations.' },
      { step: 3, title: 'Sanitize', description: 'Click Sanitize PDF. The removed items are listed.' },
      { step: 4, title: 'Download', description: 'Save the cleaned copy.' },
    ],
    useCases: [
      { title: 'Publishing', description: 'Clean documents before putting them on a website.', icon: 'globe' },
      { title: 'Files from outside', description: 'Remove active content from PDFs received from unknown senders.', icon: 'shield' },
      { title: 'Archiving', description: 'Keep only the visible content in long-term records.', icon: 'archive' },
    ],
    faq: [
      { question: 'Does sanitizing change how the pages look?', answer: 'Visible page content stays. Removing annotations takes away comments and highlights, so leave that option off if you need them.' },
      { question: 'Will links stop working?', answer: 'If you remove external links, yes. Internal navigation within the document is unaffected.' },
      { question: 'Is it safe to sanitize a suspicious file here?', answer: 'The tool rewrites the file without running any of its scripts, and the file never leaves your device.' },
    ],
  },

  'repair-pdf': {
    title: 'Repair PDF',
    seoTitle: 'Repair a Damaged or Corrupted PDF',
    metaDescription: 'Fix PDFs that will not open, show errors or display blank pages. Rebuilds the file structure in your browser with qpdf. Free and private.',
    keywords: ['repair pdf', 'fix corrupted pdf', 'pdf won\'t open', 'recover damaged pdf', 'pdf repair tool free'],
    description: `
      <p>PDFs get damaged more often than you'd think: a download that stopped early, an email attachment that was mangled, a file saved by buggy software, or a disk error. The symptoms are familiar: "the file is damaged and could not be repaired", missing pages, or a reader that crashes.</p>
      <p>Repair PDF rebuilds the file's internal structure using qpdf, a long-established open-source PDF toolkit, running in your browser. It reconstructs the cross-reference table that tells a reader where each part of the file is, and rewrites the document cleanly. Many "broken" files open normally afterwards.</p>
      <h3>What it can and can't fix</h3>
      <ul>
        <li><strong>Usually fixable</strong>: broken or missing cross-reference tables, wrong offsets, structural errors from bad software.</li>
        <li><strong>Partly fixable</strong>: files cut off part-way; pages before the cut are often recovered.</li>
        <li><strong>Not fixable</strong>: data that's simply missing or overwritten. If a download stopped half-way, downloading it again is the real fix.</li>
      </ul>
      <p>Repairing is also a good first step when another tool refuses a file, or before converting to <a href="/en/tools/pdf-to-pdfa/">PDF/A</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the damaged PDFs', description: 'Drop one or more files onto the page.' },
      { step: 2, title: 'Repair', description: 'Click Repair PDFs.' },
      { step: 3, title: 'Download and check', description: 'Open the repaired file and check every page.' },
    ],
    useCases: [
      { title: 'Files that will not open', description: 'Rescue a PDF that shows a "damaged file" error.', icon: 'refresh-cw' },
      { title: 'Before other tools', description: 'Fix a file that merge, compress or convert tools reject.', icon: 'check-circle' },
      { title: 'Old archives', description: 'Clean up PDFs produced by outdated software before archiving.', icon: 'history' },
    ],
    faq: [
      { question: 'Can it recover a half-downloaded file?', answer: 'Sometimes it recovers the pages that arrived. Downloading the file again is the more reliable fix.' },
      { question: 'Will repairing change the content?', answer: 'No. It rebuilds the structure; the pages themselves are unchanged.' },
      { question: 'Is my file uploaded?', answer: 'No. qpdf runs in your browser.' },
    ],
  },

  'fix-page-size': {
    title: 'Fix Page Size',
    seoTitle: 'Fix PDF Page Size: Make Every Page A4, Letter or Custom',
    metaDescription: 'Convert mixed page sizes in a PDF to one size such as A4 or Letter. Fit, fill, stretch or centre the content. Free and private.',
    keywords: ['change pdf page size', 'resize pdf to a4', 'pdf to letter size', 'uniform page size pdf', 'convert pdf page size'],
    description: `
      <p>A merged PDF often mixes page sizes: an A4 report, a US Letter form, a phone-photo page that's tall and narrow. Printers then scale each page differently or ask for different paper, and portals sometimes reject the file. Fix Page Size puts every page on the same size of paper.</p>
      <h3>How content is placed</h3>
      <ul>
        <li><strong>Fit</strong>: scales content to fit inside the page without distortion. The safest choice.</li>
        <li><strong>Fill</strong>: scales content to cover the whole page, which may crop the edges.</li>
        <li><strong>Stretch</strong>: fills the page exactly, distorting the content if the proportions differ.</li>
        <li><strong>Center</strong>: keeps the original size and centres it on the new page.</li>
      </ul>
      <p>Choose a standard size such as A4 or Letter, or enter a custom width and height in points (72 points = 1 inch). Orientation can follow each page automatically or be fixed to portrait or landscape.</p>
      <p>Check sizes before and after with <a href="/en/tools/page-dimensions/">Page Dimensions</a>. For printing tips, see <a href="/en/blog/crop-pdf-margins-for-printing/">cropping and fixing page sizes for print</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Choose the size', description: 'Pick A4, Letter or another size, or enter a custom size.' },
      { step: 3, title: 'Choose scaling', description: 'Fit is safest; Fill, Stretch and Center suit special cases.' },
      { step: 4, title: 'Apply and download', description: 'Click Fix Page Sizes and save.' },
    ],
    useCases: [
      { title: 'Printing mixed documents', description: 'Make every page print on A4 or Letter without surprises.', icon: 'printer' },
      { title: 'Portal requirements', description: 'Meet upload rules that require a specific page size.', icon: 'file-check' },
      { title: 'International documents', description: 'Convert US Letter files to A4, or the other way round.', icon: 'globe' },
    ],
    faq: [
      { question: 'Which scaling mode should I use?', answer: 'Fit. It never crops or distorts content.' },
      { question: 'How do I enter a custom size?', answer: 'Choose Custom and enter width and height in points. 72 points equal one inch; A4 is 595 × 842 points.' },
      { question: 'Will text get blurry?', answer: 'No. Content is scaled, not rasterised, so text stays sharp.' },
    ],
  },

  'compare-pdfs': {
    title: 'Compare PDFs',
    seoTitle: 'Compare Two PDFs and See What Changed',
    metaDescription: 'Compare two versions of a PDF side by side, as an overlay, or as a highlighted difference view. Spot changed text and layout. Free and private.',
    keywords: ['compare pdf', 'compare two pdf files', 'pdf diff', 'find differences between pdfs', 'compare pdf versions'],
    description: `
      <p>Compare PDFs shows what's different between two versions of a document: a contract before and after the other side's edits, a revised report, or a new edition of a form. Add the original and the modified file and step through the pages.</p>
      <h3>Three ways to look</h3>
      <ul>
        <li><strong>Side by side</strong>: both versions next to each other, page by page.</li>
        <li><strong>Overlay</strong>: one on top of the other with adjustable opacity, which makes small shifts in layout obvious.</li>
        <li><strong>Differences</strong>: changed areas highlighted in red so you can jump straight to them.</li>
      </ul>
      <p>The page overview shows which pages contain changes, and fullscreen mode helps with detailed documents.</p>
      <h3>Why compare locally</h3>
      <p>The documents people compare are often contracts and drafts under negotiation. Comparing in your browser means neither version is uploaded. Still, read changed pages carefully: a comparison tool shows you where to look, but the judgement about what a change means is yours.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the original', description: 'Upload the first (original) PDF.' },
      { step: 2, title: 'Add the new version', description: 'Upload the second (modified) PDF.' },
      { step: 3, title: 'Compare', description: 'Click Compare PDFs.' },
      { step: 4, title: 'Review', description: 'Switch between side by side, overlay and differences, and use the page overview to find changes.' },
    ],
    useCases: [
      { title: 'Contract negotiation', description: 'Check exactly what changed in the latest draft before signing.', icon: 'file-signature' },
      { title: 'Proofreading revisions', description: 'Confirm that requested corrections were made and nothing else changed.', icon: 'search' },
      { title: 'Form versions', description: 'See what changed in a new edition of an official form.', icon: 'clipboard-check' },
    ],
    faq: [
      { question: 'Does it work on scanned PDFs?', answer: 'The visual overlay and difference views work on any pages. Text-level comparison needs real text, so run OCR on scans first.' },
      { question: 'Do the files need the same number of pages?', answer: 'No, but inserted or removed pages shift everything after them, so compare matching pages.' },
      { question: 'Are my documents uploaded?', answer: 'No. The comparison runs in your browser.' },
    ],
  },

  'digital-sign-pdf': {
    title: 'Digital Signature',
    seoTitle: 'Digitally Sign a PDF with a Certificate (.pfx, .p12, .pem)',
    metaDescription: 'Apply a certificate-based digital signature to a PDF using your own .pfx, .p12 or .pem certificate. Optional visible signature. Free and private.',
    keywords: ['digital signature pdf', 'sign pdf with certificate', 'pfx sign pdf', 'p12 pdf signature', 'certificate signature pdf'],
    description: `
      <p>A digital signature is different from a picture of your handwriting. It uses a certificate to mathematically seal the document: anyone can check who signed it, and any change made after signing shows up as a broken signature. Some legal, business and government processes require this kind of signature.</p>
      <h3>What you need</h3>
      <p>A signing certificate in <strong>.pfx, .p12 or .pem</strong> format, and its password. Certificates are issued by certificate authorities, employers or some national ID schemes. Your certificate and its password are used only in your browser and never sent anywhere.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Reason, location and contact info</strong> are recorded in the signature.</li>
        <li><strong>Visible signature</strong>: add a box on the first, last or every page, with optional image and text, so readers see the signature on the page as well as in the signature panel.</li>
      </ul>
      <h3>Good to know</h3>
      <p>Sign last: editing the PDF afterwards invalidates the signature. An expired certificate can still sign, but readers will show the signature as invalid. Check a signed file with <a href="/en/tools/validate-signature/">Validate Signature</a>. For everyday agreements, a simple <a href="/en/tools/sign-pdf/">drawn or typed signature</a> is often enough.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the PDF', description: 'Drop the final version of the document onto the page.' },
      { step: 2, title: 'Load your certificate', description: 'Upload your .pfx, .p12 or .pem file and unlock it with its password.' },
      { step: 3, title: 'Set signature details', description: 'Add a reason, location and contact info, and choose whether to show a visible signature.' },
      { step: 4, title: 'Sign and download', description: 'Sign the PDF and check it with Validate Signature.' },
    ],
    useCases: [
      { title: 'Regulated submissions', description: 'Sign documents for processes that require certificate signatures.', icon: 'scale' },
      { title: 'Tamper evidence', description: 'Make any later change to a report or certificate detectable.', icon: 'lock' },
      { title: 'Business approvals', description: 'Sign approvals with the certificate issued by your organisation.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Is my certificate uploaded?', answer: 'No. The certificate and password are used in your browser only.' },
      { question: 'Why does the signature show as invalid?', answer: 'Common reasons are an expired certificate, a certificate the reader does not trust, or changes made after signing.' },
      { question: 'What is the difference from Sign PDF?', answer: 'Sign PDF places an image of your signature. A digital signature cryptographically seals the document and identifies the signer.' },
    ],
  },

  // ==================== BATCH 3 ====================
  'epub-to-pdf': {
    title: 'EPUB to PDF',
    seoTitle: 'EPUB to PDF: Convert E-books with Real, Searchable Text',
    metaDescription: 'Convert EPUB e-books to PDF in your browser. Text stays real and searchable, not images. Free, no upload, no account.',
    keywords: ['epub to pdf', 'convert epub to pdf', 'ebook to pdf', 'epub converter', 'epub to pdf free'],
    description: `
      <p>EPUB is the most common e-book format, but it's designed to reflow on e-readers, not to print or to open on every device. EPUB to PDF lays the book out into fixed pages so you can print it, annotate it in a PDF reader, or open it on a device that doesn't read EPUB.</p>
      <p>The conversion uses PyMuPDF, an established open-source document engine, running in your browser. Text is converted as real text, so the PDF stays searchable and selectable, and much smaller than it would be if every page were an image.</p>
      <h3>Good to know</h3>
      <ul>
        <li>E-books with DRM (copy protection) can't be converted. This tool is for books you own without DRM, such as many free classics, self-published titles and documents you made yourself.</li>
        <li>EPUB layout is flexible, so the page breaks in the PDF won't match any particular e-reader.</li>
        <li>The converter downloads the first time you use it, then starts faster.</li>
      </ul>
      <p>Other e-book formats: <a href="/en/tools/mobi-to-pdf/">MOBI and AZW</a>, <a href="/en/tools/fb2-to-pdf/">FB2</a> and <a href="/en/tools/djvu-to-pdf/">DjVu</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the EPUB', description: 'Drop an .epub file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF. The first run takes longer while the converter loads.' },
      { step: 3, title: 'Download', description: 'Save the PDF and open it in any reader.' },
    ],
    useCases: [
      { title: 'Printing a book', description: 'Print chapters of a DRM-free e-book for study or reading on paper.', icon: 'printer' },
      { title: 'Annotating', description: 'Highlight and comment in a PDF reader that has better markup tools.', icon: 'edit' },
      { title: 'Any device', description: 'Read on a device or app that only supports PDF.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Will the text be searchable?', answer: 'Yes. Text is converted as real text, not images.' },
      { question: 'Can I convert books with DRM?', answer: 'No. Copy-protected e-books cannot be converted.' },
      { question: 'Are images included?', answer: 'Yes. Images in the e-book are placed in the PDF.' },
    ],
  },

  'mobi-to-pdf': {
    title: 'MOBI to PDF',
    seoTitle: 'MOBI to PDF: Convert Kindle-format E-books (MOBI, AZW, AZW3)',
    metaDescription: 'Convert DRM-free MOBI, AZW and AZW3 e-books to PDF with searchable text. Free and private, runs in your browser.',
    keywords: ['mobi to pdf', 'azw3 to pdf', 'azw to pdf', 'kindle book to pdf', 'convert mobi'],
    description: `
      <p>MOBI, AZW and AZW3 are e-book formats used mainly by Kindle-family readers. MOBI to PDF converts DRM-free files in those formats into a standard PDF that opens anywhere, prints properly, and keeps its text searchable.</p>
      <p>The conversion runs with PyMuPDF in your browser, so the book isn't uploaded, and text stays as real text rather than pictures of pages.</p>
      <h3>About DRM</h3>
      <p>E-books bought from online stores are usually copy-protected and can't be converted by this or any legitimate tool. Files that convert are typically your own documents sent to an e-reader, free public-domain books, and DRM-free purchases.</p>
      <p>For EPUB files, use <a href="/en/tools/epub-to-pdf/">EPUB to PDF</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the e-book', description: 'Drop a .mobi, .azw or .azw3 file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF and wait for the converter on first use.' },
      { step: 3, title: 'Download', description: 'Save the PDF.' },
    ],
    useCases: [
      { title: 'Your own documents', description: 'Get back a PDF of a document you converted for your e-reader.', icon: 'file-text' },
      { title: 'Public-domain books', description: 'Print or annotate free classics downloaded in MOBI format.', icon: 'book' },
      { title: 'Switching devices', description: 'Read DRM-free books on a tablet or computer without a Kindle app.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Why does my book not convert?', answer: 'It is most likely DRM-protected. Only DRM-free files can be converted.' },
      { question: 'Is AZW3 supported?', answer: 'Yes. MOBI, AZW and AZW3 files are accepted.' },
      { question: 'Will the PDF be searchable?', answer: 'Yes. Text is kept as real text.' },
    ],
  },

  'djvu-to-pdf': {
    title: 'DJVU to PDF',
    seoTitle: 'DjVu to PDF: Convert Scanned Books and Documents',
    metaDescription: 'Convert DjVu (.djvu, .djv) scanned books to PDF. Choose output DPI and image quality. Free, private, nothing uploaded.',
    keywords: ['djvu to pdf', 'convert djvu', 'djv to pdf', 'djvu converter free', 'open djvu file'],
    description: `
      <p>DjVu is a format built for scanned books and papers. It compresses scans very efficiently, which is why so many digitised books and old journals are distributed as .djvu files, but few devices and apps can open it. DjVu to PDF converts those files into a PDF that works everywhere.</p>
      <h3>Choosing settings</h3>
      <ul>
        <li><strong>Output DPI</strong> sets the resolution of each page. 150 DPI is comfortable for screen reading; 300 DPI is better for printing and small print.</li>
        <li><strong>Image quality</strong> controls JPEG compression of the pages. Lower quality makes a smaller file.</li>
      </ul>
      <h3>Good to know</h3>
      <p>Pages are converted as images, so expect the PDF to be larger than the DjVu file, which is unusually compact. If the scan needs to be searchable, run the PDF through <a href="/en/tools/ocr-pdf/">OCR PDF</a>, and use <a href="/en/tools/compress-pdf/">Compress PDF</a> if it's too big.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the DjVu file', description: 'Drop a .djvu or .djv file onto the page.' },
      { step: 2, title: 'Set DPI and quality', description: 'Pick a resolution and image quality for the pages.' },
      { step: 3, title: 'Convert and download', description: 'Save the PDF.' },
    ],
    useCases: [
      { title: 'Digitised books', description: 'Read scanned library books on devices without a DjVu reader.', icon: 'book-open' },
      { title: 'Old journals and papers', description: 'Convert archive scans for citation and annotation.', icon: 'archive' },
      { title: 'Printing', description: 'Print pages of a DjVu document from any PDF reader.', icon: 'printer' },
    ],
    faq: [
      { question: 'Why is the PDF bigger than the DjVu?', answer: 'DjVu compresses scans exceptionally well. Lower the DPI or quality, or compress the PDF afterwards.' },
      { question: 'Can I search the text?', answer: 'Run OCR PDF on the result to add searchable text.' },
      { question: 'What DPI should I choose?', answer: '150 for reading on screen, 300 for printing.' },
    ],
  },

  'xps-to-pdf': {
    title: 'XPS to PDF',
    seoTitle: 'XPS to PDF: Convert XPS and OXPS Print Files',
    metaDescription: 'Convert XPS documents, often created by "print to file" on Windows, into PDF. Free, private conversion in your browser.',
    keywords: ['xps to pdf', 'convert xps to pdf', 'open xps file', 'xps converter', 'microsoft xps to pdf'],
    description: `
      <p>XPS is a fixed-layout document format, similar in idea to PDF. You usually end up with an XPS file by accident: choosing the "XPS Document Writer" printer on Windows, or receiving a file from software that exports XPS. Most people, and most upload forms, expect PDF instead.</p>
      <p>XPS to PDF converts the file with PyMuPDF running in your browser. Because XPS already describes fixed pages, layout carries across faithfully, and text remains selectable.</p>
      <h3>Good to know</h3>
      <ul>
        <li>The converter downloads the first time you use it.</li>
        <li>To avoid XPS in future, choose a "Print to PDF" printer instead of the XPS writer when saving from other programs.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add the XPS file', description: 'Drop an .xps file onto the page.' },
      { step: 2, title: 'Convert', description: 'Click Convert to PDF.' },
      { step: 3, title: 'Download', description: 'Save the PDF.' },
    ],
    useCases: [
      { title: 'Accidental XPS prints', description: 'Turn a file "printed" to XPS into a PDF you can send.', icon: 'printer' },
      { title: 'Upload forms', description: 'Submit documents to portals that only accept PDF.', icon: 'globe' },
      { title: 'Sharing', description: 'Send a document recipients can open on any device.', icon: 'mail' },
    ],
    faq: [
      { question: 'What is an XPS file?', answer: 'A fixed-layout document format often created by the XPS Document Writer printer on Windows.' },
      { question: 'Will the layout change?', answer: 'No. XPS pages are fixed, so they convert to matching PDF pages.' },
      { question: 'Is the file uploaded?', answer: 'No. Conversion happens in your browser.' },
    ],
  },

  'markdown-to-pdf': {
    title: 'Markdown to PDF',
    seoTitle: 'Markdown to PDF: Write or Upload .md and Export a Clean PDF',
    metaDescription: 'Convert Markdown to a styled PDF with tables, task lists and code highlighting. Upload a .md file or write in the editor with live preview. Free.',
    keywords: ['markdown to pdf', 'md to pdf', 'convert markdown to pdf', 'readme to pdf', 'markdown pdf export'],
    description: `
      <p>Markdown to PDF turns Markdown into a neatly formatted PDF. Upload a .md file, or write directly in the editor and watch the preview update as you type.</p>
      <h3>What's supported</h3>
      <ul>
        <li>Headings, lists, links, images, quotes and emphasis.</li>
        <li><strong>GitHub Flavored Markdown</strong>: tables, task lists and strikethrough.</li>
        <li><strong>Syntax highlighting</strong> for code blocks.</li>
        <li>A choice of theme, page size and font size.</li>
      </ul>
      <p>It's ideal for README files, notes, documentation and reports written in Markdown, and for anyone who'd rather write in plain text than fight a word processor's formatting.</p>
      <p>Going the other way? <a href="/en/tools/pdf-to-markdown/">PDF to Markdown</a> extracts a PDF's text as Markdown.</p>
    `,
    howToUse: [
      { step: 1, title: 'Upload or write', description: 'Upload a .md file, or switch to the editor and type.' },
      { step: 2, title: 'Check the preview', description: 'Turn on preview to see the formatted result.' },
      { step: 3, title: 'Choose options', description: 'Pick a theme, page size and font size; enable tables and code highlighting.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Project documentation', description: 'Share a README or guide as a PDF with people who do not use code tools.', icon: 'book' },
      { title: 'Notes and reports', description: 'Write in plain text and export a tidy document.', icon: 'file-text' },
      { title: 'Coursework', description: 'Submit Markdown-written assignments in the PDF format markers expect.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Are tables supported?', answer: 'Yes, with GitHub Flavored Markdown turned on.' },
      { question: 'Can I write Markdown without a file?', answer: 'Yes. Use the built-in editor with live preview.' },
      { question: 'Is code highlighted?', answer: 'Yes, if syntax highlighting is enabled.' },
    ],
  },

  'txt-to-pdf': {
    title: 'Text to PDF',
    seoTitle: 'Text to PDF: Convert .txt Files with Your Choice of Font',
    metaDescription: 'Convert plain text files to PDF. Choose font, size, line spacing and page size, keep line breaks and wrap long lines. Free and private.',
    keywords: ['txt to pdf', 'text to pdf', 'convert text file to pdf', 'notepad to pdf', 'plain text to pdf'],
    description: `
      <p>Text to PDF turns plain .txt files into PDFs with proper margins, wrapping and page breaks. It's handy for notes, logs, lists, transcripts and anything written in a basic text editor that needs to be shared, printed or uploaded as a document.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Font, size and line spacing</strong>: a monospaced font keeps columns and code lined up; a proportional font reads better for prose.</li>
        <li><strong>Preserve line breaks</strong>: keep the text's lines exactly as written, which matters for poems, addresses and logs.</li>
        <li><strong>Wrap long lines</strong>: stop long lines running off the page.</li>
        <li><strong>Page size</strong>: A4, Letter and others.</li>
      </ul>
      <p>You can convert several text files at once. For headings, lists and tables, write in Markdown and use <a href="/en/tools/markdown-to-pdf/">Markdown to PDF</a> instead.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add text files', description: 'Drop one or more .txt files onto the page.' },
      { step: 2, title: 'Choose formatting', description: 'Pick font, size, line spacing and page size.' },
      { step: 3, title: 'Set line handling', description: 'Keep line breaks and wrap long lines as needed.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Logs and records', description: 'Turn exported logs or chat transcripts into a document for a report.', icon: 'file-text' },
      { title: 'Notes', description: 'Print or share notes written in a basic text editor.', icon: 'edit' },
      { title: 'Code listings', description: 'Print source code in a monospaced font with lines intact.', icon: 'monitor' },
    ],
    faq: [
      { question: 'Which font should I use for code?', answer: 'A monospaced font, so columns and indentation line up.' },
      { question: 'Will very long lines be cut off?', answer: 'Not if "Wrap long lines" is on.' },
      { question: 'Can I convert several files at once?', answer: 'Yes. Add multiple .txt files.' },
    ],
  },

  'email-to-pdf': {
    title: 'Email to PDF',
    seoTitle: 'Email to PDF: Save .eml and .msg Messages as PDF',
    metaDescription: 'Convert saved emails (.eml, .msg) to PDF with headers, body and attachments. Include CC/BCC, set timezone, embed attachments. Free and private.',
    keywords: ['email to pdf', 'eml to pdf', 'msg to pdf', 'save email as pdf', 'convert outlook email to pdf'],
    description: `
      <p>Email to PDF turns a saved email message into a PDF record: sender, recipients, date, subject and the message body, laid out like a printed email. It accepts both <strong>.eml</strong> files (saved by most mail apps) and <strong>.msg</strong> files (saved from desktop Outlook).</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Include CC/BCC</strong> to show everyone the message was sent to.</li>
        <li><strong>Embed attachments</strong> so the original files travel inside the PDF, or just <strong>list attachments</strong> by name.</li>
        <li><strong>Timezone</strong>, so the date and time shown match where the record will be used.</li>
      </ul>
      <h3>Why save emails as PDF?</h3>
      <p>Emails are often evidence: agreements, complaints, confirmations, instructions. A PDF is a stable copy you can file, print, attach to a claim or add to a bundle with <a href="/en/tools/merge-pdf/">Merge PDF</a>. Email often contains personal details, so it's converted on your device rather than on a server.</p>
    `,
    howToUse: [
      { step: 1, title: 'Save the email', description: 'In your mail app, save or drag the message out as an .eml or .msg file.' },
      { step: 2, title: 'Add it here', description: 'Drop the file onto the page.' },
      { step: 3, title: 'Choose options', description: 'Include CC/BCC, embed or list attachments, and set the timezone.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Evidence for disputes', description: 'Keep a printable record of agreements and complaints.', icon: 'scale' },
      { title: 'Record keeping', description: 'File order confirmations and instructions with other documents.', icon: 'archive' },
      { title: 'Case bundles', description: 'Add email correspondence to a PDF bundle in date order.', icon: 'layers' },
    ],
    faq: [
      { question: 'How do I get an .eml or .msg file?', answer: 'Most mail apps let you save a message or drag it to your desktop. Desktop Outlook saves .msg; most others save .eml.' },
      { question: 'Are attachments included?', answer: 'You can embed them inside the PDF, or just list their names.' },
      { question: 'Why does the time look wrong?', answer: 'Set the timezone option to the one you want dates shown in.' },
    ],
  },

  'cbz-to-pdf': {
    title: 'CBZ to PDF',
    seoTitle: 'CBZ to PDF: Convert Comic Book Archives to PDF',
    metaDescription: 'Convert .cbz comic archives to PDF for reading or printing on any device. Keep page proportions and choose image quality. Free and private.',
    keywords: ['cbz to pdf', 'convert cbz to pdf', 'comic to pdf', 'cbz converter', 'manga cbz to pdf'],
    description: `
      <p>A CBZ file is a ZIP archive of comic pages. Comic reader apps open them happily, but many devices, printers and general reading apps don't. CBZ to PDF turns the archive into a PDF with one page per image, in reading order.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Page size</strong>: keep each page at its image size, or use a standard size for printing.</li>
        <li><strong>Preserve aspect ratio</strong> so artwork isn't stretched.</li>
        <li><strong>Image quality</strong> to balance sharpness and file size.</li>
      </ul>
      <p>Comic archives are large, and converting locally avoids a long upload. For the opposite direction, with series metadata and right-to-left reading for manga, use <a href="/en/tools/pdf-to-cbz/">PDF to CBZ</a>. Our guide covers <a href="/en/blog/pdf-to-cbz-for-comic-readers/">both directions in detail</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the CBZ', description: 'Drop a .cbz file onto the page.' },
      { step: 2, title: 'Choose page size and quality', description: 'Keep the original size or pick a standard one.' },
      { step: 3, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Reading anywhere', description: 'Open comics on devices without a comic reader app.', icon: 'tablet' },
      { title: 'Printing', description: 'Print pages of your own comics on standard paper.', icon: 'printer' },
      { title: 'Sharing your work', description: 'Send artists\' portfolios or webcomic chapters as a single PDF.', icon: 'image' },
    ],
    faq: [
      { question: 'Is the page order kept?', answer: 'Yes. Pages follow the order of the images in the archive.' },
      { question: 'What about CBR files?', answer: 'This tool accepts CBZ. A CBR can usually be extracted and re-zipped as CBZ first.' },
      { question: 'Will the artwork be stretched?', answer: 'Not with "Preserve aspect ratio" on.' },
    ],
  },

  'tiff-to-pdf': {
    title: 'TIFF to PDF',
    seoTitle: 'TIFF to PDF: Convert Scans and Faxes, Including Multi-page TIFFs',
    metaDescription: 'Convert TIFF and TIF images from scanners and fax software into PDF. Combine several into one file, choose page size. Free and private.',
    keywords: ['tiff to pdf', 'tif to pdf', 'convert tiff to pdf', 'multi page tiff to pdf', 'fax tiff to pdf'],
    description: `
      <p>TIFF is the classic format of scanners, fax software and professional imaging. It's high quality, but most people can't open a .tif attachment easily, and upload forms want PDF. TIFF to PDF converts TIFF and TIF images into a PDF in the order you choose.</p>
      <h3>Options</h3>
      <p>Fit each page to its image, or place images on A4 or Letter pages with margins, choosing whether they fit, fill or keep their original size. Add several TIFFs to combine them into one document, or split the output into several PDFs.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Scanned TIFFs are large. Use <a href="/en/tools/compress-pdf/">Compress PDF</a> for email or upload limits.</li>
        <li>To make scanned text searchable, run <a href="/en/tools/ocr-pdf/">OCR PDF</a> on the result.</li>
        <li>Need TIFF out of a PDF instead? Use <a href="/en/tools/pdf-to-tiff/">PDF to TIFF</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add TIFF files', description: 'Drop .tif or .tiff files onto the page.' },
      { step: 2, title: 'Order them', description: 'Drag them into the order you want.' },
      { step: 3, title: 'Choose layout', description: 'Set page size, orientation, margins and fit mode.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Scanner output', description: 'Turn scans saved as TIFF into a PDF you can email.', icon: 'scan' },
      { title: 'Faxes', description: 'Convert received fax images into a normal document.', icon: 'printer' },
      { title: 'Archive images', description: 'Package high-quality archive images into one PDF for sharing.', icon: 'archive' },
    ],
    faq: [
      { question: 'Can I combine several TIFFs?', answer: 'Yes. Add them all and they become pages of one PDF.' },
      { question: 'Why is the PDF so large?', answer: 'TIFF scans are high resolution. Compress the PDF if needed.' },
      { question: 'Is the text searchable?', answer: 'Not until you run OCR PDF on the result.' },
    ],
  },

  'webp-to-pdf': {
    title: 'WebP to PDF',
    seoTitle: 'WebP to PDF: Convert Web Images to PDF',
    metaDescription: 'Convert WebP images saved from websites into a PDF. Combine several, reorder pages, pick page size. Free, private, works in any browser.',
    keywords: ['webp to pdf', 'convert webp to pdf', 'webp image to pdf', 'combine webp into pdf'],
    description: `
      <p>WebP is the image format many websites now use because it's small and sharp. When you save an image from a web page, it often arrives as .webp, which some apps, printers and upload forms don't accept. WebP to PDF turns those images into a standard PDF.</p>
      <p>Add several WebP images to combine them into one document, drag them into order, and choose the page size, orientation, margins and how each image fits the page. You can also split the output into several PDFs.</p>
      <p>For a mix of WebP, JPG, PNG and other formats in one PDF, use <a href="/en/tools/image-to-pdf/">Image to PDF</a>. To go the other way, <a href="/en/tools/pdf-to-webp/">PDF to WebP</a> saves pages as WebP images.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add WebP images', description: 'Drop .webp files onto the page.' },
      { step: 2, title: 'Arrange', description: 'Drag the images into order.' },
      { step: 3, title: 'Choose layout', description: 'Set page size, margins and fit mode.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Saving web content', description: 'Keep images saved from websites as a printable document.', icon: 'globe' },
      { title: 'Product research', description: 'Collect product images into one PDF to compare or share.', icon: 'image' },
      { title: 'Upload forms', description: 'Submit images to forms that only take PDF.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Why are images from websites WebP?', answer: 'Websites use WebP because it is smaller than JPG and PNG at similar quality.' },
      { question: 'Will quality be lost?', answer: 'Images are placed in the PDF at their original resolution.' },
      { question: 'Can I mix WebP with other formats?', answer: 'Use Image to PDF for mixed formats.' },
    ],
  },

  'svg-to-pdf': {
    title: 'SVG to PDF',
    seoTitle: 'SVG to PDF: Convert Vector Graphics, Logos and Diagrams',
    metaDescription: 'Convert SVG logos, icons and diagrams into PDF pages. Choose export quality for crisp output. Free, private, in your browser.',
    keywords: ['svg to pdf', 'convert svg to pdf', 'svg logo to pdf', 'vector to pdf', 'svg diagram to pdf'],
    description: `
      <p>SVG files are vector drawings: logos, icons, charts and diagrams that can scale to any size. SVG to PDF places them on PDF pages so you can print them, send them to someone who can't open SVG, or include them in a document bundle.</p>
      <h3>Export quality</h3>
      <p>SVGs are rendered at the quality you choose, from 1× to 4×. Higher settings give sharper results for print and large displays, at a larger file size. For a logo on a printed page, choose High or Very High.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Add several SVGs to combine them into one PDF, and drag to reorder.</li>
        <li>Fonts used in an SVG must be available for text to render as intended; converting text to paths in your design app beforehand avoids surprises.</li>
        <li>To get vector graphics back out of a PDF, see <a href="/en/tools/pdf-to-svg/">PDF to SVG</a> and <a href="/en/tools/vector-extractor/">Vector Extractor</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add SVG files', description: 'Drop .svg files onto the page.' },
      { step: 2, title: 'Choose quality', description: 'Pick an export quality; higher is sharper.' },
      { step: 3, title: 'Set page layout', description: 'Choose page size, margins and fit mode.' },
      { step: 4, title: 'Convert', description: 'Download the PDF.' },
    ],
    useCases: [
      { title: 'Logo proofs', description: 'Send a client a PDF proof of logo designs.', icon: 'palette' },
      { title: 'Diagrams', description: 'Print architecture or flow diagrams exported as SVG.', icon: 'layout' },
      { title: 'Icon sheets', description: 'Combine a set of icons into one PDF for review.', icon: 'grid' },
    ],
    faq: [
      { question: 'Which quality should I pick?', answer: 'Medium for screen viewing, High or Very High for print.' },
      { question: 'My text looks different. Why?', answer: 'The SVG uses a font that is not available. Convert text to outlines in your design app before exporting.' },
      { question: 'Can I combine several SVGs?', answer: 'Yes. Each becomes a page.' },
    ],
  },

  'pdf-to-tiff': {
    title: 'PDF to TIFF',
    seoTitle: 'PDF to TIFF: High-quality Images for Print, Fax and Archives',
    metaDescription: 'Convert PDF pages to TIFF in colour, greyscale or black and white. Choose DPI and compression. Free and private, in your browser.',
    keywords: ['pdf to tiff', 'convert pdf to tif', 'pdf to tiff high resolution', 'pdf to black and white tiff', 'pdf to fax tiff'],
    description: `
      <p>Some systems still want TIFF: document management and archive systems, fax services, professional print workflows and certain government portals. PDF to TIFF renders the pages of a PDF as TIFF images.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Colour mode</strong>: full colour, greyscale, or monochrome (pure black and white, the smallest files and the usual choice for fax and text-only archives).</li>
        <li><strong>Resolution</strong>: 150 DPI for screen use, 300 DPI for print and archive, higher for fine detail.</li>
        <li><strong>Compression</strong>: PackBits lossless compression keeps every pixel while reducing size, or none for maximum compatibility.</li>
      </ul>
      <p>For everyday sharing, <a href="/en/tools/pdf-to-jpg/">JPG</a> or <a href="/en/tools/pdf-to-png/">PNG</a> make much smaller files. Choose TIFF when the system you're sending to requires it.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Choose colour mode', description: 'Colour, greyscale or monochrome.' },
      { step: 3, title: 'Set DPI and compression', description: 'Pick a resolution and PackBits or no compression.' },
      { step: 4, title: 'Convert and download', description: 'Save the TIFF output.' },
    ],
    useCases: [
      { title: 'Archive systems', description: 'Supply documents in the TIFF format many records systems require.', icon: 'archive' },
      { title: 'Fax services', description: 'Prepare black-and-white TIFFs for fax transmission.', icon: 'printer' },
      { title: 'Print workflows', description: 'Deliver lossless page images to a print shop.', icon: 'award' },
    ],
    faq: [
      { question: 'Which colour mode is smallest?', answer: 'Monochrome. It suits text documents and faxes.' },
      { question: 'Is PackBits compression lossy?', answer: 'No. It is lossless; every pixel is kept.' },
      { question: 'What DPI do archives use?', answer: '300 DPI is the most common requirement. Check the system you are sending to.' },
    ],
  },

  'pdf-to-svg': {
    title: 'PDF to SVG',
    seoTitle: 'PDF to SVG: Convert PDF Pages to Scalable Vector Graphics',
    metaDescription: 'Convert PDF pages to SVG files you can open in design tools and on the web. Choose pages and resolution, download as ZIP. Free and private.',
    keywords: ['pdf to svg', 'convert pdf to svg', 'pdf page to svg', 'pdf to vector', 'pdf to svg online free'],
    description: `
      <p>PDF to SVG converts PDF pages into SVG files, the vector format used by web browsers and design software. Each page becomes its own SVG you can open in a vector editor, embed in a web page, or scale up without pixelation where the content is vector.</p>
      <p>Choose a page range and a resolution (which applies to any raster images on the page), preview the results, then download individual SVGs or all of them as a ZIP.</p>
      <h3>Good to know</h3>
      <ul>
        <li>Vector content such as text, lines and shapes stays sharp at any size. Photos inside the PDF remain bitmaps.</li>
        <li>Complex pages can produce large SVG files.</li>
        <li>To pull just the vector drawings off a page, try <a href="/en/tools/vector-extractor/">Vector Extractor</a>.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Choose pages and resolution', description: 'Enter a page range or leave it empty for all pages.' },
      { step: 3, title: 'Convert', description: 'Click Convert to SVG and preview the results.' },
      { step: 4, title: 'Download', description: 'Save individual SVGs or a ZIP.' },
    ],
    useCases: [
      { title: 'Web graphics', description: 'Put a diagram from a PDF on a web page at full sharpness.', icon: 'globe' },
      { title: 'Design work', description: 'Edit a PDF illustration in a vector design app.', icon: 'palette' },
      { title: 'Large-format output', description: 'Scale up vector artwork without pixelation.', icon: 'ruler' },
    ],
    faq: [
      { question: 'Will photos become vectors?', answer: 'No. Photos stay as images inside the SVG; text and shapes stay vector.' },
      { question: 'Why is my SVG file large?', answer: 'Pages with lots of detail or embedded images produce large SVGs.' },
      { question: 'Can I convert only some pages?', answer: 'Yes. Enter a page range.' },
    ],
  },

  'pdf-to-markdown': {
    title: 'PDF to Markdown',
    seoTitle: 'PDF to Markdown: Extract PDF Text as Clean Markdown',
    metaDescription: 'Convert a PDF to Markdown text for notes, wikis and AI tools. Choose pages, keep line breaks, preview before download. Free and private.',
    keywords: ['pdf to markdown', 'convert pdf to md', 'pdf to text markdown', 'pdf to obsidian', 'pdf to markdown for llm'],
    description: `
      <p>PDF to Markdown extracts the text of a PDF as Markdown: plain text with lightweight formatting that note apps, wikis, documentation sites and AI assistants handle well. It's a quick way to get the words out of a PDF into something you can edit, search and reuse.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Page range</strong>: convert only the pages you need.</li>
        <li><strong>Page numbers as headers</strong>: mark where each page starts, useful for citations.</li>
        <li><strong>Preserve line breaks</strong>: keep the PDF's lines as they are, or let paragraphs flow.</li>
      </ul>
      <p>Switch between the rendered preview and the Markdown source before downloading.</p>
      <h3>Good to know</h3>
      <p>The text has to exist in the PDF: run scans through <a href="/en/tools/ocr-pdf/">OCR PDF</a> first. Heavily designed layouts may need tidying. For an editable document with formatting, <a href="/en/tools/pdf-to-docx/">PDF to Word</a> is the better choice.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the PDF onto the page.' },
      { step: 2, title: 'Set options', description: 'Choose pages, page-number headers and line-break handling.' },
      { step: 3, title: 'Convert', description: 'Check the preview and the Markdown source.' },
      { step: 4, title: 'Download', description: 'Save the .md file.' },
    ],
    useCases: [
      { title: 'Note-taking apps', description: 'Bring papers and reports into a Markdown note system.', icon: 'book-open' },
      { title: 'Documentation', description: 'Move content from PDF manuals into a wiki or docs site.', icon: 'book' },
      { title: 'AI assistants', description: 'Give an AI tool clean text instead of a PDF.', icon: 'zap' },
    ],
    faq: [
      { question: 'Does it work on scans?', answer: 'Run OCR PDF first so there is text to extract.' },
      { question: 'Are images included?', answer: 'The output focuses on text. Use Extract Images to save the pictures separately.' },
      { question: 'Can I keep track of page numbers?', answer: 'Yes. Turn on "Include page numbers as headers".' },
    ],
  },

  'view-metadata': {
    title: 'View Metadata',
    seoTitle: 'View PDF Metadata: Author, Dates, Software and More',
    metaDescription: 'See the hidden properties of a PDF: author, title, creator software, creation and modification dates, PDF version and Fast Web View. Free and private.',
    keywords: ['view pdf metadata', 'pdf properties', 'check pdf author', 'pdf creation date', 'pdf info viewer'],
    description: `
      <p>View Metadata shows what a PDF says about itself behind the scenes: the document properties most readers hide several clicks deep, plus technical details about the file.</p>
      <h3>What you'll see</h3>
      <ul>
        <li><strong>Document properties</strong>: title, author, subject and keywords.</li>
        <li><strong>Software</strong>: the application that created the document and the one that produced the PDF.</li>
        <li><strong>Dates</strong>: when it was created and last modified.</li>
        <li><strong>File information</strong>: page count, file size, PDF version, and whether it's linearized for Fast Web View.</li>
        <li><strong>Additional metadata</strong> stored in the file.</li>
      </ul>
      <p>You can export everything as JSON for records or further checks.</p>
      <h3>Why check?</h3>
      <p>Before you send a CV, a report or a contract, it's worth knowing whether it carries someone else's name, an old title or revealing dates. If it does, fix it with <a href="/en/tools/edit-metadata/">Edit Metadata</a> or clear it with <a href="/en/tools/remove-metadata/">Remove Metadata</a>. Read more in <a href="/en/blog/remove-pdf-metadata/">our guide to PDF metadata</a>.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Read the properties', description: 'Review document properties, dates and file information.' },
      { step: 3, title: 'Export if needed', description: 'Download everything as JSON.' },
    ],
    useCases: [
      { title: 'Pre-send checks', description: 'Make sure a document does not reveal names or dates you did not intend.', icon: 'eye' },
      { title: 'Verifying documents', description: 'Check when and with what software a document was produced.', icon: 'search' },
      { title: 'Web publishing', description: 'Confirm large PDFs are linearized for Fast Web View.', icon: 'globe' },
    ],
    faq: [
      { question: 'Can metadata be trusted?', answer: 'It is a useful clue, but metadata can be edited, so it is not proof on its own.' },
      { question: 'How do I change the author?', answer: 'Use Edit Metadata.' },
      { question: 'Is my file uploaded?', answer: 'No. Metadata is read in your browser.' },
    ],
  },

  'edit-metadata': {
    title: 'Edit Metadata',
    seoTitle: 'Edit PDF Metadata: Change Title, Author, Keywords and Dates',
    metaDescription: 'Change a PDF\'s title, author, subject, keywords, creator, producer and dates. Fix wrong details before sharing or publishing. Free and private.',
    keywords: ['edit pdf metadata', 'change pdf author', 'change pdf title', 'pdf properties editor', 'edit pdf keywords'],
    description: `
      <p>Edit Metadata lets you set a PDF's document properties: title, author, subject, keywords, creator application, producer, and the creation and modification dates.</p>
      <h3>Why it matters</h3>
      <ul>
        <li><strong>The title shows in browser tabs and search results.</strong> A PDF on your website titled "Microsoft Word - draft_v7" looks careless; a proper title helps people and search engines.</li>
        <li><strong>The author field is often wrong</strong>, copied from a template or a colleague's computer.</li>
        <li><strong>Keywords and subject</strong> help document management systems and archive searches.</li>
      </ul>
      <p>If you leave the modification date empty, it's set to the current time when you save. Use <a href="/en/tools/view-metadata/">View Metadata</a> to check the result, or <a href="/en/tools/remove-metadata/">Remove Metadata</a> to clear fields instead of changing them.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page. Current values are filled in.' },
      { step: 2, title: 'Edit the fields', description: 'Change title, author, subject, keywords, creator, producer and dates.' },
      { step: 3, title: 'Save', description: 'Click Save Metadata and download the PDF.' },
    ],
    useCases: [
      { title: 'Website PDFs', description: 'Give published PDFs clear titles for browser tabs and search results.', icon: 'globe' },
      { title: 'Correct authorship', description: 'Replace a template author with your own name or your company.', icon: 'user' },
      { title: 'Document management', description: 'Add subjects and keywords so files are easy to find later.', icon: 'database' },
    ],
    faq: [
      { question: 'Does editing metadata change the pages?', answer: 'No. Only the document properties change.' },
      { question: 'Can I set the creation date?', answer: 'Yes. Both creation and modification dates can be set.' },
      { question: 'Does the title affect search engines?', answer: 'Search engines may use the PDF title as the result headline, so a clear title helps.' },
    ],
  },

  'remove-restrictions': {
    title: 'Remove Restrictions',
    seoTitle: 'Remove PDF Restrictions on Printing, Copying and Editing',
    metaDescription: 'Lift permission restrictions that block printing, copying or editing a PDF you own. Does not crack open passwords. Free, in your browser.',
    keywords: ['remove pdf restrictions', 'unlock pdf printing', 'enable copy pdf', 'remove owner password', 'pdf permissions remover'],
    description: `
      <p>Some PDFs open normally but won't let you print, copy text, or fill in and edit them. That's caused by <strong>permission restrictions</strong> set with an owner password. Remove Restrictions lifts those limits so the document behaves normally.</p>
      <h3>What it does and doesn't do</h3>
      <ul>
        <li><strong>Does</strong>: remove restrictions on printing, copying, editing, commenting and form filling.</li>
        <li><strong>Doesn't</strong>: remove a password needed to <em>open</em> a PDF. For that, use <a href="/en/tools/decrypt-pdf/">Decrypt PDF</a> with the password.</li>
      </ul>
      <p>If you know the owner password, enter it for the most reliable result.</p>
      <h3>Use it responsibly</h3>
      <p>Only remove restrictions from documents you own or have permission to modify, such as your own files whose settings you forgot, or forms your organisation locked by mistake. Removing restrictions from copyrighted material without permission may break the law.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the restricted PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Enter the owner password if known', description: 'Optional, but gives the best result.' },
      { step: 3, title: 'Remove restrictions', description: 'Click Remove Restrictions and download the unrestricted copy.' },
    ],
    useCases: [
      { title: 'Your own locked files', description: 'Print or edit documents you protected and no longer need restricted.', icon: 'lock' },
      { title: 'Internal forms', description: 'Fix forms that were locked by mistake so staff can fill them in.', icon: 'clipboard' },
      { title: 'Accessibility', description: 'Allow screen readers and assistive tools to read a document you have rights to.', icon: 'eye' },
    ],
    faq: [
      { question: 'Can it open a PDF that asks for a password?', answer: 'No. It removes permission restrictions, not open passwords. Use Decrypt PDF with the password.' },
      { question: 'Do I need the owner password?', answer: 'It is optional, but entering it gives the most reliable result.' },
      { question: 'Is this legal?', answer: 'Removing restrictions from your own documents is fine. Do not use it on material you do not have rights to modify.' },
    ],
  },

  'validate-signature': {
    title: 'Validate Signature',
    seoTitle: 'Validate a PDF Digital Signature',
    metaDescription: 'Check the digital signatures in a PDF: who signed, when, whether the document changed afterwards and whether the certificate is trusted. Free.',
    keywords: ['validate pdf signature', 'verify digital signature pdf', 'check pdf signature', 'pdf signature validator'],
    description: `
      <p>Validate Signature checks the certificate-based digital signatures in a PDF and tells you, for each one, whether it holds up.</p>
      <h3>What it reports</h3>
      <ul>
        <li><strong>Valid or invalid</strong>: whether the signature is intact.</li>
        <li><strong>Coverage</strong>: whether the signature covers the whole document, or whether content was added after signing.</li>
        <li><strong>Signer and issuer</strong>: who the certificate belongs to and who issued it.</li>
        <li><strong>Dates</strong>: when it was signed and the certificate's validity period, with a warning for expired certificates.</li>
        <li><strong>Trust</strong>: whether the certificate chains to a certificate you trust, and whether it's self-signed.</li>
      </ul>
      <p>To check the chain against a specific authority, upload that authority's certificate as a trusted certificate.</p>
      <h3>Good to know</h3>
      <p>This checks certificate-based signatures, such as those made with <a href="/en/tools/digital-sign-pdf/">Digital Signature</a>. A signature drawn or typed with <a href="/en/tools/sign-pdf/">Sign PDF</a> is an image, and there's nothing cryptographic to validate.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add the signed PDF', description: 'Drop the file onto the page.' },
      { step: 2, title: 'Add a trusted certificate (optional)', description: 'Upload a CA certificate to check the chain against it.' },
      { step: 3, title: 'Review the results', description: 'Check validity, coverage, signer, dates and trust for each signature.' },
    ],
    useCases: [
      { title: 'Receiving contracts', description: 'Confirm a signed agreement has not been altered since signing.', icon: 'file-signature' },
      { title: 'Official documents', description: 'Check certificates and statements issued with digital signatures.', icon: 'award' },
      { title: 'Compliance checks', description: 'Verify signatures before filing documents.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'What does "partial coverage" mean?', answer: 'Content was added after the signature was applied. That can be legitimate, such as a second signature, but check what was added.' },
      { question: 'Why is a valid signature "not trusted"?', answer: 'The certificate does not chain to a certificate you trust. Upload the issuer\'s certificate to check against it.' },
      { question: 'Can it check a drawn signature?', answer: 'No. Drawn or typed signatures are images with nothing to validate.' },
    ],
  },

  'bookmark': {
    title: 'Edit Bookmarks',
    seoTitle: 'Edit PDF Bookmarks: Add, Rename, Nest and Reorder',
    metaDescription: 'Add, edit, nest and reorder bookmarks in a PDF so readers can jump between sections. Import existing bookmarks, style them. Free and private.',
    keywords: ['edit pdf bookmarks', 'add bookmarks to pdf', 'pdf outline editor', 'create pdf bookmarks', 'pdf navigation'],
    description: `
      <p>Bookmarks are the clickable outline in a PDF reader's sidebar. A long document without them is hard to navigate; with them, readers jump straight to the section they need. Edit Bookmarks lets you build or fix that outline.</p>
      <h3>What you can do</h3>
      <ul>
        <li><strong>Load existing bookmarks</strong> from the PDF, then edit them.</li>
        <li><strong>Add bookmarks</strong> pointing to any page, using the preview to find the right one.</li>
        <li><strong>Nest bookmarks</strong> as children to make chapters with sections.</li>
        <li><strong>Reorder</strong> by dragging, or sort by page number.</li>
        <li><strong>Style</strong> entries with colour, bold or italic to highlight key sections.</li>
      </ul>
      <h3>Pairs well with</h3>
      <p>Once the bookmarks are right, <a href="/en/tools/table-of-contents/">Table of Contents</a> can turn them into a clickable contents page, and <a href="/en/tools/split-pdf/">Split PDF</a> can split the document at each bookmark.</p>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop the file onto the page. Load existing bookmarks if it has any.' },
      { step: 2, title: 'Build the outline', description: 'Add bookmarks, set their pages, and nest sections under chapters.' },
      { step: 3, title: 'Arrange and style', description: 'Drag to reorder or sort by page, and set colours and styles.' },
      { step: 4, title: 'Save', description: 'Click Save Bookmarks and download.' },
    ],
    useCases: [
      { title: 'Long reports', description: 'Let readers jump to each chapter and appendix.', icon: 'book-open' },
      { title: 'Merged bundles', description: 'Label each document in a bundle so it can be found quickly.', icon: 'layers' },
      { title: 'Manuals', description: 'Create a nested outline of procedures and sections.', icon: 'book' },
    ],
    faq: [
      { question: 'Can I keep the bookmarks the PDF already has?', answer: 'Yes. Load the existing bookmarks, then edit them.' },
      { question: 'Can bookmarks be nested?', answer: 'Yes. Add child bookmarks to create sections under chapters.' },
      { question: 'Will readers see them?', answer: 'Yes, in the bookmarks or outline panel of any mainstream PDF reader.' },
    ],
  },

  'table-of-contents': {
    title: 'Table of Contents',
    seoTitle: 'Generate a Clickable Table of Contents for a PDF',
    metaDescription: 'Create a clickable contents page from a PDF\'s bookmarks. Set the title, font and size. Free, private, runs in your browser.',
    keywords: ['pdf table of contents', 'add toc to pdf', 'generate contents page pdf', 'clickable table of contents pdf'],
    description: `
      <p>Table of Contents adds a contents page to the front of a PDF, built from the document's bookmarks. Each entry is clickable and jumps to its page, which helps readers on screen, and the page also works as a normal printed contents list.</p>
      <h3>Before you start</h3>
      <p>The contents page is generated from <strong>bookmarks</strong>, so the PDF needs them. Documents exported from word processors with headings usually have bookmarks already. If yours doesn't, create them first with <a href="/en/tools/bookmark/">Edit Bookmarks</a>, or try <a href="/en/tools/bookmarks-auto-generator/">Bookmarks Auto Generator</a>.</p>
      <h3>Options</h3>
      <ul>
        <li><strong>Title</strong> for the contents page, such as "Contents".</li>
        <li><strong>Font and size</strong> to match the document.</li>
        <li><strong>Add the contents page to the bookmarks</strong> so readers can return to it.</li>
      </ul>
    `,
    howToUse: [
      { step: 1, title: 'Add your PDF', description: 'Drop a PDF that has bookmarks.' },
      { step: 2, title: 'Set the options', description: 'Enter a title and choose font and size.' },
      { step: 3, title: 'Generate', description: 'Create the contents page and download the PDF.' },
    ],
    useCases: [
      { title: 'Theses and reports', description: 'Add a contents page that links to each chapter.', icon: 'graduation-cap' },
      { title: 'Merged bundles', description: 'List every document in a bundle on the first page.', icon: 'layers' },
      { title: 'Manuals', description: 'Give long manuals a navigable front page.', icon: 'book' },
    ],
    faq: [
      { question: 'Why does it say my PDF has no bookmarks?', answer: 'The contents page is built from bookmarks. Add them with Edit Bookmarks first.' },
      { question: 'Are the entries clickable?', answer: 'Yes. Each entry links to its page.' },
      { question: 'Can I change the title?', answer: 'Yes. Enter any title for the contents page.' },
    ],
  },
};
