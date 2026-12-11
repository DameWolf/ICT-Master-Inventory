# ICT Hardware Inventory System - User Manual

## 1. Introduction

This system helps ICT teams manage hardware records, monitor inventory health, and support maintenance operations in one web interface.

## 2. Getting Started

### Accessing the App
1. Open the deployed web URL or local app address.
2. Wait for the dashboard to finish loading.
3. Confirm the top bar shows live/synced inventory state.

### Editing Access
- Inventory add, edit, and delete actions are currently enabled without admin login.
- If your deployment re-enables auth in code, protected actions will require sign-in.

## 3. Dashboard Usage

### Summary and Filters (Top Section)
Use the filter controls to narrow records by:
- Search keyword
- Campus
- Department/Office
- Office Type
- User Type
- Status
- Category
- Device Type
- Assigned User
- Dynamic detail field and value

Select Reset Filters to clear all criteria.

### Summary Cards
After filtering, review:
- Matched Reports
- Total Inventory
- Coverage percentage
- Live record context from Google Sheets source data

### Summary Lists
The dashboard also shows filtered:
- Status summary
- Campus summary
- Category summary

### Charts
Use chart panels to monitor high-level trends and distribution.

## 4. Inventory Management

### Browsing Records
1. Open inventory table/list views.
2. Scroll or search for asset entries.
3. Use status and campus filters to narrow results.

### Viewing Details
1. Select an item.
2. Review device details in the item detail panel.

### Adding or Editing Items (Authorized Users)
1. Open add/edit modal.
2. Fill required fields.
3. Save changes.

Note:
- The app loads from live Google Sheets data and applies browser-local overrides for adds/edits/deletes.
- Use the Sync button to refresh from the current sheet state.

## 5. Service and Preventive Maintenance Features

Depending on enabled modules:
- Create service requests
- Track service request lifecycle (New, Open, Assigned, In Progress, Waiting for Parts, Resolved, Closed, Cancelled)
- Track maintenance checklists
- Export supporting PM data where available

## 6. AI Assistant and Voice (If Configured)

### AI Chat
1. Open AI assistant panel.
2. Enter your prompt.
3. Review generated response.

### Voice Controls
- Start speaking to use voice input (if enabled).
- Use stop to end current playback.
- Use pause/resume for speech playback control.

## 7. Common Issues and Fixes

Login failed:
- If auth is enabled in your deployment, verify your configured login credentials and auth settings.

No AI response:
- Check configured AI provider and API key in environment settings.
- Verify provider quota/billing and service availability.

Data not updating:
- Refresh the page.
- Select Sync in the top bar.
- Confirm network access to the Google Sheet/API proxy.

## 8. Best Practices

- Use consistent naming for asset tags and departments.
- Review dashboard summaries regularly.
- Limit edit access to authorized ICT staff.
- Keep credentials and API keys secure.
