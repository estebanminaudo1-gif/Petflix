require('dotenv').config();
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const ACCESS_TOKEN = process.env.MERCADOPAGO_ACCESS_TOKEN;

if (!ACCESS_TOKEN) {
  console.error('Error: MERCADOPAGO_ACCESS_TOKEN no está definido en el archivo .env');
  process.exit(1);
}

const url = 'https://api.mercadopago.com/preapproval_plan';

const headers = {
  'Authorization': `Bearer ${ACCESS_TOKEN}`,
  'Content-Type': 'application/json'
};

const plansToCreate = [
  {
    envKey: 'MERCADOPAGO_PLAN_BASICO_ID',
    payload: {
      reason: 'Petflix - Plan Cachorro (Básico)',
      auto_recurring: {
        frequency: 1,
        frequency_type: 'months',
        transaction_amount: 15000,
        currency_id: 'ARS'
      },
      back_url: 'https://petflix.com.ar/'
    }
  },
  {
    envKey: 'MERCADOPAGO_PLAN_PREMIUM_ID',
    payload: {
      reason: 'Petflix - Plan Adulto (Premium)',
      auto_recurring: {
        frequency: 1,
        frequency_type: 'months',
        transaction_amount: 18000,
        currency_id: 'ARS'
      },
      back_url: 'https://petflix.com.ar/'
    }
  },
  {
    envKey: 'MERCADOPAGO_PLAN_PRO_ID',
    payload: {
      reason: 'Petflix - Plan Perro Feliz (Pro)',
      auto_recurring: {
        frequency: 1,
        frequency_type: 'months',
        transaction_amount: 22000,
        currency_id: 'ARS'
      },
      back_url: 'https://petflix.com.ar/'
    }
  }
];

async function setupPlans() {
  console.log('Creando planes en Mercado Pago...');
  let envContent = fs.readFileSync(path.resolve(__dirname, '../.env'), 'utf8');

  for (const plan of plansToCreate) {
    if (process.env[plan.envKey] && process.env[plan.envKey].trim() !== '') {
      console.log(`[Saltado] El plan ${plan.envKey} ya tiene un ID asignado en .env (${process.env[plan.envKey]}).`);
      continue;
    }
    try {
      const response = await axios.post(url, plan.payload, { headers });
      const planId = response.data.id;
      console.log(`[Éxito] ${plan.envKey} creado con ID: ${planId}`);
      
      // Actualizar el string de .env en memoria
      const regex = new RegExp(`^${plan.envKey}=.*$`, 'm');
      if (regex.test(envContent)) {
        envContent = envContent.replace(regex, `${plan.envKey}=${planId}`);
      } else {
        envContent += `\n${plan.envKey}=${planId}`;
      }
    } catch (error) {
      console.error(`[Error] Falló la creación de ${plan.envKey}:`, error.response?.data || error.message);
    }
  }

  fs.writeFileSync(path.resolve(__dirname, '../.env'), envContent);
  console.log('Proceso de configuración finalizado. Revisa tu archivo .env.');
}

setupPlans();
