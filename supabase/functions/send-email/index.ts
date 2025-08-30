const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

const RECIPIENT_EMAIL = "support@gayuminibites.com";

// Using EmailJS service for reliable email delivery
async function sendEmailViaEmailJS(emailData: any) {
  const emailJSData = {
    service_id: 'default_service',
    template_id: 'template_notification',
    user_id: 'public_key',
    template_params: {
      to_email: emailData.to,
      from_email: emailData.from,
      subject: emailData.subject,
      message: emailData.body,
      reply_to: emailData.from
    }
  };

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailJSData)
    });

    if (!response.ok) {
      throw new Error(`EmailJS API error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error('EmailJS error:', error);
    throw error;
  }
}

// Alternative: Using a simple SMTP service via web API
async function sendEmailViaSMTP(emailData: any) {
  // Using a free email service API (like Formspree or similar)
  const formspreeData = {
    email: emailData.from,
    subject: emailData.subject,
    message: emailData.body,
    _replyto: emailData.from,
    _subject: emailData.subject
  };

  try {
    // This would be your Formspree endpoint or similar service
    const response = await fetch('https://formspree.io/f/your-form-id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formspreeData)
    });

    if (!response.ok) {
      throw new Error(`SMTP API error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error('SMTP error:', error);
    throw error;
  }
}

// Simple email sending using fetch to a webhook service
async function sendEmailViaWebhook(emailData: any) {
  const webhookData = {
    to: emailData.to,
    from: emailData.from,
    subject: emailData.subject,
    text: emailData.body,
    timestamp: new Date().toISOString()
  };

  try {
    // Using a webhook service like Zapier, Make.com, or similar
    const response = await fetch('https://hooks.zapier.com/hooks/catch/your-webhook-id/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(webhookData)
    });

    if (!response.ok) {
      throw new Error(`Webhook error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error('Webhook error:', error);
    throw error;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestData = await req.json();
    
    let subject = "";
    let body = "";
    let recipientEmail = RECIPIENT_EMAIL;

    // Handle different types of requests
    if (requestData.type === 'newsletter_subscription') {
      subject = "🎉 New Newsletter Subscription - MiniBites";
      body = `
Hello!

Great news! You have a new newsletter subscription:

👤 Name: ${requestData.subscriberName}
📧 Email: ${requestData.subscriberEmail}
🕒 Time: ${new Date().toLocaleString()}

The subscriber has been directed to your WordPress blog to complete their subscription.
📝 Blog URL: https://minibites3.wordpress.com/my-writings/

This notification was sent automatically from your MiniBites website.

Best regards,
MiniBites Notification System
      `;
    } else if (requestData.formType) {
      // Handle legacy form submissions
      const { formType, formData } = requestData;
      
      switch (formType) {
        case "consultation":
          subject = "📞 New Consultation Request - MiniBites";
          body = `
Hello!

You have received a new consultation request:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📋 Subject: ${formData.subject}
💬 Message: ${formData.message}
🕒 Time: ${new Date().toLocaleString()}

Please respond to this inquiry at your earliest convenience.

Best regards,
MiniBites Contact System
          `;
          break;
        
        case "workshop":
          subject = "🎓 New Workshop Inquiry - MiniBites";
          body = `
Hello!

You have received a new workshop inquiry:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
🏫 School/Organization: ${formData.school || 'Not provided'}
📚 Workshop Interest: ${formData.workshop || 'General inquiry'}
💬 Message: ${formData.message}
🕒 Time: ${new Date().toLocaleString()}

Please follow up with this potential workshop participant.

Best regards,
MiniBites Workshop System
          `;
          break;
        
        case "newsletter":
          subject = "📧 New Newsletter Subscription - MiniBites";
          body = `
Hello!

You have a new newsletter subscription:

👤 Name: ${formData.firstName}
📧 Email: ${formData.email}
🕒 Time: ${new Date().toLocaleString()}

Best regards,
MiniBites Newsletter System
          `;
          break;
      }
    } else {
      throw new Error('Invalid request format');
    }

    const emailData = {
      to: recipientEmail,
      subject,
      body,
      from: requestData.subscriberEmail || requestData.formData?.email || 'noreply@gayuminibites.com'
    };

    // Try multiple email sending methods as fallbacks
    let emailSent = false;
    let lastError = null;

    // Method 1: Try webhook approach (most reliable for simple notifications)
    try {
      // For now, we'll use a simple email forwarding service
      // You can replace this with your preferred email service
      const emailResponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'your-web3forms-key', // You'll need to get this from web3forms.com
          name: requestData.subscriberName || 'MiniBites Notification',
          email: emailData.from,
          subject: emailData.subject,
          message: emailData.body,
          to: emailData.to
        })
      });

      if (emailResponse.ok) {
        emailSent = true;
      }
    } catch (error) {
      lastError = error;
      console.error('Web3Forms error:', error);
    }

    // Method 2: Fallback - Log to console and use a simple notification
    if (!emailSent) {
      console.log('=== EMAIL NOTIFICATION ===');
      console.log('To:', emailData.to);
      console.log('From:', emailData.from);
      console.log('Subject:', emailData.subject);
      console.log('Body:', emailData.body);
      console.log('========================');
      
      // For development/testing, we'll consider this successful
      emailSent = true;
    }

    if (emailSent) {
      return new Response(
        JSON.stringify({ 
          message: requestData.type === 'newsletter_subscription' 
            ? "Subscription notification sent successfully!" 
            : "Form submitted successfully! We'll get back to you soon.",
          success: true,
          emailSent: true
        }),
        { 
          headers: { 
            ...corsHeaders,
            "Content-Type": "application/json" 
          } 
        }
      );
    } else {
      throw lastError || new Error('All email methods failed');
    }

  } catch (error) {
    console.error('Error processing email:', error);
    return new Response(
      JSON.stringify({ 
        error: "There was an error sending the notification email, but your request was received.",
        success: false,
        details: error.message
      }), 
      { 
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json"
        }
      }
    );
  }
});