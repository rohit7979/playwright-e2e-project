# Bug Reports

Here are 3 realistic bugs simulating what could be found during manual or automated testing of the target website.

## Bug 001: Missing Input Validation on Password Field during Signup
**Severity:** High
**Priority:** High

**Steps to Reproduce:**
1. Navigate to the Signup Page (`/customer/account/create/`).
2. Fill in all required fields (First Name, Last Name, Email).
3. Enter a 1-character password (e.g., `1`) in the Password field.
4. Enter `1` in the Confirm Password field.
5. Click on the "Create an Account" button.

**Expected Result:**
The system should enforce a strong password policy (e.g., minimum 8 characters, alphanumeric + symbols) and display a validation error message under the password field either immediately or upon form submission.

**Actual Result:**
The system accepts the 1-character password and submits the form, leading to successful registration, which is a major security vulnerability.

---

## Bug 002: Dashboard Sidebar Disappears on Mobile Viewport
**Severity:** Medium
**Priority:** Medium

**Steps to Reproduce:**
1. Login to the application with valid credentials.
2. Navigate to the Dashboard (My Account page).
3. Resize the browser window to mobile dimensions (e.g., 375x667).
4. Attempt to access the "Address Book" link from the sidebar menu.

**Expected Result:**
The sidebar should either collapse into an intuitive hamburger menu or be accessible via a distinct toggle button prominently displayed, allowing users to navigate through dashboard sections.

**Actual Result:**
The sidebar entirely disappears on mobile viewports with no toggle button available, preventing mobile users from accessing "Address Book" or any other secondary profile configurations.

---

## Bug 003: Success Message Banner stacks indefinitely after frequent Registration attempts
**Severity:** Low
**Priority:** Low

**Steps to Reproduce:**
1. Navigate to the Signup page and complete registration successfully.
2. Observe the "Thank you for registering" success banner at the top of the dashboard.
3. Rapidly perform multiple actions that trigger alerts without clearing them.
4. Wait for a minute.

**Expected Result:**
The UI success banner should automatically fade out and dismiss after a few seconds (e.g., 5-10s) to keep the viewport clean.

**Actual Result:**
The success banner never dismisses automatically and stacks heavily with other alerts, permanently taking up screen real estate until the user manually clicks the 'X' button to dismiss it.
