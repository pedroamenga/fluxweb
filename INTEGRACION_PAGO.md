# Integración de Pasarela de Pago - Chile

## ✅ Sistema Implementado

He agregado un **modal de pago interactivo** que recopila los datos del comprador y está preparado para integrarse con pasarelas de pago chilenas.

## 🇨🇱 Opciones de Pasarelas de Pago en Chile

### 1. **Flow (Recomendada)** ⭐
- **Website:** https://www.flow.cl
- **Comisión:** ~3.5% + IVA
- **Métodos:** Webpay, Tarjetas, Transferencias
- **Documentación:** https://www.flow.cl/docs/

### 2. **Transbank Webpay Plus**
- **Website:** https://www.transbank.cl
- **Comisión:** Variable según banco
- **Métodos:** Webpay (tarjetas chilenas)
- **Documentación:** https://www.transbankdevelopers.cl

### 3. **Mercado Pago**
- **Website:** https://www.mercadopago.cl
- **Comisión:** ~4.99% + IVA
- **Métodos:** Tarjetas, transferencias
- **Documentación:** https://www.mercadopago.cl/developers

### 4. **Khipu**
- **Website:** https://khipu.com
- **Comisión:** Fija por transacción
- **Métodos:** Transferencias bancarias
- **Documentación:** https://khipu.com/page/api

---

## 🚀 Implementación con Flow (Ejemplo)

### Paso 1: Crear Cuenta en Flow
1. Registrarse en https://www.flow.cl
2. Obtener credenciales (API Key y Secret Key)
3. Configurar URL de retorno y webhook

### Paso 2: Backend (Node.js/Express Ejemplo)

```javascript
// backend/server.js
const express = require('express');
const crypto = require('crypto');
const axios = require('axios');

const app = express();
app.use(express.json());

// Credenciales de Flow (obtener desde flow.cl)
const FLOW_API_KEY = 'tu-api-key';
const FLOW_SECRET_KEY = 'tu-secret-key';
const FLOW_API_URL = 'https://www.flow.cl/api';

// Endpoint para crear pago
app.post('/api/create-payment', async (req, res) => {
    try {
        const { ticketType, amount, email, name, phone, rut } = req.body;
        
        // Parámetros para Flow
        const params = {
            apiKey: FLOW_API_KEY,
            commerceOrder: `FLUX-${Date.now()}`,
            subject: `Ticket ${ticketType} - FLUX 2025`,
            currency: 'CLP',
            amount: parseInt(amount) * 1000, // Convertir a pesos
            email: email,
            payerName: name,
            urlConfirmation: 'https://tudominio.com/api/payment-confirmation',
            urlReturn: 'https://tudominio.com/payment-success'
        };
        
        // Generar firma
        const signature = generateFlowSignature(params);
        params.s = signature;
        
        // Crear pago en Flow
        const response = await axios.post(`${FLOW_API_URL}/payment/create`, params);
        
        // Retornar URL de pago
        res.json({
            success: true,
            paymentUrl: response.data.url + '?token=' + response.data.token,
            token: response.data.token
        });
        
    } catch (error) {
        console.error('Error creating payment:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Endpoint para confirmar pago (webhook)
app.post('/api/payment-confirmation', async (req, res) => {
    try {
        const token = req.body.token;
        
        // Verificar el pago con Flow
        const params = {
            apiKey: FLOW_API_KEY,
            token: token
        };
        
        const signature = generateFlowSignature(params);
        params.s = signature;
        
        const response = await axios.get(`${FLOW_API_URL}/payment/getStatus`, { params });
        
        if (response.data.status === 2) { // Pago exitoso
            // Guardar en base de datos
            // Enviar email de confirmación
            // Generar ticket
            console.log('Pago exitoso:', response.data);
        }
        
        res.status(200).send('OK');
        
    } catch (error) {
        console.error('Error confirming payment:', error);
        res.status(500).send('ERROR');
    }
});

// Función para generar firma Flow
function generateFlowSignature(params) {
    const keys = Object.keys(params).sort();
    let string = '';
    
    keys.forEach(key => {
        string += key + params[key];
    });
    
    return crypto
        .createHmac('sha256', FLOW_SECRET_KEY)
        .update(string)
        .digest('hex');
}

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

### Paso 3: Instalar Dependencias

```bash
npm install express axios crypto
```

### Paso 4: Variables de Entorno

```env
# .env
FLOW_API_KEY=tu-api-key-aqui
FLOW_SECRET_KEY=tu-secret-key-aqui
FLOW_API_URL=https://www.flow.cl/api
BASE_URL=https://tudominio.com
```

---

## 🔧 Implementación con Transbank

### Backend Ejemplo (Node.js)

```javascript
const Transbank = require('transbank-sdk');

