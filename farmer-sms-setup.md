# Farmer SMS setup

The admin dashboard stores opted-in Kenyan farmer numbers in private Vercel Blob storage. Automatic messages use each farmer's selected location and the current seven-day forecast. The schedule targets 9:00 a.m. East Africa Time on Mondays and Fridays, skipping both send days in the month's final Monday-to-Sunday calendar week. Vercel's daily schedule invokes the endpoint on other days too; those invocations do not send messages.

## Configure production

In the Vercel project, connect a private Blob store and set these environment variables for Production:

- `AFRICASTALKING_USERNAME`: the Africa's Talking API username.
- `AFRICASTALKING_API_KEY`: the API key from the Africa's Talking dashboard.
- `CRON_SECRET`: a long, randomly generated secret used to authorize scheduled invocations.
- `AFRICASTALKING_WEBHOOK_TOKEN`: a separate long, randomly generated token for inbound STOP messages.
- `AFRICASTALKING_SENDER_ID`: optional approved sender ID.

Use an approved production Africa's Talking account for real recipients. Test credentials and sandbox accounts do not deliver ordinary production SMS. Never put credentials in frontend code or commit them to the repository.

Vercel invokes `/api/farmer-advisories-cron` daily at 06:00 UTC (09:00 EAT); the handler sends only on eligible Monday and Friday dates. On the Vercel Hobby plan, cron timing can vary within the scheduled hour, so delivery may be between 09:00 and 10:00 EAT.

## Configure opt-out handling

Set the Africa's Talking inbound SMS callback URL to:

`https://<production-domain>/api/farmer-advisories-inbound?token=<AFRICASTALKING_WEBHOOK_TOKEN>`

The callback must use HTTPS. The handler deactivates the matching number when it receives `STOP`, `CANCEL`, `UNSUBSCRIBE`, `END`, or `QUIT`.

## Use the dashboard

Open **Admin → Farmer SMS**. Add a number only after the farmer has agreed to recurring messages, choose their forecast location, and confirm consent. Staff can remove a number at any time. Farmers can also reply `STOP`.

For manual messages, choose an audience and either draft a location-specific forecast advisory or write a message. The dashboard asks for confirmation before sending and appends opt-out instructions when they are not already present. Standard provider and carrier charges may apply.

Local development supports manual recipient management and sending when the credentials are configured in the local server environment. Automatic delivery is provided by the deployed Vercel Cron Job.
