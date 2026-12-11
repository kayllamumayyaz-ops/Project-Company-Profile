import PDFDocument from 'pdfkit';
import { db } from './db';
import { formatRupiah } from '../src/lib/validation';

export type ReportType = 'services' | 'articles' | 'hotels' | 'messages';

export function generateReportPdfBuffer(
  type: ReportType,
  filterCategory?: string
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 42,
      info: {
        Title: `Laporan ${type.toUpperCase()} - Parador Hotels & Resorts`,
        Author: 'Parador Hotels & Resorts Management',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const profile = db.getProfile();
    const hotels = db.getHotels();
    const hotelMap = new Map(hotels.map((h) => [h.id, h.name]));

    // Header
    doc
      .rect(0, 0, doc.page.width, 84)
      .fill('#181a1f');
    doc
      .fillColor('#ffffff')
      .font('Helvetica-Bold')
      .fontSize(16)
      .text(profile.companyName.toUpperCase(), 42, 24);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor('#cbd5e1')
      .text(`${profile.address} | Telp: ${profile.phone}`, 42, 46);
    doc.text(
      `Dicetak: ${new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })}`,
      42,
      60
    );

    doc.moveDown(2.5);
    doc.fillColor('#0f172a');

    const titles: Record<ReportType, string> = {
      services: 'LAPORAN DATA PRODUK & LAYANAN MICE',
      articles: 'LAPORAN DATA ARTIKEL & BERITA PERUSAHAAN',
      hotels: 'LAPORAN DATA UNIT HOTEL PARADOR',
      messages: 'LAPORAN PESAN & PERMINTAAN PENAWARAN',
    };

    doc.font('Helvetica-Bold').fontSize(13).text(titles[type], 42, 102);
    if (filterCategory && filterCategory !== 'all') {
      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#475569')
        .text(`Filter Kategori: ${filterCategory}`, 42, 120);
    }

    let y = filterCategory && filterCategory !== 'all' ? 142 : 130;

    const drawRow = (
      cols: { text: string; x: number; width: number; align?: 'left' | 'right' }[],
      isHeader = false
    ) => {
      const rowHeight = isHeader ? 24 : 28;
      if (y + rowHeight > doc.page.height - 50) {
        doc.addPage();
        y = 48;
      }
      if (isHeader) {
        doc.rect(42, y, doc.page.width - 84, rowHeight).fill('#f1f5f9');
        doc.fillColor('#0f172a').font('Helvetica-Bold').fontSize(8.5);
      } else {
        doc
          .moveTo(42, y + rowHeight)
          .lineTo(doc.page.width - 42, y + rowHeight)
          .strokeColor('#e2e8f0')
          .lineWidth(0.5)
          .stroke();
        doc.fillColor('#1e293b').font('Helvetica').fontSize(8.5);
      }

      for (const col of cols) {
        doc.text(col.text, col.x, y + 7, {
          width: col.width,
          align: col.align ?? 'left',
          ellipsis: true,
          lineBreak: false,
        });
      }
      y += rowHeight;
    };

    if (type === 'services') {
      let items = db.getServices();
      if (filterCategory && filterCategory !== 'all') {
        items = items.filter((s) => s.category === filterCategory);
      }
      drawRow(
        [
          { text: 'No', x: 48, width: 24 },
          { text: 'Nama Paket / Venue', x: 74, width: 160 },
          { text: 'Unit Hotel', x: 238, width: 130 },
          { text: 'Kategori', x: 372, width: 70 },
          { text: 'Pax', x: 444, width: 35, align: 'right' },
          { text: 'Harga Mulai', x: 482, width: 68, align: 'right' },
        ],
        true
      );
      items.forEach((item, idx) => {
        drawRow([
          { text: String(idx + 1), x: 48, width: 24 },
          { text: item.title, x: 74, width: 160 },
          { text: hotelMap.get(item.hotelId) ?? '-', x: 238, width: 130 },
          { text: item.category, x: 372, width: 70 },
          { text: String(item.capacityPax), x: 444, width: 35, align: 'right' },
          { text: formatRupiah(item.priceStart), x: 482, width: 68, align: 'right' },
        ]);
      });
      y += 14;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor('#0f172a')
        .text(`Total Layanan Tercatat: ${items.length} Paket & Venue`, 42, y);
    } else if (type === 'articles') {
      let items = db.getArticles(false);
      if (filterCategory && filterCategory !== 'all') {
        items = items.filter((a) => a.category === filterCategory);
      }
      drawRow(
        [
          { text: 'No', x: 48, width: 24 },
          { text: 'Judul Artikel / Berita', x: 74, width: 220 },
          { text: 'Kategori', x: 298, width: 90 },
          { text: 'Penulis', x: 392, width: 85 },
          { text: 'Tanggal', x: 480, width: 70 },
        ],
        true
      );
      items.forEach((item, idx) => {
        drawRow([
          { text: String(idx + 1), x: 48, width: 24 },
          { text: item.title, x: 74, width: 220 },
          { text: item.category, x: 298, width: 90 },
          { text: item.author, x: 392, width: 85 },
          { text: item.publishedAt, x: 480, width: 70 },
        ]);
      });
      y += 14;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor('#0f172a')
        .text(`Total Artikel Tercatat: ${items.length} Berita`, 42, y);
    } else if (type === 'hotels') {
      const items = db.getHotels();
      drawRow(
        [
          { text: 'No', x: 48, width: 24 },
          { text: 'Nama Unit Hotel', x: 74, width: 170 },
          { text: 'Merek', x: 248, width: 90 },
          { text: 'Kota / Lokasi', x: 342, width: 115 },
          { text: 'Telepon', x: 460, width: 90 },
        ],
        true
      );
      items.forEach((item, idx) => {
        drawRow([
          { text: String(idx + 1), x: 48, width: 24 },
          { text: item.name, x: 74, width: 170 },
          { text: item.brand, x: 248, width: 90 },
          { text: item.city, x: 342, width: 115 },
          { text: item.phone, x: 460, width: 90 },
        ]);
      });
      y += 14;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor('#0f172a')
        .text(`Total Unit Hotel: ${items.length} Properti`, 42, y);
    } else {
      const items = db.getMessages();
      drawRow(
        [
          { text: 'No', x: 48, width: 24 },
          { text: 'Pengirim', x: 74, width: 115 },
          { text: 'Email', x: 192, width: 135 },
          { text: 'Subjek / Hotel', x: 330, width: 145 },
          { text: 'Status', x: 478, width: 70 },
        ],
        true
      );
      items.forEach((item, idx) => {
        drawRow([
          { text: String(idx + 1), x: 48, width: 24 },
          { text: item.fullName, x: 74, width: 115 },
          { text: item.email, x: 192, width: 135 },
          { text: item.subject, x: 330, width: 145 },
          { text: item.status.toUpperCase(), x: 478, width: 70 },
        ]);
      });
      y += 14;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor('#0f172a')
        .text(`Total Pesan Masuk: ${items.length} Permintaan`, 42, y);
    }

    doc.end();
  });
}
