<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Patient registration confirmed</title>
</head>
<body style="margin: 0; padding: 0; background: #f1f5f9; font-family: Arial, Helvetica, sans-serif; color: #0f172a;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding: 32px 16px; background: #f1f5f9;">
        <tr>
            <td align="center">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 18px 50px rgba(15, 23, 42, 0.12);">
                    <tr>
                        <td style="padding: 28px 32px; background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff;">
                            <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;">
                                Patient Registration
                            </p>

                            <h1 style="margin: 0; font-size: 28px; line-height: 1.2; font-weight: 800;">
                                Registration confirmed
                            </h1>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 32px;">
                            <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6;">
                                Hello <strong>{{ $patient->full_name }}</strong>,
                            </p>

                            <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.6; color: #334155;">
                                Your patient registration was completed successfully. We have received your contact information and document photo.
                            </p>

                            <table width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 24px; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
                                <tr>
                                    <td style="padding: 14px 16px; background: #f8fafc; font-size: 13px; font-weight: 700; color: #64748b;">
                                        Registered patient
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding: 16px;">
                                        <p style="margin: 0 0 8px; font-size: 15px;">
                                            <strong>Name:</strong> {{ $patient->full_name }}
                                        </p>

                                        <p style="margin: 0 0 8px; font-size: 15px;">
                                            <strong>Email:</strong> {{ $patient->email }}
                                        </p>

                                        <p style="margin: 0; font-size: 15px;">
                                            <strong>Phone:</strong> {{ $patient->country_code }} {{ $patient->phone_number }}
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #64748b;">
                                This is an automated confirmation email. No further action is required.
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 20px 32px; background: #f8fafc; border-top: 1px solid #e2e8f0;">
                            <p style="margin: 0; font-size: 13px; color: #64748b;">
                                Patient Registration System
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>