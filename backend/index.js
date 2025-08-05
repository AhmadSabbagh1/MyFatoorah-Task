const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const MYFATOORAH_URL = 'https://apitest.myfatoorah.com/v2/SendPayment';

app.post('/api/payment', async (req, res) => {
  const { name, mobile, email, amount, items } = req.body;

  try {
    const response = await axios.post(MYFATOORAH_URL, {
      NotificationOption: 'ALL',
      CustomerName: name,
      DisplayCurrencyIso: 'KWD',
      MobileCountryCode: '+965',
      CustomerMobile: mobile,
      CustomerEmail: email,
      InvoiceValue: amount,
      CallBackUrl: 'http://localhost:3000/success',
      ErrorUrl: 'http://localhost:3000/error',
      Language: 'en',
      InvoiceItems: items
    }, {
      headers: {
        Authorization: 'Bearer ' + process.env.MYFATOORAH_TOKEN,
        'Content-Type': 'application/json'
      }
    });

    res.json({ paymentLink: response.data.Data.InvoiceURL });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Payment request failed' });
  }
});

app.listen(5000, () => {
  console.log('✅ Backend running on http://localhost:5000');
});

