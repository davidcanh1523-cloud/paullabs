import { NextRequest, NextResponse } from 'next/server';
import {
  saveLead,
  getAllLeads,
  updateLeadStatus,
  deleteLead,
  getDatabaseMetadata,
  LeadItem,
} from '@/lib/leadsDb';
import { sendLeadNotificationEmail } from '@/lib/mailer';

export async function GET() {
  try {
    const { leads, source } = await getAllLeads();
    const dbMeta = getDatabaseMetadata();

    return NextResponse.json({
      success: true,
      total: leads.length,
      source,
      database: dbMeta,
      leads: leads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const phone = body.phone || body.phoneZalo || '';
    const fullName = body.fullName || body.clientName || 'Khách hàng';

    if (!phone) {
      return NextResponse.json(
        { success: false, error: 'Số điện thoại là bắt buộc' },
        { status: 400 }
      );
    }

    const random = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `PL-${new Date().getFullYear().toString().slice(-2)}${random}`;

    const newLead: LeadItem = {
      id: ticketId,
      createdAt: new Date().toISOString(),
      createdAtFormatted: new Intl.DateTimeFormat('vi-VN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Ho_Chi_Minh',
      }).format(new Date()),
      fullName,
      phone,
      email: body.email || '',
      brandName: body.brandName || '',
      source: body.source || 'contact_form',
      projectType: body.projectType || body.selectedType || '',
      needs: body.needs || body.selectedNeeds || [],
      referenceUrl: body.referenceUrl || '',
      files: body.files || [],
      notes: body.notes || body.projectDescription || body.clientNote || '',
      budget: body.budget || body.budgetRange || '',
      timeline: body.timeline || body.urgency || '',
      estimatedPrice: body.estimatedPrice || body.discountedTotal || null,
      status: 'new',
    };

    const { storage } = await saveLead(newLead);
    console.log(`[PaulLabs Leads] New lead persisted via [${storage}]: #${newLead.id} - ${newLead.fullName} (${newLead.phone})`);

    // Dispatch email notification to Đức Cảnh
    sendLeadNotificationEmail(newLead).catch((err) => {
      console.error('[PaulLabs Leads] Email trigger notification warning:', err);
    });

    return NextResponse.json({
      success: true,
      ticketId,
      storage,
      lead: newLead,
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      { success: false, error: 'Lỗi máy chủ khi tiếp nhận hồ sơ' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const success = await updateLeadStatus(id, status);
    if (!success) {
      return NextResponse.json({ success: false, error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, id, status });
  } catch (error) {
    console.error('Error updating lead status:', error);
    return NextResponse.json({ success: false, error: 'Failed to update lead' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing id parameter' }, { status: 400 });
    }

    await deleteLead(id);
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting lead:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete lead' }, { status: 500 });
  }
}
