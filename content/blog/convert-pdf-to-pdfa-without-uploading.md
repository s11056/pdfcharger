---
title: How to Convert a PDF to PDF/A for Archiving Without Uploading It
description: What PDF/A is, which version to choose (1b, 2b or 3b), and how to convert documents for long-term archiving for free, without uploading them.
date: 2026-11-19
updated: 2026-11-30
tools: [pdf-to-pdfa, flatten-pdf, remove-metadata]
---

Courts, universities, public bodies and many companies ask for documents in **PDF/A**. If you've been told to "submit the thesis as PDF/A" or "archive the contracts in PDF/A", here's what it means and how to do it for free.

## What is PDF/A?

PDF/A is an international standard version of PDF designed for **long-term archiving**. The idea is simple: a PDF/A file must look exactly the same when it's opened in 20 or 50 years, on software that doesn't exist yet.

To make that possible, PDF/A requires that a file is **self-contained**:

- **fonts are embedded**, so text never falls back to a different font;
- **colours are defined** precisely, so they display consistently;
- **nothing depends on outside content**, such as links to external files or fonts;
- **no scripts, audio or video**, which may not work in future software;
- **no encryption**, so the file can always be opened.

## Which PDF/A version should I choose?

You'll usually see three options:

| Version | Use it when |
|---|---|
| **PDF/A-1b** | The organisation specifically asks for PDF/A-1. It's the oldest and strictest; transparency isn't allowed. |
| **PDF/A-2b** | Nothing specific is requested. This is the usual recommendation: it supports transparency and better compression. |
| **PDF/A-3b** | You need to embed other files, such as the original spreadsheet or an XML invoice, inside the PDF. |

The "b" means *basic* conformance: the document is guaranteed to **look** right. That's what almost every submission portal expects.

## How to convert a PDF to PDF/A

1. Open [PDF to PDF/A](/en/tools/pdf-to-pdfa/) on [PDFCharger](/en/).
2. Drop in your PDF.
3. Choose **PDF/A-1b, 2b or 3b** (2b if unsure).
4. Convert and download.

The tool embeds fonts and flattens transparency where the chosen level requires it. Everything happens **in your browser**, which matters for the kinds of documents that get archived: contracts, case files, medical and HR records, and theses before publication.

## Before you convert

- **Fill and flatten forms first.** Interactive form fields are a common cause of problems. Use [Flatten PDF](/en/tools/flatten-pdf/) to turn them into normal page content.
- **Remove passwords.** PDF/A files can't be encrypted.
- **Tidy the metadata.** The archive will keep the title and author fields for decades, so make sure they're right, or clear what shouldn't be there with [Remove Metadata](/en/tools/remove-metadata/).

## Checking the result

Some archives and courts run the file through a formal validator when you submit it. Browser-based conversion handles typical documents well, but complex files (unusual fonts, embedded media, damaged PDFs) can occasionally need extra work. If your submission is strict, open the result in a desktop PDF reader that shows the PDF/A status, or use the portal's own checker if it has one.

## Why a PDF/A file might fail validation

If a portal rejects your file or a validator reports errors, it's almost always one of these:

- **A font couldn't be embedded.** Some commercial fonts carry a licence flag that forbids embedding. PDF/A requires every font to be embedded, so the file can't conform. The fix is to change the font in the original document (in Word, for example) and export the PDF again before converting.
- **Transparency with PDF/A-1b.** PDF/A-1 doesn't allow transparency at all. Choose PDF/A-2b if the portal accepts it, or let the tool flatten transparency for 1b.
- **Encryption.** A password-protected PDF can't be PDF/A. Remove the password first with [Decrypt PDF](/en/tools/decrypt-pdf/).
- **Embedded files.** PDF/A-1b and 2b don't allow attachments inside the PDF. Remove them, or use PDF/A-3b if the portal accepts it.
- **Audio, video, JavaScript or 3D content.** None of these are allowed. They're rare in everyday documents, but some interactive forms contain scripts.
- **A damaged source file.** If the original PDF has errors, the converted one may too. Try [Repair PDF](/en/tools/repair-pdf/) first.

## PDF/A versus other ways of "locking" a document

People sometimes reach for PDF/A when they really want something else:

- **To stop people editing**, PDF/A isn't the tool. It doesn't prevent changes. Use [Flatten PDF](/en/tools/flatten-pdf/) and [Encrypt PDF](/en/tools/encrypt-pdf/) instead (but remember that a PDF/A file can't be encrypted).
- **To prove a document hasn't changed**, use a certificate-based [digital signature](/en/tools/digital-sign-pdf/). A signed PDF/A is possible and is what many legal workflows use.
- **For professional printing**, the relevant standard is PDF/X, not PDF/A. Your print shop will tell you which version they need.

## Scanned documents

Scans can be converted to PDF/A like any other PDF. If the archive needs to be searchable, which most do, run [OCR PDF](/en/tools/ocr-pdf/) first so the pages contain real text, then convert. Doing it in that order means the text layer ends up inside the archived file.

## Frequently asked questions

**Is PDF/A bigger than a normal PDF?** Usually a little, because every font has to be embedded. For text documents the difference is small; for scans it's negligible because the images dominate the size.

**Can I edit a PDF/A file?** You can, but most editors will save it as an ordinary PDF that no longer conforms. Convert it again after editing.

**Do I need PDF/A for my thesis?** Many universities require it for the final deposited copy, but not for drafts. Check your library's submission guidelines; they usually say which level they accept.

## The short version

PDF/A is PDF for the long term: fonts embedded, nothing external, nothing that might stop working. Choose **PDF/A-2b** unless you're told otherwise, flatten forms first, and convert for free in your browser, without uploading the document.
