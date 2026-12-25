import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";
Object.assign(global, { TextEncoder, TextDecoder });

// Keep mocked delivery tests independent of local EmailJS settings.
Object.assign(process.env, {
  REACT_APP_EMAILJS_SERVICE_ID: "test-service",
  REACT_APP_EMAILJS_TEMPLATE_ID: "test-template",
  REACT_APP_EMAILJS_PUBLIC_KEY: "test-public-key",
  REACT_APP_CONTACT_EMAIL: "portfolio@example.com",
});
