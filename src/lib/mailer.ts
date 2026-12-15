import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

interface LeadNotificationData {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  projectType?: string;
  notes?: string;
  estimatedPrice?: number | null;
  createdAtFormatted: string;
  source?: string;
  referenceUrl?: string;
}

const NOTIFICATION_LOG_FILE = path.join(process.cwd(), 'data', 'notifications.json');

function saveNotificationLog(entry: any) {
  try {
    const dir = path.dirname(NOTIFICATION_LOG_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    let logs: any[] = [];
    if (fs.existsSync(NOTIFICATION_LOG_FILE)) {
      logs = JSON.parse(fs.readFileSync(NOTIFICATION_LOG_FILE, 'utf-8'));
    }
    logs.unshift(entry);
    fs.writeFileSync(NOTIFICATION_LOG_FILE, JSON.stringify(logs.slice(0, 100), null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write notification log:', err);
  }
}

export async function sendLeadNotificationEmail(lead: LeadNotificationData) {
  const adminBaseUrl = process.env.NEXT_PUBLIC_ADMIN_URL || process.env.ADMIN_URL || 'http://localhost:3002';
  const adminDetailUrl = `${adminBaseUrl}/admin/leads?id=${lead.id}`;
  const recipient = process.env.NOTIFICATION_EMAIL || 'nguyenduccanh1523@gmail.com';

  const formattedPrice = lead.estimatedPrice
    ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(lead.estimatedPrice)
    : 'Chưa tính dự toán';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px; color: #1e293b; }
        .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); }
        .header { background: #0c131d; padding: 24px 32px; border-bottom: 2px solid #0ea5e9; }
        .header h1 { margin: 0; font-size: 20px; color: #ffffff; font-weight: 700; }
        .header p { margin: 6px 0 0; color: #94a3b8; font-size: 13px; }
        .badge { display: inline-block; background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: 700; margin-top: 10px; }
        .body { padding: 32px; }
        .info-grid { display: grid; grid-gap: 16px; margin-bottom: 24px; }
        .info-item { background: #f8fafc; padding: 14px 18px; border-radius: 12px; border: 1px solid #edf2f7; }
        .info-label { font-size: 11px; text-transform: uppercase; font-weight: 700; color: #64748b; margin-bottom: 4px; }
        .info-value { font-size: 15px; font-weight: 600; color: #0f172a; }
        .cta-button { display: block; text-align: center; background: #0284c7; color: #ffffff !important; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: 700; font-size: 15px; margin: 28px 0 16px; }
        .footer { padding: 20px 32px; background: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>🚨 [Paul Labs] Khách Hàng Mới Điền Yêu Cầu</h1>
          <p>Thời gian nhận: ${lead.createdAtFormatted}</p>
          <span class="badge">MÃ HỒ SƠ: #${lead.id}</span>
        </div>
        <div class="body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">👤 Khách hàng</div>
              <div class="info-value">${lead.fullName}</div>
            </div>
            <div class="info-item">
              <div class="info-label">📞 Số điện thoại / Zalo</div>
              <div class="info-value" style="font-size: 18px; color: #0284c7;">
                <a href="tel:${lead.phone}" style="color: #0284c7; text-decoration: none;">${lead.phone}</a>
                &nbsp;—&nbsp;
                <a href="https://zalo.me/${lead.phone.replace(/[^0-9]/g, '')}" style="color: #0873d1; text-decoration: underline; font-size: 13px;">[Mở Zalo]</a>
              </div>
            </div>
            ${lead.email ? `
            <div class="info-item">
              <div class="info-label">✉️ Email khách</div>
              <div class="info-value"><a href="mailto:${lead.email}" style="color: #0f172a;">${lead.email}</a></div>
            </div>` : ''}
            <div class="info-item">
              <div class="info-label">📦 Hạng mục dịch vụ quan tâm</div>
              <div class="info-value">${lead.projectType || 'Tư vấn tổng quát'}</div>
            </div>
            ${lead.estimatedPrice ? `
            <div class="info-item">
              <div class="info-label">💰 Dự toán ngân sách ước tính</div>
              <div class="info-value" style="color: #059669; font-size: 17px;">${formattedPrice}</div>
            </div>` : ''}
            ${lead.notes ? `
            <div class="info-item">
              <div class="info-label">📝 Ghi chú yêu cầu của khách</div>
              <div class="info-value" style="white-space: pre-wrap; font-weight: normal; color: #334155;">${lead.notes}</div>
            </div>` : ''}
            ${lead.referenceUrl ? `
            <div class="info-item">
              <div class="info-label">🔗 Link mẫu tham khảo</div>
              <div class="info-value"><a href="${lead.referenceUrl}" target="_blank" style="color: #0284c7;">${lead.referenceUrl}</a></div>
            </div>` : ''}
          </div>

          <a href="${adminDetailUrl}" class="cta-button">
            👉 Truy Cập Trang Quản Trị Paul Labs Để Xử Lý Lead →
          </a>

          <p style="font-size: 12px; color: #64748b; text-align: center; margin: 0;">
            Hoặc sao chép link sau vào trình duyệt: <br>
            <code style="background: #e2e8f0; padding: 2px 6px; border-radius: 4px;">${adminDetailUrl}</code>
          </p>
        </div>
        <div class="footer">
          Thông báo tự động từ hệ thống lõi Paul Labs • Bản quyền © 2026 Nguyễn Đức Cảnh
        </div>
      </div>
    </body>
    </html>
  `;

  const textContent = `
[Paul Labs] Khách Hàng Mới: #${lead.id}
- Tên khách: ${lead.fullName}
- SĐT / Zalo: ${lead.phone}
- Email: ${lead.email || 'Không có'}
- Dịch vụ: ${lead.projectType}
- Dự toán: ${formattedPrice}
- Ghi chú: ${lead.notes || 'Không có'}
- Thời gian: ${lead.createdAtFormatted}

Truy cập quản trị: ${adminDetailUrl}
  `.trim();

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: `"Paul Labs Systems" <${smtpUser}>`,
        to: recipient,
        subject: `🚨 [Paul Labs] Khách Mới: #${lead.id} - ${lead.fullName} (${lead.phone})`,
        text: textContent,
        html: htmlContent,
      });

      saveNotificationLog({
        ticketId: lead.id,
        sentAt: new Date().toISOString(),
        status: 'sent',
        recipient,
        messageId: info.messageId,
        adminUrl: adminDetailUrl,
      });

      console.log(`[PaulLabs Mailer] Email sent successfully to ${recipient} (Message ID: ${info.messageId})`);
      return { success: true, messageId: info.messageId };
    } catch (err: any) {
      console.error('[PaulLabs Mailer] Failed to send live email via SMTP:', err);
      saveNotificationLog({
        ticketId: lead.id,
        sentAt: new Date().toISOString(),
        status: 'error',
        error: err.message,
        recipient,
        adminUrl: adminDetailUrl,
      });
      return { success: false, error: err.message };
    }
  } else {
    // Development or SMTP not yet set in .env.local
    console.log(`\n======================================================`);
    console.log(`[PaulLabs Mailer Notification Log]`);
    console.log(`To: ${recipient}`);
    console.log(`Subject: 🚨 [Paul Labs] Khách Mới: #${lead.id} - ${lead.fullName} (${lead.phone})`);
    console.log(`Admin Link: ${adminDetailUrl}`);
    console.log(`(NOTE: To deliver live emails to your Gmail inbox, add SMTP_USER & SMTP_PASS in .env.local)`);
    console.log(`======================================================\n`);

    saveNotificationLog({
      ticketId: lead.id,
      sentAt: new Date().toISOString(),
      status: 'simulated_local',
      recipient,
      adminUrl: adminDetailUrl,
    });

    return { success: true, mode: 'local_logged' };
  }
}
