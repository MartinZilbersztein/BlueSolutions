# Email Form Submission Setup

## Quick Start

Para que el formulario de contacto envíe emails, necesitas configurar las variables de entorno.

### Paso 1: Crear `.env.local`

```bash
cp .env.example .env.local
```

### Paso 2: Configurar credenciales SMTP

Edita `.env.local` con tus credenciales. Aquí están las opciones más comunes:

#### Gmail (Recomendado)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu-email@gmail.com
SMTP_PASSWORD=tu-app-password
RECIPIENT_1=hello.bluesolutions@gmail.com
RECIPIENT_2=tu-otro-email@gmail.com
```

**Importante para Gmail:**
- Debes usar una **App Password**, NO tu contraseña de Gmail
- Pasos para crear App Password:
  1. Ve a [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
  2. Selecciona "Mail" y "Windows (or other device)"
  3. Google genera una contraseña de 16 caracteres
  4. Copia esa contraseña en `SMTP_PASSWORD`

#### SendGrid

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=SG.tu-api-key
RECIPIENT_1=hello.bluesolutions@gmail.com
RECIPIENT_2=tu-otro-email@gmail.com
```

#### AWS SES

```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu-usuario-smtp
SMTP_PASSWORD=tu-contraseña-smtp
RECIPIENT_1=hello.bluesolutions@gmail.com
RECIPIENT_2=tu-otro-email@gmail.com
```

### Paso 3: Reiniciar servidor

```bash
npm run dev
```

### Paso 4: Probar el formulario

Llena el formulario de contacto y envía. Deberías recibir un email en los dos destinatarios configurados.

---

## Troubleshooting

### El formulario muestra "System Not Configured"
- Verifica que el archivo `.env.local` exista
- Asegúrate de que `SMTP_USER` y `SMTP_PASSWORD` no estén vacíos
- Reinicia el servidor con `npm run dev`

### Recibo "Authentication failed"
- Verifica que las credenciales SMTP son correctas
- Para Gmail: confirma que usas una App Password, no la contraseña de tu cuenta
- Para SendGrid/AWS: verifica el API key o credenciales SMTP

### El email no llega
- Revisa la carpeta de spam
- Verifica que `RECIPIENT_1` y `RECIPIENT_2` sean direcciones válidas
- Comprueba la consola del servidor para mensajes de error

### Errores en la consola del servidor
- Ejecuta con `npm run dev` y revisa el terminal PowerShell
- Los errores SMTP aparecerán allí

---

## Producción (Vercel, Netlify, etc.)

Cuando deployes a un servidor en la nube:

1. **NO COMMITS `.env.local`** - Solo `.env.example` en git
2. Añade las variables en el panel de tu hosting:
   - Vercel: Project Settings → Environment Variables
   - Netlify: Site settings → Build & deploy → Environment
3. Las variables se inyectarán automáticamente en el build

---

## Security Notes

- Nunca comitees `.env.local` al repositorio
- `.env.local` está en `.gitignore` (ya configurado)
- Las credenciales solo viven en tu máquina local y en el hosting
- En `.env.example` NO van credenciales reales
