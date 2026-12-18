"use server";

const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;

export async function submitUserQuery(prevState, formData) {
  const payload = {
    full_name: formData.get("full_name") || "",
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    subject: formData.get("subject") || "General Query",
    message: formData.get("message"),
  };

  if (!payload.email || !payload.message) {
    return {
      success: false,
      message: "Please fill out all required fields (Email and Message).",
    };
  }

  // Mock mode
  if (!DRF_BASE_URL) {
    return {
      success: false,
      message: "Sorry, We could not send your message, there is something wrong with the server. Please try again later.",
    };
  }

  try {
    const res = await fetch(`${DRF_BASE_URL}/api/contact/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message:
          data.email?.[0] ||
          data.message?.[0] ||
          data.detail ||
          "Failed to submit your message.",
      };
    }

    return {
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    };
  } catch {
    return {
      success: false,
      message: "Network error occurred while sending your message.",
    };
  }
}

export async function submitBookRequest(prevState, formData) {
 
  
  const payload = {
    full_name: formData.get("full_name") || "",
    email: formData.get("email") || "",
    phone: formData.get("phone") || "",
  };

  if (!payload.full_name || !payload.email || !payload.phone) {
    return {
      success: false,
      message: "Please fill out all required fields (Name, Email, and Phone).",
    };
  }

  if (!DRF_BASE_URL) {
    return {
      success: false,
      message: "Sorry, the server is currently unreachable. Please try again later.",
    };
  }

  try {
    const res = await fetch(`${DRF_BASE_URL}/api/getbook/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    // 201 Created (Success)
    if (res.status === 201 || res.ok) {
      return {
        success: true,
        message: data.message || "Your free book link has been sent to your email.",
      };
    }

    // 400 Bad Request or 503 Service Unavailable
    return {
      success: false,
      message:
        data.phone?.[0] ||
        data.email?.[0] ||
        data.full_name?.[0] ||
        data.detail ||
        "Failed to submit your request. Please check your details and try again.",
    };
  } catch {
    return {
      success: false,
      message: "A network error occurred. Please try again later.",
    };
  }
}