# Patient View - Cliniko Integration

A Next.js application that integrates with the Cliniko API to display patients and their associated cases. Features a clean, responsive interface with a white and lime green theme.

## Features

- **Patient List**: Browse all patients from your Cliniko account
- **Patient Details**: View comprehensive patient information including:
  - Name, email, phone number
  - Date of birth
  - Address (street, city, state, postal code)
- **Case Management**: View all cases associated with each patient with complete information:
  - Case name/title
  - Case status (OPEN/CLOSED)
  - Date created
  - Date closed (when applicable)
  - Issue date and expiry date
  - Maximum sessions
  - Case notes/description
- **Case Navigation**: Toggle through multiple cases one at a time with Previous/Next controls
- **Case Status Tracking**: Visual indicators for case status with color-coded badges
- **Responsive Design**: Clean split-panel layout that adapts to different screen sizes
- **Real-time Updates**: Smooth UI updates without page reloads
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Clear loading indicators for better UX

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Custom CSS with CSS Variables
- **API**: RESTful API routes built with Next.js
- **Integration**: Cliniko API v1

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Cliniko API credentials (API key and shard)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd patient-view
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit the `.env` file and add your Cliniko credentials:
```
CLINIKO_API_KEY=your_cliniko_api_key_here
CLINIKO_SHARD=your_cliniko_shard_here
```

### Getting Cliniko Credentials

1. **API Key**:
   - Log in to your Cliniko account
   - Go to Settings > API Keys
   - Create a new API key
   - Copy the generated key

2. **Shard**:
   - Your shard is part of your Cliniko URL
   - If your Cliniko URL is `https://api.au1.cliniko.com`, your shard is `au1`
   - Common shards: `au1`, `au2`, `au3`, `uk1`, `us1`

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
patient-view/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── patients/
│   │   │       ├── route.ts              # GET /api/patients
│   │   │       └── [id]/
│   │   │           └── cases/
│   │   │               └── route.ts       # GET /api/patients/:id/cases
│   │   ├── layout.tsx                     # Root layout
│   │   ├── page.tsx                       # Main page with state management
│   │   └── globals.css                    # Global styles
│   ├── components/
│   │   ├── PatientList.tsx                # Patient list component
│   │   └── PatientCases.tsx               # Patient cases component
│   ├── services/
│   │   └── cliniko.ts                     # Cliniko API service
│   └── types/
│       └── cliniko.ts                     # TypeScript type definitions
├── .env.example                           # Environment variables template
├── .gitignore                             # Git ignore rules
├── next.config.js                         # Next.js configuration
├── package.json                           # Dependencies and scripts
├── tsconfig.json                          # TypeScript configuration
└── README.md                              # This file
```

## API Endpoints

### GET /api/patients

Fetches all patients from Cliniko.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1832312330818432759",
      "first_name": "John",
      "last_name": "Doe",
      "label": "John Doe",
      "email": "john@example.com",
      "patient_phone_numbers": [
        {
          "number": "+1234567890",
          "phone_type": "Mobile"
        }
      ],
      "date_of_birth": "1981-01-01",
      "sex": "Male",
      "address_1": "123 Main St",
      "city": "Brisbane",
      "state": "QLD",
      "post_code": "4000",
      "country": "Australia",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
```

**Note**: Patient IDs are strings, not numbers. The API returns rich patient data including address and demographic information.

### GET /api/patients/:id/cases

Fetches all cases for a specific patient.

**Parameters:**
- `id`: Patient ID (string)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "566562806174843905",
      "patient_id": "372481449527346255",
      "name": "Treatment Case",
      "closed": false,
      "closed_at": null,
      "notes": "Case notes here",
      "issue_date": "2024-01-01",
      "expiry_date": "2025-01-01",
      "max_sessions": 12,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z",
      "referral": false,
      "attendee_ids": []
    }
  ],
  "count": 1
}
```

**Note**: The `closed_at` field will contain an ISO 8601 timestamp (e.g., `"2024-06-15T14:30:00Z"`) when the case is closed, or `null` when the case is still open.

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `CLINIKO_API_KEY` | Your Cliniko API key | `abc123...` |
| `CLINIKO_SHARD` | Your Cliniko shard identifier | `au1` |

**Important**: Never commit your `.env` file to version control. The `.env` file is included in `.gitignore` to prevent accidental commits.

## Error Handling

The application includes comprehensive error handling for:

- Invalid API credentials
- Network failures
- Rate limiting (HTTP 429)
- Unauthorized access (HTTP 401)
- Invalid patient IDs
- Missing environment variables

Errors are logged to the console and displayed to users with actionable messages.

## Code Quality

- **TypeScript**: Strict type checking enabled, no `any` types used
- **Separation of Concerns**: Clear separation between API services, components, and routes
- **Naming Conventions**: Clear, consistent naming throughout the codebase
- **Error Handling**: Comprehensive error handling at all levels
- **Logging**: Detailed logging for debugging

## How to Use

1. **View Patients**: On the left panel, you'll see a list of all patients from your Cliniko account
2. **Select a Patient**: Click on any patient to view their details and cases
3. **Navigate Cases**:
   - If a patient has multiple cases, use the "Previous" and "Next" buttons to toggle between them
   - The counter shows which case you're viewing (e.g., "1 of 3")
   - Case status is clearly indicated with visual badges (OPEN/CLOSED)
4. **Switch Patients**: Click on a different patient to immediately see their information and cases

## Known Limitations

- This implementation uses the Cliniko `/v1/patient_cases` endpoint with patient filtering
- Pagination is not implemented for large patient lists (currently fetches first 100 patients)
- Pagination is not implemented for cases (fetches all cases for a patient)
- No authentication/authorization for the frontend (all auth is handled by Cliniko API)
- When viewing cases, only one case is displayed at a time (use navigation buttons to view others)

## Customization

### Changing Colors

The color scheme is defined in CSS variables in `src/app/globals.css`:

```css
:root {
  --color-primary: #a3ff00;        /* Lime green */
  --color-primary-dark: #8cd400;   /* Darker lime green */
  --color-primary-light: #d4ff80;  /* Lighter lime green */
  --color-white: #ffffff;          /* White */
}
```

### Modifying the Cliniko Endpoint

The application uses the standard Cliniko `/v1/patient_cases` endpoint with patient filtering. The implementation in `src/services/cliniko.ts`:

```typescript
// Current implementation using patient_cases endpoint
const response = await makeClinikoRequest<{ patient_cases: ClinikoPatientCase[] }>(
  `/patient_cases?q[]=patient_id:=${patientId}`
);
```

This is the standard Cliniko API endpoint for patient cases. If you need to filter by other criteria, you can add additional `q[]` parameters.

## Troubleshooting

### API Connection Issues

1. Verify your `.env` file exists and contains valid credentials
2. Check that your API key has the correct permissions in Cliniko
3. Ensure your shard is correct (check your Cliniko URL)

### No Patients Displayed

1. Check the browser console for error messages
2. Verify your Cliniko account has patients
3. Check API key permissions

### Cases Not Loading

1. Verify the patient has associated cases in Cliniko
2. Check that your API key has permission to access patient cases
3. Review console logs for specific error messages (check both browser console and server logs)
4. Ensure the patient ID is valid and exists in your Cliniko account

## Contributing

1. Follow the existing code style
2. Use TypeScript strict mode (no `any` types)
3. Add appropriate error handling
4. Update the README if adding new features

## License

MIT
