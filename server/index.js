require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/plans', (req, res) => {
  // Se devuelven las URLs seguras de los planes sin exponer el ACCESS_TOKEN.
  const baseUrl = "https://www.mercadopago.com.ar/subscriptions/checkout?preapproval_plan_id=";
  
  res.json({
    cachorro: process.env.MERCADOPAGO_PLAN_BASICO_ID ? `${baseUrl}${process.env.MERCADOPAGO_PLAN_BASICO_ID}` : null,
    adulto: process.env.MERCADOPAGO_PLAN_PREMIUM_ID ? `${baseUrl}${process.env.MERCADOPAGO_PLAN_PREMIUM_ID}` : null,
    premium: process.env.MERCADOPAGO_PLAN_PRO_ID ? `${baseUrl}${process.env.MERCADOPAGO_PLAN_PRO_ID}` : null
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
