
# Password Recovery Feature - README

## Overview

This feature adds **password recovery** capability to the fullstack-auth project (phase 4).  
Users can request a password reset by verifying their **username** and **email** (without email sending or OTP).  
If the provided data matches the stored records, the user will be allowed to set a new password securely.

---

## Important Notes & Security Considerations

- **Verification by username + email only is insecure by design.**  
  Anyone knowing both can reset the password without proof of ownership (like email confirmation or OTP).
- This implementation adds a **reset token with expiration** stored in the database to reduce some risk.
- In a production environment, it is **strongly recommended** to add email/OTP verification to ensure user identity.
- The current solution is intended as a **basic foundation** for password recovery and can be improved later.

---

## Architecture Changes

### Backend (Spring Boot)

- Added new REST API endpoints:
    - `POST /auth/password-recovery/request`  
      Accepts username + email, verifies user, generates a temporary reset token, saves it with expiration, and returns the token in the response.
    - `POST /auth/password-recovery/confirm`  
      Accepts reset token + new password, validates token, updates user's password (hashed), and invalidates the token.

- Database:
    - New table `password_reset_tokens` to store:
        - `id`, `user_id`, `token`, `expiry_date`
    - This allows managing token validity and expiration securely.

- User entity remains unchanged.

- Password hashing is handled by Spring Security's standard password encoder.

### Frontend (Next.js)

- Added two new pages/components:
    - **Password Recovery Request Form:**  
      Collects username and email, sends to backend to receive reset token.
    - **Password Reset Form:**  
      Takes token (from response or user input) and new password, sends to backend to update password.

- Proper client-side validation is applied for inputs.

- API calls use fetch or axios with appropriate error handling.

---

## Repository Links

- **Backend Repository:**  
  [fullstack-auth-phase4-backend-spring-jwt-password-recovery-project](https://github.com/miladrostami-devjava/fullstack-auth-phase4-backend-spring-jwt-password-recovery-project)

- **Frontend Repository:**  
  [fullstack-auth-phase4-frontend-nextjs-password-recovery-project](https://github.com/miladrostami-devjava/fullstack-auth-phase4-frontend-nextjs-password-recovery-project)



----

## How to Use

### 1. Request Password Recovery

- User enters **username** and **email** on the recovery form.
- Frontend sends these to backend `/auth/password-recovery/request`.
- Backend checks user existence and email match.
- If valid, backend creates a reset token with expiry and returns it.
- Frontend shows a form to enter the new password (and optionally auto-fills token).

### 2. Confirm Password Reset

- User enters new password and provides the reset token.
- Frontend sends token + new password to `/auth/password-recovery/confirm`.
- Backend verifies token validity and expiry.
- If valid, backend hashes the new password and updates user's password.
- Token is invalidated to prevent reuse.
- User is notified of success and can log in with the new password.

---

## Limitations & Next Steps

- No email or OTP verification implemented yet.
- Reset token is returned in API response; in a real app this should be sent via email.
- Rate limiting or CAPTCHA should be added to prevent brute-force attacks on the recovery endpoint.
- UI/UX can be improved for better user guidance.
- Consider integrating an email service to send reset links securely.

---

## Summary

This feature is a foundational password recovery implementation focusing on:

- Verification by username and email only (no email/OTP).
- Using reset tokens with expiry stored in DB for security.
- Integration with Spring Security for password hashing.
- Full frontend-backend communication and validation.

It provides a basis to expand password recovery in a secure, user-friendly way in future phases.

---

## Contact / Support

For questions or help integrating this feature, please open an issue or contact the maintainer.

---

*Thank you for using the fullstack-auth project!*
