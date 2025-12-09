# 🌊 ORANGE OCEAN LLC - CRM INTEGRATION GUIDE

## Complete Setup for Email Automation & Lead Management

---

## 📋 TABLE OF CONTENTS

1. [CRM Platform Options](#crm-platform-options)
2. [HubSpot Integration](#hubspot-integration)
3. [Mailchimp Integration](#mailchimp-integration)
4. [Webhook Integration (Universal)](#webhook-integration)
5. [Automation Workflows](#automation-workflows)
6. [Email Sequence Templates](#email-sequence-templates)
7. [Testing & Validation](#testing-validation)

---

## 🎯 CRM PLATFORM OPTIONS

### **Recommended Platforms:**

| Platform | Best For | Complexity | Cost |
|----------|----------|------------|------|
| **HubSpot** | All-in-one marketing automation | Medium | Free tier available |
| **Mailchimp** | Email marketing & lists | Easy | Free up to 500 contacts |
| **ActiveCampaign** | Advanced automation | Medium | $29/mo |
| **Zapier + Airtable** | Custom workflows | Easy | $20/mo + Free |
| **Custom Webhook** | Full control | Advanced | Development required |

---

## 🔧 HUBSPOT INTEGRATION

### **Step 1: Create HubSpot Form**

1. Log into HubSpot → Marketing → Forms
2. Create new form: "Orange Ocean Lead Magnet"
3. Add fields:
   - Email (required)
   - Ocean Sentiment (dropdown)
   - Lead Magnet (text)
   - Onboarding Sequence (dropdown)
4. Copy Form GUID and Portal ID

### **Step 2: Update JavaScript**

In `script.js`, update the HubSpot function:

```javascript
async function sendToHubSpot(profile) {
    const portalId = 'YOUR_PORTAL_ID_HERE';  // e.g., '12345678'
    const formGuid = 'YOUR_FORM_GUID_HERE';  // e.g., 'abc-123-def-456'
    
    const data = {
        fields: [
            { name: 'email', value: profile.email },
            { name: 'ocean_sentiment', value: profile.sentiment },
            { name: 'lead_magnet', value: profile.leadMagnet },
            { name: 'onboarding_sequence', value: profile.onboardingSequence }
        ],
        context: {
            pageUri: window.location.href,
            pageName: 'Orange Ocean Landing Page'
        }
    };
    
    try {
        const response = await fetch(
            `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }
        );
        return response.ok;
    } catch (error) {
        console.error('HubSpot Error:', error);
        return false;
    }
}
```

Then in the `sendToCRM()` function:

```javascript
async function sendToCRM(profile) {
    return await sendToHubSpot(profile);
}
```

### **Step 3: Create HubSpot Workflows**

**Workflow A: Investor Sequence**

1. Trigger: Contact property "onboarding_sequence" = "A"
2. Action: Add to list "Blue Growth Investors"
3. Delay: 0 minutes → Send Email 1 (Awareness)
4. Delay: 3 days → Send Email 2 (Engagement)
5. Delay: 4 days → Send Email 3 (Action)

**Workflow B: Innovator Sequence**

1. Trigger: Contact property "onboarding_sequence" = "B"
2. Action: Add to list "Ocean Tech Innovators"
3. Follow email sequence pattern above

**Workflow C: Advocate Sequence**

1. Trigger: Contact property "onboarding_sequence" = "C"
2. Action: Add to list "Policy Advocates"
3. Follow email sequence pattern above

### **Step 4: Upload Email Templates**

Import the email HTML from Section 6 of this guide into HubSpot Email Templates.

---

## 📧 MAILCHIMP INTEGRATION

### **Step 1: Create Mailchimp Audience**

1. Log into Mailchimp → Audience → Create Audience
2. Name: "Orange Ocean - Blue Growth Community"

### **Step 2: Create Merge Fields**

Add custom fields:
- `SENTIMENT` (text)
- `MAGNET` (text)
- `SEQUENCE` (text)

### **Step 3: Create Tags**

Pre-create tags:
- Technical Innovator
- Investor Profile
- Policy Advocate
- Biotech Interest
- AI Focus
- Governance Interest
- Capital Interest

### **Step 4: Set Up Server-Side Proxy**

Mailchimp doesn't allow direct browser API calls (CORS restriction).

**Option A: Node.js Backend**

```javascript
// server.js (Express example)
const express = require('express');
const mailchimp = require('@mailchimp/mailchimp_marketing');

mailchimp.setConfig({
    apiKey: 'YOUR_API_KEY',
    server: 'YOUR_SERVER_PREFIX' // e.g., 'us1'
});

app.post('/api/mailchimp-subscribe', async (req, res) => {
    const { email, tags, merge_fields } = req.body;
    
    try {
        const response = await mailchimp.lists.addListMember('YOUR_AUDIENCE_ID', {
            email_address: email,
            status: 'subscribed',
            tags: tags,
            merge_fields: merge_fields
        });
        
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    }
});
```

**Option B: Zapier Integration (No Code)**

1. Create Zap: Webhook → Mailchimp
2. Webhook URL: Copy from Zapier
3. Update `script.js`:

```javascript
async function sendToWebhook(profile) {
    const zapierWebhook = 'YOUR_ZAPIER_WEBHOOK_URL';
    
    try {
        const response = await fetch(zapierWebhook, {
            method: 'POST',
            body: JSON.stringify(profile)
        });
        return response.ok;
    } catch (error) {
        console.error(error);
        return false;
    }
}
```

### **Step 5: Create Mailchimp Automations**

**Automation A: Investor Journey**

1. Trigger: Tag "Investor Profile" added
2. Email 1: Send immediately (use template from Section 6)
3. Email 2: Wait 3 days
4. Email 3: Wait 4 more days

Repeat for Sequences B and C.

---

## 🔗 WEBHOOK INTEGRATION (UNIVERSAL)

### **Best For:**
- Custom CRM systems
- Zapier/Make/n8n workflows
- Airtable databases
- Google Sheets tracking

### **Setup:**

1. Choose webhook provider:
   - **Zapier**: https://zapier.com/app/editor → Create Webhook Trigger
   - **Make (Integromat)**: https://make.com → Create Webhook
   - **n8n**: Self-hosted automation
   - **Webhook.site**: Testing only

2. Update `script.js`:

```javascript
async function sendToWebhook(profile) {
    const webhookURL = 'YOUR_WEBHOOK_URL_HERE';
    
    try {
        const response = await fetch(webhookURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: profile.email,
                sentiment: profile.sentiment,
                lead_magnet: profile.leadMagnet,
                onboarding_sequence: profile.onboardingSequence,
                tags: profile.crmTags.join(', '),
                timestamp: profile.timestamp,
                source: 'Orange Ocean Landing Page'
            })
        });
        
        return response.ok;
    } catch (error) {
        console.error('Webhook Error:', error);
        return false;
    }
}

