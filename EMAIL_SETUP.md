# Formulario de contacto: cómo dejarlo andando

El formulario manda los mensajes por mail usando [Resend](https://resend.com) (plan gratis: 3.000 mails por mes).

## 1. Crear la clave

1. Entrá a Resend con la cuenta de **hello.bluesolutions@gmail.com**.
2. En **API Keys**, creá una clave nueva con permiso "Sending access".
3. **Borrá la clave vieja** (la que empezaba con `re_GUk3...`): estuvo escrita en el código y conviene darla por expuesta.

## 2. Cargar las variables

- **En el hosting (Vercel):** Project → Settings → Environment Variables. Cargá `RESEND_API_KEY` y, si querés, `RECIPIENT_1`, `RECIPIENT_2`, `EMAIL_FROM` y `NEXT_PUBLIC_SITE_URL`. Después hacé un nuevo deploy.
- **En tu compu:** `cp .env.example .env.local`, completalo y corré `npm run dev`.

Nunca subas `.env.local` al repo (ya está en `.gitignore`).

## 3. Sin dominio propio vs. con dominio

- **Sin dominio:** dejá `EMAIL_FROM` vacío. Resend manda desde `onboarding@resend.dev`, pero **solo entrega al mail con el que creaste la cuenta de Resend**. Por eso la cuenta tiene que ser hello.bluesolutions@gmail.com (o ese tiene que ser `RECIPIENT_1`).
- **Con dominio (ej. bluesolutions.com.ar):** en Resend → Domains agregás el dominio y cargás los registros DNS que te muestra. Después poné `EMAIL_FROM=Blue Solutions <web@bluesolutions.com.ar>` y podés recibir en cualquier casilla.

## 4. Probar

Mandá un mensaje desde la web publicada, una vez con mail y otra con teléfono. Si no llega:
- Revisá spam.
- En Vercel → Logs buscá líneas que empiecen con `[contact]`: ahí dice si falta la clave o qué respondió Resend.
- En Resend → Emails ves cada envío y si se entregó.

## Detalles

- Si la persona deja un mail, al responder el correo le contestás directo a ella. Si deja un teléfono, el mail trae un link a WhatsApp.
- Tiene un campo oculto anti-spam: los bots que lo completan no generan mails.