// Configurar Transbank
const WebpayPlus = Transbank.WebpayPlus;
WebpayPlus.configureForProduction(
    'tu-commerce-code',
    'tu-api-key'
);

// Crear transacción
app.post('/api/create-payment', async (req, res) => {
    try {
        const { ticketType, amount, email } = req.body;
        
        const buyOrder = `FLUX-${Date.now()}`;
        const sessionId = `session-${Date.now()}`;
        const amountCLP = parseInt(amount) * 1000;
        const returnUrl = 'https://tudominio.com/payment-return';
        
        const response = await WebpayPlus.Transaction.create(
            buyOrder,
            sessionId,
            amountCLP,
            returnUrl
        );
        
        res.json({
            success: true,
            paymentUrl: response.url,
            token: response.token
        });
        
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Confirmar transacción
app.post('/api/payment-return', async (req, res) => {
    try {
        const token = req.body.token_ws;
        
        const response = await WebpayPlus.Transaction.commit(token);
        
        if (response.response_code === 0) {
            // Pago exitoso
            res.redirect('/payment-success?order=' + response.buy_order);
        } else {
            res.redirect('/payment-failed');
        }
        
    } catch (error) {
        console.error('Error:', error);
        res.redirect('/payment-failed');
    }
});
```

---

## 📱 Frontend - Actualizar script.js

El código ya está implementado en `script.js`. Solo necesitas descomentar y actualizar la sección:

```javascript
// En script.js, línea 235-257
// Descomentar y actualizar con tu endpoint real:

fetch('/api/create-payment', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        ticketType: ticketType,
        amount: price,
        currency: 'CLP',
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
        rut: formData.rut,
        subject: `Ticket ${ticketType} - FLUX 2025`
    })
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        // Redirigir a Flow/Transbank
        window.location.href = data.paymentUrl;
    } else {
        alert('Error al procesar el pago. Por favor intenta nuevamente.');
    }
})
.catch(error => {
    console.error('Error:', error);
    alert('Error al procesar el pago. Por favor intenta nuevamente.');
});
```

---

## ✅ Checklist de Implementación

- [ ] Crear cuenta en Flow o Transbank
- [ ] Obtener credenciales (API Key, Secret Key)
- [ ] Configurar backend con Node.js/Express (o tu lenguaje preferido)
- [ ] Implementar endpoints `/api/create-payment` y `/api/payment-confirmation`
- [ ] Configurar URLs de retorno y webhooks
- [ ] Probar en ambiente de pruebas (sandbox)
- [ ] Implementar base de datos para guardar transacciones
- [ ] Implementar envío de emails de confirmación
- [ ] Implementar generación de tickets (PDF/QR)
- [ ] Pasar a producción

---

## 🔒 Seguridad

1. **Nunca** expongas tus API Keys en el frontend
2. Usa HTTPS en producción
3. Valida todos los datos en el backend
4. Verifica las firmas de los webhooks
5. Implementa rate limiting
6. Guarda logs de todas las transacciones

---

## 📞 Soporte

- **Flow:** soporte@flow.cl
- **Transbank:** soporte@transbank.cl
- **Mercado Pago:** https://www.mercadopago.cl/ayuda

---

## 💡 Recomendación Final

Para un evento como FLUX, recomiendo **Flow** porque:
- ✅ Fácil integración
- ✅ Acepta múltiples métodos de pago
- ✅ Buena documentación en español
- ✅ Soporte local en Chile
- ✅ Comisiones competitivas
- ✅ Dashboard intuitivo

¡Buena suerte con tu evento! 🎵
