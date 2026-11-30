---
title: How to Convert PDF Comics to CBZ (and CBZ to PDF) for Free
description: Turn PDF comics and manga into CBZ files your comic reader understands, with series and issue info built in. Free, in your browser, no uploading.
date: 2026-11-19
updated: 2026-11-30
tools: [pdf-to-cbz, cbz-to-pdf]
---

PDF is fine for reading comics on a laptop. But dedicated comic reader apps and home comic servers work best with **CBZ**: they show proper covers, sort issues into series, remember where you stopped, and handle right-to-left manga properly.

Here's how to convert PDF comics to CBZ, and back again, for free.

## What is a CBZ file?

A CBZ ("comic book zip") is simply a ZIP archive of page images, one image per page, in reading order. Because it's just images, comic readers open it instantly and page through it smoothly, even on older tablets and e-readers.

A good CBZ also contains a small **ComicInfo.xml** file with details such as the series, issue number, writer and publisher. Comic library apps read that file to organise your collection automatically, so you don't have to tag each issue by hand.

## Convert PDF to CBZ

1. Open [PDF to CBZ](/en/tools/pdf-to-cbz/) and drop in your PDF.
2. Fill in the details you want: **title, series, issue number, volume, writer, publisher and genre**.
3. For manga, set **right-to-left** reading so readers page in the right direction.
4. Choose the image format (**JPG, PNG or WebP**), the resolution and the quality.
5. Convert and download your `.cbz` file.

The tool renders every page as an image and writes the series details into the archive (as ComicInfo.xml and a metadata.opf file), so library apps can pick them up.

### Which settings to choose

- **JPG** at 85% quality is the best all-round choice: small files that look sharp.
- **PNG** keeps line art perfectly crisp but makes much bigger files.
- **WebP** is smaller than JPG at the same quality, but check that your reader supports it.
- **Greyscale** shrinks black-and-white manga noticeably, and suits e-ink readers.
- A higher **resolution** looks better on large tablets; a lower one saves space on phones.

## Convert CBZ to PDF

Going the other way is useful when a device or app only opens PDFs, or when you want to print a comic.

1. Open [CBZ to PDF](/en/tools/cbz-to-pdf/) and drop in your `.cbz` file.
2. Choose a page size: keep the original image size, or use a standard comic size.
3. Convert and download the PDF.

Pages stay in the correct reading order.

## Why convert in your browser?

Comic collections are big, and uploading hundreds of megabytes to a conversion website is slow. [PDFCharger](/en/) does the conversion **on your own device**, so there's no upload, no queue and no file size limit beyond what your computer can handle.

## Tips

- **Convert one volume at a time**, so each CBZ maps to one issue or volume in your library.
- **Name files consistently**, for example `Series Name 001.cbz`, so they sort in order.
- **Only convert comics you own.** These tools are for managing your own collection.

## Picking a resolution

Resolution decides how sharp the pages look and how big the CBZ ends up. A rough guide:

- **Phones:** a lower resolution is plenty. The screen is small and you save a lot of storage.
- **7–8 inch tablets and e-readers:** a medium setting keeps speech balloons crisp without bloating the file.
- **Large tablets and computer screens:** go higher, especially for detailed art or small lettering.

If you're not sure, convert one issue at two settings and compare them on the device you actually read on. The difference is usually obvious in small text first, so look at a page with lots of dialogue.

## Getting the metadata right

Library apps sort your collection using the details you type in, so a little care saves a lot of tidying later.

- **Series** should be exactly the same for every issue, letter for letter. "Space Patrol" and "Space Patrol (2019)" become two different series.
- **Issue number** should be just the number. Most apps handle leading zeros, but stick to one style throughout.
- **Volume** distinguishes relaunches of the same series, or collected editions.
- **Writer, publisher and genre** are optional, but they let you browse by creator or category.

For manga, setting **right-to-left** reading changes which way the reader turns pages. It doesn't mirror the images; the art stays as it was printed.

## Troubleshooting

**My reader shows the pages but not the series details.** Not every app reads embedded metadata. Check your app's settings for an option to read ComicInfo.xml, or to rescan the library.

**The CBZ is much bigger than the PDF.** PDFs can store line art very efficiently as vector shapes, while CBZ pages are always images. Lower the resolution, switch PNG to JPG, or use greyscale for black-and-white pages.

**The page order is wrong after converting CBZ to PDF.** CBZ pages are ordered by file name. If the archive was made by another tool with names like `1.jpg, 10.jpg, 2.jpg`, they can sort unexpectedly. Rename the images with leading zeros and re-zip, or reorder the pages afterwards with [Organize PDF](/en/tools/organize-pdf/).

**Double-page spreads are split in two.** In a PDF, a spread is often stored as two separate pages, and it stays that way in the CBZ. Most reader apps have a two-page view that shows them side by side again.

## What about CBR files?

CBR is the same idea as CBZ but uses the RAR format instead of ZIP. Many readers open both. If you have a CBR that a device won't open, extracting and re-zipping the images as a CBZ usually fixes it.

## The short version

To read PDF comics in a proper comic reader, convert them to CBZ with series details built in. To read a CBZ on a device that only takes PDF, convert it back. Both are free and run in your browser.