// Then use it:
async function sendToCRM(profile) {
    return await sendToWebhook(profile);
}
```

### **Example: Zapier → Google Sheets**

1. Create Zap: Webhooks by Zapier → Google Sheets
2. Trigger: Catch Hook → Copy webhook URL
3. Action: Create Spreadsheet Row
4. Map fields:
   - Column A: Email
   - Column B: Sentiment
   - Column C: Lead Magnet
   - Column D: Sequence
   - Column E: Tags
   - Column F: Timestamp

---

## ⚙️ AUTOMATION WORKFLOWS

### **Workflow Architecture:**

```
LEAD CAPTURE
    ↓
SENTIMENT MAPPING
    ↓
CRM TAGGING
    ↓
SEQUENCE ASSIGNMENT
    ↓
EMAIL AUTOMATION
    ↓
ENGAGEMENT TRACKING
```

### **Segmentation Logic:**

| Sentiment | Lead Magnet | Sequence | Primary Tag |
|-----------|-------------|----------|-------------|
| biotech | Ocean × AI | B | Technical Innovator |
| data | Ocean × AI | B | Technical Innovator |
| governance | Future We Steward | C | Policy Advocate |
| investment | Blue Growth Playbook | A | Investor Profile |
| policy | Future We Steward | C | Policy Advocate |

### **Email Automation Rules:**

**Sequence A (Investors):**
- Email 1: 0 min after signup
- Email 2: 3 days later (if Email 1 opened)
- Email 3: 7 days after signup (regardless of opens)

**Sequence B (Innovators):**
- Email 1: 0 min after signup
- Email 2: 3 days later (if Email 1 opened)
- Email 3: 7 days after signup

**Sequence C (Advocates):**
- Email 1: 0 min after signup
- Email 2: 3 days later
- Email 3: 7 days after signup

### **Re-Engagement Triggers:**

- If no email opens after 14 days → Send re-engagement email
- If email bounces → Remove from list + log
- If unsubscribe → Tag "Unsubscribed" + remove from sequences

---

## 📨 EMAIL SEQUENCE TEMPLATES

### **EMAIL 1A: INVESTOR AWARENESS**

**Subject:** The ocean economy will hit $3T by 2030. Here's why you should care.

**From:** [Founder Name] @ Orange Ocean LLC

**Body:** [Use email copy from Part 3, Sequence A, Email 1]

**Personalization Tokens:**
- `{{first_name}}`
- `{{lead_magnet_download_link}}`

---

### **EMAIL 2A: INVESTOR ENGAGEMENT**

**Subject:** This coral venture is generating 40% IRR. Here's how.

**From:** [Founder Name] @ Orange Ocean LLC

**Body:** [Use email copy from Part 3, Sequence A, Email 2]

---

### **EMAIL 3A: INVESTOR ACTION**

**Subject:** You're invited: Private Blue Growth Roundtable (12 seats only)

**From:** [Founder Name] @ Orange Ocean LLC

**Body:** [Use email copy from Part 3, Sequence A, Email 3]

**CTA Button:** Reserve Your Seat → `https://calendly.com/orangeocean/roundtable`

