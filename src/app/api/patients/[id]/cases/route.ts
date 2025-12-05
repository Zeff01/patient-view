import { NextResponse } from 'next/server';
import { getPatientCases, formatClinikoError } from '@/services/cliniko';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const patientId = params.id;

    if (!patientId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Patient ID is required',
        },
        { status: 400 }
      );
    }

    const cases = await getPatientCases(patientId);

    return NextResponse.json({
      success: true,
      data: cases,
      count: cases.length,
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
