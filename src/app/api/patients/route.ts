import { NextResponse } from 'next/server';
import { getPatients, formatClinikoError } from '@/services/cliniko';

export async function GET() {
  try {
    const patients = await getPatients();

    return NextResponse.json({
      success: true,
      data: patients,
      count: patients.length,
    });
  } catch (error) {
    const formattedError = formatClinikoError(error);

    return NextResponse.json(
      {
        success: false,
        error: formattedError.message,
      },
      { status: formattedError.status || 500 }
    );
  }
}