---

*Repeat similar templates for Sequences B and C using the email copy provided earlier.*

---

## 🧪 TESTING & VALIDATION

### **Pre-Launch Checklist:**

- [ ] Test all 5 quiz paths (biotech, data, governance, investment, policy)
- [ ] Verify email delivery to test address
- [ ] Check CRM tagging is working correctly
- [ ] Confirm automation sequences trigger
- [ ] Test mobile responsiveness
- [ ] Validate exit-intent modal
- [ ] Check analytics tracking (GA4, Facebook Pixel)
- [ ] Test email links and CTAs
- [ ] Verify lead magnet PDF downloads
- [ ] Test form validation and error handling

### **Testing Commands:**

Open browser console and run:

```javascript
// View captured leads
viewLeads()

// Check current state
console.log(OceanState)

// Test sentiment config
console.log(SentimentConfig)
```

### **Test Email Addresses:**

Use these to test each sequence:

- `test+investor@yourdomain.com` → Should trigger Sequence A
- `test+innovator@yourdomain.com` → Should trigger Sequence B
- `test+advocate@yourdomain.com` → Should trigger Sequence C

### **Validation Checklist:**

**Day 0 (Immediate):**
- [ ] Lead appears in CRM within 1 minute
- [ ] Correct tags applied
- [ ] Email 1 delivered within 5 minutes
- [ ] Lead magnet PDF link works

**Day 3:**
- [ ] Email 2 delivered
- [ ] Links work correctly

**Day 7:**
- [ ] Email 3 delivered
- [ ] CTA buttons functional
- [ ] Calendly/booking link works

---

## 🔐 SECURITY & PRIVACY

### **GDPR Compliance:**

1. Add privacy policy link to all forms
2. Include unsubscribe link in every email
3. Store consent timestamp
4. Honor unsubscribe requests within 24 hours

### **Data Storage:**

- **LocalStorage**: Used for fallback/testing only
- **CRM**: Primary data storage
- **Email Provider**: Subscriber data
- **Analytics**: Anonymized event tracking

### **API Key Security:**

**❌ NEVER expose API keys in front-end JavaScript**

**✅ Use server-side proxy for:**
- Mailchimp API calls
- Stripe/payment integrations
- Any sensitive operations

---

## 📞 SUPPORT & TROUBLESHOOTING

### **Common Issues:**

**Issue: Emails not sending**
- Check CRM automation is enabled
- Verify email templates are published
- Confirm trigger conditions match

**Issue: Wrong sequence triggered**
- Check sentiment mapping in JavaScript
- Verify CRM field mapping
- Test quiz path manually

**Issue: Form submission fails**
- Check webhook URL is correct
- Verify CORS settings
- Review browser console errors

**Issue: Analytics not tracking**
- Confirm GA4/Facebook Pixel installed
- Check event names match
- Verify tracking IDs are correct

---

## 🚀 GO-LIVE CHECKLIST

- [ ] Domain DNS configured
- [ ] SSL certificate active
- [ ] CRM integration tested end-to-end
- [ ] Email sequences reviewed and approved
- [ ] Analytics tracking verified
- [ ] Mobile responsive design confirmed
- [ ] Page load speed < 3 seconds
- [ ] All CTAs link to correct destinations
- [ ] Founder photos/videos uploaded
- [ ] Legal pages (Privacy, Terms) published
- [ ] Backup plan for downtime
- [ ] Monitoring/alerts configured

---

**🌊 You're ready to deploy!**

Once everything is tested, your landing page will:
1. Capture leads with neuromorphic UX
2. Segment automatically by sentiment
3. Deliver personalized lead magnets
4. Trigger email sequences
5. Track conversions end-to-end

**LimitlessBrain — Where Every Vision Evolves Into Value.**
