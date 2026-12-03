# ICT Hardware Inventory System - Technical Documentation

## 1. System Overview

The ICT Hardware Inventory System is a web-based application for tracking hardware assets, monitoring inventory status, generating dashboard insights, and managing maintenance/service-related workflows.

Primary goals:
- Centralize inventory records
- Support operational reporting through filters and dashboard summaries
- Keep inventory views synchronized with live Google Sheets data
- Provide AI-assisted interactions and voice features where configured

## 2. Technology Stack

Frontend:
- React (component-based UI)
- Vite (development server and production bundling)
- CSS modules/files per feature component

Visualization and Utilities:
- Recharts for dashboard charts
- html2canvas for image/export workflows

Backend/Data Integrations:
- Google Sheets CSV export as primary inventory source
- Optional API proxy endpoint: `/api/sheet-csv`
- Optional Google Apps Script for sheet write-back endpoint configuration
- Optional Supabase integration for service request persistence

AI/Voice Integrations:
- Multi-provider AI support via environment configuration
- Browser speech APIs and optional ElevenLabs TTS

## 3. High-Level Architecture

Application layout:
- src/main.jsx: app entry point
- src/App.jsx: root-level orchestration
- src/components/: feature UI modules
- src/hooks/: reusable business and integration logic
- src/lib/: external service clients (for example Supabase)
- src/config/: non-secret defaults and runtime options
- src/utils/: data transformation/export helpers

Design approach:
- UI components focus on rendering and interaction
- hooks encapsulate stateful logic and API coordination
- config resolves environment-driven behavior

## 4. Key Functional Modules

Dashboard:
- KPI cards for inventory visibility
- Chart views for status/campus/category analysis
- Advanced filter and summary panel at top of dashboard

Inventory Management:
- Table-driven asset browsing
- Asset detail drawer and item edit/create modal flows

Authentication:
- App-level auth gate is currently disabled (`ADMIN_LOGIN_DISABLED = true`)
- Inventory add/edit/delete actions are currently available without login
- Supabase remains optional for service request table persistence where configured

AI Assistant:
- Chat UI for assistant workflows
- Provider selection and key usage from environment variables
- Error classification for auth, quota, and provider availability

Voice Features:
- Voice input/output controls
- Stop, pause, and resume behavior for speech playback

## 5. Data Model Notes

Inventory objects typically include:
- id
- sheetTab
- sheetRow
- category
- deviceType or name
- status
- campus
- department
- officeType
- userType
- assignedUser
- assetTag
- brand
- model
- yearPurchased
- detail fields (dynamic metadata)

The dashboard filter engine supports both fixed fields and dynamic detail key/value filtering.

Current live source structure:
- Primary source: Google Sheet with 13 tabs
- 12 official hardware categories plus one supplemental tab: `BYOD / Personal`
- Category-specific parsers map each tab's CSV column layout into a normalized item object

Current live snapshot (checked December 3, 2026):
- Total loaded records: 4,038
- Status distribution:
	- Functional: 3,709
	- For Replacement: 122
	- Defective: 105
	- For Upgrade: 90
	- Unused/Returned: 11
	- For Repair: 1
- Campus distribution:
	- Main: 2,802
	- RNP: 648
	- Paseo: 588
- Category distribution (non-zero categories):
	- Input Devices: 1,361
	- Output Devices: 1,035
	- Computing Devices: 691
	- Other ICT Hardware: 559
	- Networking Equipment: 367
	- Communication Devices: 16
	- Specialized Devices: 9
- Note: `BYOD / Personal` tab returned HTTP 400 during this snapshot and did not contribute records.

Local override behavior:
- Fresh inventory is pulled from Google Sheets on load and on manual sync
- Browser-local overrides are layered on top of sheet data:
	- `ict_local_edits` for item updates
	- `ict_local_adds` for locally added records
	- `ict_local_deletes` for hidden/deleted records
- Overrides are local to the current browser profile unless external write-back is configured

## 6. Configuration

Environment variables are used for all sensitive keys.

Typical variables include:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY
- VITE_AI_PROVIDER
- VITE_OPENAI_API_KEY
- VITE_GEMINI_API_KEY
- VITE_OPENROUTER_API_KEY
- VITE_ANTHROPIC_API_KEY
- VITE_ELEVENLABS_API_KEY
- VITE_OPENROUTER_MODEL (optional)
- VITE_ANTHROPIC_MODEL (optional)

Security note:
- No production secrets should be committed to source control.
- Use local env files and hosting provider secret management.

## 7. Build and Deployment

Local development:
1. Install dependencies
2. Configure environment variables
3. Start development server (`npm run dev`)

Production build:
1. Run build command (`npm run build`)
2. Verify generated dist output
3. Deploy to hosting platform (for example Vercel)

## 8. Error Handling Strategy

Implemented error handling patterns include:
- Graceful UI messages for failed requests
- Provider-specific auth/quota/capacity error classification
- Input validation and disabled states during async operations

## 9. Testing and Validation Checklist

Recommended validation before release:
- Dashboard data renders with and without filters
- Google Sheets fetch succeeds using API proxy and direct fallback
- Sync button refreshes inventory and updates last-synced indicator
- Local add/edit/delete overrides persist across page reloads
- Inventory add/edit flows persist correctly
- AI chat handles successful and failed provider calls
- Voice controls start/stop/pause/resume correctly
- Production build passes without compilation errors

## 10. Maintenance Recommendations

- Keep AI provider fallbacks current with active model IDs
- Monitor quota limits and billing state for AI providers
- Review Supabase auth rules and role permissions regularly
- Add automated UI and integration tests over time
