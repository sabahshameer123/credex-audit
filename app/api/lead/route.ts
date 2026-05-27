import { NextRequest, NextResponse } from 'next/server';
import { saveLead } from '@/lib/storage';
import { sendAuditEmail } from '@/lib/email';
import type { ApiResponse, LeadData } from '@/types';
import { z } from 'zod';

const leadSchema = z.object({
  auditId: z.string().min(1),
  email: z.string().email('Valid email required'),
  companyName: z.string().max(200).optional(),
  role: z.string().max(200).optional(),
  capturedTeamSize: z.number().int().min(1).optional(),
  totalMonthlySavings: z.number().min(0),
  isHighSavings: z.boolean(),
  // Honeypot — must be empty
  website: z.string().max(0).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot check
    if (body.website && body.website.length > 0) {
      // Silently accept but don't store (bot)
      return NextResponse.json<ApiResponse<null>>({ success: true });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: parsed.error.errors[0]?.message ?? 'Invalid data' },
        { status: 400 }
      );
    }

    const lead: LeadData = {
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };

    // Save lead
    await saveLead(lead);

    // Send confirmation email (fire-and-forget)
    sendAuditEmail(lead).catch((err) => {
      console.error('Email send failed (non-fatal):', err);
    });

    return NextResponse.json<ApiResponse<{ message: string }>>({
      success: true,
      data: { message: 'Report sent to ' + lead.email },
    });
  } catch (err) {
    console.error('Lead API error:', err);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to save lead.' },
      { status: 500 }
    );
  }
}
