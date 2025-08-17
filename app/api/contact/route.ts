import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json()

    // Email to Vascol
    await resend.emails.send({
      from: "contacto@vascol.eus",
      to: "info@vascol.eus",
      subject: `Nuevo contacto de ${name}`,
      html: `
        <h2>Nuevo contacto desde la web</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    })

    // Confirmation email to client
    await resend.emails.send({
      from: "contacto@vascol.eus",
      to: email,
      subject: "Hemos recibido tu solicitud - Vascol Reformas",
      html: `
        <h2>¡Gracias por contactar con Vascol Reformas!</h2>
        <p>Hola ${name},</p>
        <p>Hemos recibido tu solicitud de presupuesto y nos pondremos en contacto contigo pronto.</p>
        <p>Mientras tanto, puedes llamarnos al <strong>944 99 18 61</strong> si tienes alguna pregunta urgente.</p>
        <p>Saludos,<br>Equipo Vascol Reformas</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ error: "Error sending email" }, { status: 500 })
  }
}
