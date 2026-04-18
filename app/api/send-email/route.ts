import { Resend } from "resend";

export const runtime = "nodejs";

type CheckoutItem = {
  name: string;
  price: number;
  quantity: number;
};

type CheckoutPayload = {
  customerName: string;
  customerEmail: string;
  orderNumber: string;
  total: number;
  products: CheckoutItem[];
};

const clp = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Falta configurar RESEND_API_KEY en .env.local" },
      { status: 500 },
    );
  }

  const body = (await req.json()) as Partial<CheckoutPayload>;
  const customerName = body.customerName?.trim() ?? "";
  const customerEmail = body.customerEmail?.trim() ?? "";
  const orderNumber = body.orderNumber?.trim() ?? "";
  const products = Array.isArray(body.products) ? body.products : [];
  const total = typeof body.total === "number" ? body.total : 0;

  if (!customerName || !customerEmail || !orderNumber || products.length === 0) {
    return Response.json(
      { error: "Datos incompletos para enviar el correo de confirmación." },
      { status: 400 },
    );
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(customerName);
  const safeOrder = escapeHtml(orderNumber);

  const productsRows = products
    .map((item) => {
      const lineTotal = item.price * item.quantity;
      return `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;">${escapeHtml(item.name)}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;text-align:center;">${item.quantity}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;text-align:right;">${clp.format(lineTotal)}</td>
        </tr>
      `;
    })
    .join("");

  const html = `
    <div style="margin:0;background:#fdf2f8;padding:24px;font-family:'Nunito',Arial,sans-serif;color:#134e4a;">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:2px solid #fbcfe8;">
        <div style="padding:20px;background:linear-gradient(90deg,#2DD4BF,#f472b6);color:#fff;text-align:center;">
          <h1 style="margin:0;font-size:24px;">💖 ¡Compra confirmada! ✨</h1>
          <p style="margin:8px 0 0 0;font-size:14px;">Gracias por comprar en Geoelementos 🌸</p>
        </div>
        <div style="padding:22px;">
          <p style="margin-top:0;">Hola <strong>${safeName}</strong>,</p>
          <p>Recibimos tu pedido y ya estamos preparando todo con mucho cariño.</p>
          <p style="background:#ecfeff;border:1px solid #99f6e4;padding:10px 12px;border-radius:12px;">
            <strong>Número de pedido:</strong> ${safeOrder}
          </p>
          <table style="width:100%;border-collapse:collapse;margin-top:12px;font-size:14px;">
            <thead>
              <tr style="background:#f5f3ff;">
                <th style="padding:10px 8px;text-align:left;">Producto</th>
                <th style="padding:10px 8px;text-align:center;">Cantidad</th>
                <th style="padding:10px 8px;text-align:right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>${productsRows}</tbody>
          </table>
          <p style="margin-top:16px;font-size:18px;">
            <strong>Total: <span style="color:#0f766e;">${clp.format(total)}</span></strong>
          </p>
          <p style="margin:16px 0 0 0;font-size:13px;color:#0f766e;">
            🌸 Envíos a todo Chile · Pagos seguros 💖 Productos únicos ✨
          </p>
        </div>
      </div>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: "Geoelementos <onboarding@resend.dev>",
      to: customerEmail,
      subject: `Confirmación de compra #${orderNumber} - Geoelementos`,
      html,
    });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ ok: true, id: data?.id ?? null });
  } catch {
    return Response.json(
      { error: "No se pudo enviar el correo de confirmación." },
      { status: 500 },
    );
  }
}

