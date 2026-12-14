## [0.3.3] - 2026-12-14

### 🐛 Bug Fixes

- Portal mobile action menu sheet out of animated rows
## [0.3.2] - 2026-12-14

### 🚀 Features

- Add AI_REASONING_EFFORT passthrough for openai-compatible

### 🐛 Bug Fixes

- Add AI_STRUCTURED_OUTPUTS opt-in for openai-compatible

### ⚙️ Miscellaneous Tasks

- Prepare release v0.3.2
## [0.3.1] - 2026-12-14

### 📚 Documentation

- Point readme badges at this fork

### ⚙️ Miscellaneous Tasks

- Keep latest tag for releases only
- Prepare release v0.3.1
## [0.3.0] - 2026-12-14

### 🚀 Features

- Add checklist fields to UserPreferences
- Add markAiAsked helper for onboarding checklist
- Mark ai_asked_at on first AI stream success
- Add checklistSteps module with predicates
- Add useHasAnyPhoto hook
- Add useChecklist hook
- Add ChecklistItem component
- Add DashboardChecklist component
- Add ThinLocationGate replacing modal welcome step
- Add useThinGate hook
- Mount DashboardChecklist with showChecklist toggle
- Mark print_visited_at on PrintPage mount
- Refresh preferences after first AI ask
- Default AI_DETERMINISTIC_MATCH to true
- Add matchDisplay helpers for ai answer rendering
- Add BinDisclosurePill component
- Collapse Ask AI matched items by default with per-bin disclosure
- Collapse Ask AI matched items by default
- Add legal version constants for cloud consent flow
- Add MARKETING_OPT_IN_VISIBLE config flag
- Add user_consents table and consent columns to schema
- Add 0013_user_consent migration with backfill
- Add recordConsent helper for ToS + Privacy audit trail
- Add requireCurrentConsent middleware for cloud mutation gating
- Surface tos/privacy versions and marketing flag on auth status
- Include consent fields in /api/auth/me response
- Gate cloud register on ToS + Privacy acceptance
- Add POST /api/auth/complete-consent endpoint
- Mount requireCurrentConsent on /api (skip /api/auth)
- Extend User and AuthStatusConfig with consent fields
- Add ConsentRequiredError thrown from apiFetch on 403 CONSENT_REQUIRED
- Add CompleteSignupPage for OAuth + re-acceptance
- Redirect stale-consent users to /auth/complete-signup
- Clickwrap consent checkbox on cloud RegisterPage
- Derive legal effective date from auth status tosVersion
- Add fixedSize prop to BinPreviewCard for stable appearance preview
- Add CreateFabContext for FAB suppression signals
- Add CreateFab visibility logic for mobile create button
- Open and close speed dial menu on CreateFab tap
- Navigate to bin-create modal and capture page from CreateFab
- Mount CreateFab and provide suppression signals from AppLayout
- Add generic OIDC login for any spec-compliant provider
- Restrict location invites to app-wide admins

### 🐛 Bug Fixes

- Enforce visibility on planner tag context and sanitize tags
- Planner prompt prefix, confirmation routing, and plan validation
- Matcher correctness for punctuation, plurals, and pre-filter limits
- Use inline-flow dismiss button in DashboardChecklist
- Drop dead useHasAnyPhoto and gate ask-ai on user toggle only
- Enforce 44px BinDisclosurePill hit target and document onToggle contract
- Name BinItemGroup items section so it announces as a region landmark
- Keep collapsed AI items out of tab order and cover mixed-mode rendering
- Upgrade deps to clear Trivy HIGH CVE blocking cloud image build
- Replace broken README hero image with absolute CDN URL
- Strip AI-echoed item suffixes and tighten query relevance prompt
- Focus the New bin pill on open and stagger speed-dial pill animations
- Import animations.css directly and use guardedNavigate in CreateFab
- Portal the area action menu to escape card stacking contexts
- Update BinDetailActivitySection test mock names for first-name-only display
- Update aiContextComplete test for disabled relevance pre-filter
- Resolve npm audit critical/high findings via patch/minor bumps
- Update BinDetailActivitySection test mock names for first-name-only display
- Update aiContextComplete test for disabled relevance pre-filter
- Resolve npm audit critical/high findings via patch/minor bumps
- *(mcp)* Format items with a quantity in export_location_json
- *(mcp)* Accept bin short codes in bin tools
- Make AI structured outputs compatible with OpenAI
- Raise provider connection test output token limit
- Always show package.json version in the app
- Resolve critical npm audit advisories

### 🚜 Refactor

- Drop dated comment from UserPreferences
- Mount ThinLocationGate for production onboarding
- Strip production branches from OnboardingOverlay
- Simplify checklist after review
- Clarify matchDisplay countLabel intent and pin parser fallback test
- Add trailing slot and interactive split mode to BinGroupHeader
- Align BinItemGroup with shared Disclosure patterns
- Simplify consent flow per code review
- Simplify CreateFab — reuse onboardFadeInUp, extract pill map, apply focusRing

### 🧪 Testing

- Cover GET /api/photos location_id path
- Cover trashed styling when BinGroupHeader is interactive
- Mock useAuthStatusConfig in AuthGuard tests after T17 redirect rule
- Cover CreateFab closed-state rendering and terminology
- *(server)* Run the server suite in ~35s instead of ~10 min
- Make oversize attachment test deterministic

### ⚙️ Miscellaneous Tasks

- Ignore playwright-mcp and smoke screenshots, remove stale plan/spec docs
- Shorten activity user names and tag edge docker builds
- Add version-bump release script
- Add commitlint and gitleaks git hooks
- Prepare release v0.3.0
- Replace upstream docker publish workflow
## [0.2.9] - 2026-05-06

### 🚀 Features

- Ungate reorganize for Plus users, simplify isGated and usage queries
- Add subscribePlanUrl field to PlanInfo type
- Rewrite SubscriptionSection with unified plan + usage grid
- Change subscription usage grid from 2 to 3 columns
- Use 3-top 2-bottom usage grid layout
- Color usage tile backgrounds for over-limit and exhausted states
- Widen bin detail container to max-w-5xl
- Two-column grid for bin view mode on desktop
- Two-column grid for bin edit mode on desktop
- Update bin detail skeleton for two-column layout
- Move notes card to right column in bin detail layout
- Add useAutoSaveBin hook for per-field auto-save
- Add EditableText inline-editable component
- Add unified BinDetailContent component
- Add parent_tag column to tag_colors schema and types
- Extend tag-colors API to handle parent_tag
- Extend tags API with parent_tag in GET, cascade on rename/delete
- Expand parent tags to include children in bin filter queries
- Extend useTagColors and context to expose tagParents map
- Add parent dropdown to CreateTagDialog
- Inline tree layout for TagTableView with collapse/expand
- Group tags by parent in TagInput dropdown
- Add Set Parent dialog and delete cascade toast to TagsPage
- Add standalone Create Tag dialog and refine tag UI
- Replace inline area creation with dialog and align AreaPicker UX with TagInput
- Add last_active_at column to users table
- Debounced last_active_at update in auth middleware
- Enrich admin user list and detail with usage metrics
- Add per-plan breakdown metrics endpoint
- Add admin column visibility hook, menu, and extended types
- Add per-plan breakdown card to admin metrics
- Add usage metrics and limit bars to admin user detail
- Add toggleable usage columns to admin users table
- Add user_ai_task_overrides table for per-group model routing
- Add per-task-group AI env var parsing with cascade support
- Add task routing resolution logic with 4-layer cascade
- Add task override CRUD endpoints and extend settings response
- Route AI handlers through per-group task config resolution
- Add AiTaskGroup and AiTaskOverride types
- Add saveTaskOverride and deleteTaskOverride client functions
- Add Task Routing UI section with per-group provider+model selection
- Add intent classification, context budgeting, and reorganize retry loop
- Add global admin panel with security, overrides, system controls, and audit log
- Add EE hook registry for decoupling core from cloud modules
- Wire EE entry point into start.ts with conditional loading
- Add __EE__ build constant and conditional cloud UI imports
- Add BUILD_EDITION arg to Dockerfile for cloud/self-hosted builds
- Dual Docker builds — self-hosted (default) and cloud edition
- Individual custom field columns in table view and admin security enhancements
- Add inactivity warning email types to registry
- Add inactivity warning email templates
- Add inactivity warning email fire functions
- Add inactivity checker job with tests
- Register inactivity checker in EE jobs
- Add downgrade-to-free endpoint and fix audit log JSONB double-parse
- Add settings category metadata and filtering hook
- Add SettingsSection and SettingsRow layout primitives
- Add SettingsLayout with sidebar and mobile category list
- Add AccountSection for settings redesign
- Add PreferencesSection with theme, keyboard, and dashboard widgets
- Add PersonalizationSection with flat layout
- Add DataSection and AboutSection for settings redesign
- Add AiSection with flat layout, AI settings, and API keys
- Wire up nested settings routes and fix sidebar active state
- Combine profile page into account settings section
- Add back button to Activity and Trash pages pointing to settings/data
- Nest Activity and Trash pages inside settings layout
- Redesign subscription page with plan header and contextual sections
- Inject build version, extract SettingsPageHeader, fix plan URLs for lapsed users
- Bump demo onboarding to 5 steps for CTA
- Add self-host and cloud CTA to demo tour
- Add timed self-host/cloud CTA overlay after demo tour
- Add OAuth env vars to config
- Add user_oauth_links table, make password_hash nullable
- Add shared OAuth helper module with tests
- Add Google and Apple OAuth routes
- Add OAuth link/unlink routes, NO_PASSWORD handling, hasPassword in /me
- Add social login UI — buttons, OAuth return, connected accounts
- Add isSelfHosted prop to OnboardingActions interface
- Add CloudAiShowcaseStep with animated photo demo
- Show CloudAiShowcaseStep for cloud users in onboarding
- Add item_checkouts table schema and migration
- Add ItemCheckout types and CHECKOUTS event bus type
- Implement item checkout/return API endpoints
- Implement useCheckouts hook and mutation functions
- Add checkout/return UI to ItemList and bin detail
- Add ReturnItemDialog for confirming item returns
- Add checkouts dashboard page with routing and nav
- Add user_id, from, to filters to activity API
- Extend activity hook with user/date filters
- Add action badge labels and structured item diffs
- Add ActivityRowDetail component for expandable diffs
- Add ActivityFilterBar with search, user, date filters
- Restructure activity table with action column and expandable rows
- Wire activity page with filter bar and client-side search
- Redesign bin create dialog with AI photo analysis and progressive disclosure
- Add checked-out item stat card to dashboard
- Add AI progress bar to review, detail, and quick-add pages
- Add AI progress bar, animations, and reanalyze to bin create form
- Add label copies feature to print page
- Add progress bar and completion flash to bulk add review
- Add item checkout/return to AI commands, MCP, batch, and return-to-different-bin dialog
- Add Migration interface for versioned migrations
- Add migration runner with bootstrap logic for SQLite and PostgreSQL
- Extract legacy inline migrations into 0001_legacy migration
- Add migration registry
- Add schema_migrations table to schema files
- Add input validation, Trivy CI scanning, and UI accessibility improvements
- Rewrite server auth and OAuth for email-based identity
- Switch all server routes and seed data to email
- Update client UI for email-based identity
- Add share link expiration and harden shared bin responses
- Harden privacy policy, terms of service, and export access
- Revise plan tier limits and unlock AI for free users
- Publish selfhosted Docker image to Docker Hub alongside GHCR
- Add audio dictation with whisper/gemini transcription
- Thread conversation history through ask/command/query streams
- Add useConversation hook with ask, execute, cancel, and retry
- Rewrite CommandInput as chat thread and composer with turn components
- Add full-page AskPage route for mobile ask-ai
- Add audio transcription backend with Whisper and Gemini support
- Add audioRecorder utility and useDictation hook
- Add DictationButton component
- Wire up dictation in bin pages
- Add TranscriptionMicButton and wire up in Ask AI dialog
- Add bin_usage_days table and recording helpers
- Add bin usage API endpoints
- Auto-record bin usage and add last_used sort / unused_since filter
- Add client hooks and utilities for bin usage
- Add usage heatmap components
- Integrate usage tracking into bin detail, dashboard, list, and preferences
- Reshape bin detail into hero+rail+tabs layout
- Replace ItemList collapse pattern with pagination
- Move items-per-page picker from ItemList to Settings
- Opt-in bin attachments feature and stronger AI prompt hardening
- Add attachments tier to plan gating
- Gate attachment uploads behind Pro plan
- Show UpgradePrompt for attachments on non-Pro plans
- Add BinDetailActivitySection with per-bin activity log
- Merge scalar + tag field changes across activity updates
- Merge items_renamed chains and item quantities across updates
- Merge any bin update within window with cancelReverts helper
- Add getChangedFieldLabels helper for activity row chips
- RenderChangeDiff supports items_renamed array shape
- Render changed-field chips on activity update rows
- Extend ItemListOptions with header/content/layout fields
- Make CopiesStepper icon configurable
- Group item list options into header/content/layout subsections
- Add itemSheetQr generator facade
- Thread areas and qrStyle into itemSheetProps
- Rich header, bin notes, write-in notes column, zebra, blank rows
- Print preview polish
- Add data-tour anchor on dashboard page wrapper
- Add data-tour anchor on AI photo attachment button
- Add data-tour anchor on bin detail tab bar
- Update tour steps for dashboard-first flow and new features
- Add data-tour anchor on voice input button
- Add CSRF protection and harden login against account enumeration
- Add enriched query match resolution for ask-ai
- Render ask-ai matches as grouped item list
- Wire per-item actions with dropdown menu
- Multi-select items with bulk checkout/remove
- Mobile action sheet and restore for trashed items
- Add set_item_quantity command action
- Add useBulkGroupAdd reducer and step model
- Add PhotoGroupingGrid with join/split gap controls
- Add GroupReviewStep with AI flow and form fields
- Rewrite PhotoBulkAdd as group-first three-step shell
- Add drag-to-move photos between groups and polish review flow
- Extend capturedPhotos store with groups and return target
- UseCaptureGrouping stamps groupId on captured photos
- CapturePageBulkGroup — camera UI for grouped capture
- Forward captured groups from capture into PhotoBulkAdd
- AI tag suggestion across settings, API, and UI
- Reorganize tags mode with source-oriented preview, apply plan, and printable move list
- Reorganize polish — kept-bin previews, per-bin tag removals, prompt discipline, and copy fixes
- Resize and compress images to 1024px WebP before AI analysis
- Switch AI context to bin short codes and add reorganize bin limits per plan
- Coalesce rapid item deletes into one updating undo toast
- Enable attachments by default and gate API key listing behind pro plan
- Add shopping list API
- Add shopping list page and client integration
- Refactor shopping list UI to match item and tag table layout
- Add generic bulk selection, action bar, and update dialog primitives
- Bulk operations for items
- Bulk operations for tags
- Bulk operations for checkouts
- BinCreateForm seeds photos from initialPhotos prop
- BinCreateDialog forwards initialPhotos to form
- BinListPage seeds create dialog with captured photos
- DashboardPage seeds create dialog with captured photos
- Add photo capture guidance with tips, help sheet, and coachmark
- Add TourLauncher component
- Add highlights tour definition
- Harden webhook delivery, subscriptions, and rate limiting
- Harden admin seed with recovery paths and per-env controls
- Let bin creators delete their own bins
- Add 'locking' mode to computeAnalyzeLabel
- Add phase prop to PhotoScanFrame for lock confirmation
- Add 300ms lock confirmation beat to fresh analyze flow
- Flush lock confirmation timer on unmount and navigation
- Extend lock confirmation hold to 600ms for visibility
- Square thumbnail and progress completion for lock beat
- Wire flow progress indicator at top of PhotoBulkAdd
- Cap scan area at 384px so the photo reads as a comfortable square
- Split review-step layout — thumbnail beside title and Name field
- Overhaul review step — persistent 16:9 banner photo, portaled progress, AI undo badges, More options
- AI analyze progress, error variants, fill-state hook, and item entry refactor
- Add /new-bin route as canonical photo-to-bin entry
- BinCreateForm renders PhotoBulkAdd when initialGroups has multiple groups
- Wire NewBinPage submit and wizard-complete navigation
- Multi-file selection in PhotoUploadSection lifts to wizard mode
- Ask AI camera button deep-links to /new-bin
- Add lock confirmation beat with animated phase transitions to analyze flow
- Cap scan area at 384px and wire flow progress to PhotoBulkAdd
- Overhaul bulk-add review step — banner photo, AI progress, undo badges, and item entry refactor
- Replace try-again with retry band, add bulk-add hint and sticky review nav
- Drop AskPage route, unify dialog layout, and add single-bin bulk-add shortcut
- BuildUpgradeAction → POST to /auth/openbin (no URL token)
- Add planCatalog with price env vars
- Add GET /api/plans public catalog endpoint
- Add downgradeImpact pure logic for usage-vs-target warnings
- Add POST /api/plan/downgrade-impact
- Add migration 0007 for cancel_at_period_end + billing_period
- Extend subscription webhook with cancelAtPeriodEnd and billingPeriod
- Add POST /api/plan/downgrade with billing-service forwarding
- Add usePlanCatalog hook + extend PlanInfo with cancelAtPeriodEnd, billingPeriod
- Add UsageStrip with progress bars + hide rule
- Add StatusHeader for all subscription states
- Add PlanPicker, PlanCard, AnnualToggle with annual savings
- Add DowngradeImpactDialog with usage-aware warnings + confirm flow
- Rewrite SubscriptionSection orchestrator with all subcomponents wired
- Structured 503 for billing-not-configured downgrade path
- Add member-overage warning to downgrade impact preview
- Pipe trialPeriodDays from server config through PlanInfo to StatusHeader
- Rewrite SubscriptionSection with CurrentPlanCard and UsageRow
- Add dismissed_upgrade_prompts field to user preferences
- Add dismissKey prop to UpgradePrompt with X dismiss button
- Make attachments upgrade prompt dismissable in BinDetailFilesTab
- Make API keys upgrade prompt dismissable in AccountSection
- Respect dismissed upgrade prompts in files tab and API keys section
- Relocate LocationSwitcher to bottom user-context group
- Add deletion lifecycle schema fields
- Add deletion grace period and refund policy config
- Add EE hooks for subscription cancellation and customer cleanup
- Add accountDeletion orchestrator with soft-delete and recovery
- Route account delete through orchestrator, add recovery endpoint, block re-registration during grace
- Route admin user delete through orchestrator with recovery endpoint
- Harden AI streaming endpoints against cost-amplification abuse
- Add billing client and wire into EE hooks
- Log subscription_orphans for deleted users; skip lifecycle emails during grace
- Add deletion lifecycle fields and recoverAccount to auth client
- Multi-step account deletion dialog with subscription handling
- Account recovery dialog on login attempt
- Add deletion lifecycle emails (requested, recovered, completed)
- Block account deletion when sole admin of a shared location
- Surface deletion-pending status and recover button in admin UI
- Add data export button to delete account dialog
- Add /api/v1/users/:userId/exists endpoint for billing reconciliation
- Add countNonViewerMembers helper for plan-slot accounting
- Skip member cap when joining as viewer
- Enforce member cap on viewer-to-member promotion
- Add requireLocationMemberOrAbove middleware
- Track viewer counts separately in UserUsage
- Surface viewerCounts in PlanUsage client type
- Expose viewer_count on Location and invite-preview responses
- Display viewer count alongside member count in UI
- Harden AI streaming endpoints against cost-amplification abuse
- Add deletion lifecycle schema (migration 0008-0010 + DDL)
- Add deletion config, EE hook surface, structured ConflictError
- Account deletion orchestrator with soft-delete, recovery, and guards
- Route deletion through orchestrator (auth, admin, inactivity) + system user bootstrap
- Cloud billing integration (client, orphan logging, reconciliation)
- Account deletion UI (delete dialog, recovery, admin surfaces, diagnostic)
- Deletion lifecycle emails (requested, recovered, completed)
- Admin diagnostic endpoint + E2E coverage for account deletion lifecycle
- Migration 0011 to clear legacy monthly billing_period rows
- Rename monthly billing cadence to quarterly across server
- Rename monthly billing cadence to quarterly across client
- Add weighted AI credits with per-class cost weights
- Restrict export and reduce AI credits for trial users
- Env-driven AI tuning + camelCase API canonicalization
- Surface projected AI credit cost on action buttons
- Add AI_DETERMINISTIC_MATCH feature flag
- Add inventoryMatch normalization helpers
- Add metadata intent classifier and content term extractor
- Add SQL-backed inventory matcher with literal and metadata paths
- Add deterministic query orchestrator with LLM output guard
- Add formatter-mode prompt and user message builder
- Gate inventory query path behind AI_DETERMINISTIC_MATCH
- Add QueryPlan schema and planner prompt
- Add query plan executor with metadata, content, and refusal kinds
- Route inventory query through LLM planner + executor

### 🐛 Bug Fixes

- Correct upgrade URL logic, add subscribePlanUrl for trial conversion
- Resolve server lint errors in CI
- Align server tests with recent plan gating and usage changes
- Exclude PostgreSQL integration tests from default vitest run
- Resolve biome lint issues in EditableText and useAutoSaveBin
- Accept hue-based color keys in bin validation
- Use bg-input background for EditableText editing state
- Always render input/textarea and TagInput for zero layout shift
- Use standard Textarea for notes to match other text inputs
- Sort imports in tagColors route
- Add missing 'structure' task key and populate env override values in settings response
- Guard dynamic ee/lifecycleEmails import against missing module
- Mount subscription routes in test via createApp opts
- Cast dateOf to text for PostgreSQL text column comparisons
- Allow auth routes through maintenance gate and add bulk print action
- Strip /api prefix from maintenance gate path checks and suppress rate limiter warnings
- Reduce QR code padding in print labels for larger printed codes
- Use boolean literal in inactivity checker for PostgreSQL compatibility
- Handle passively locked users in downgrade-to-free gate
- Show single Upgrade button for free plan users instead of Manage Subscription
- Update hash links to use new settings routes
- Add subscription route to settings for EE builds
- Polish settings components
- Restore headers on Activity and Trash pages within settings frame
- Add spacing between activity log filter and table
- Sliding indicator not rendering for empty string active key
- Ensure over-limit warnings show regardless of limit size
- Prevent unit mismatch in near-limit check and empty billing section
- Re-trigger auto-open AI dialog on route change after capture
- Use SameSite=None for OAuth cookies — Apple POST callback requires it
- Log OAuth state mismatch details for debugging
- Apple OAuth form parsing, deleted-user re-registration, OAuth account deletion
- Hide password section for OAuth-only users, add downgrade confirmation dialog
- IOS viewport positioning, custom fields disclosure, table icon badge, returning flag for upgrade URL
- Add missing mocks to ItemList tests for checkout feature
- Simplify checkout feature code
- Polish CheckoutsPage UI
- Unify checkbox and bin icon styles across components
- Close security vulnerabilities across authz, plan gates, and OAuth
- Clean up PhotoUploadSection shimmer and button styling
- Update planGate tests to match upgraded URL path and token parsing
- Use 204 for DELETE endpoints, add missing schema indexes, fix Trivy action version
- Upgrade trivy-action to v0.35.0
- Add limit-severities-for-sarif to Trivy cloud scan
- Remove exit-code gate from Trivy cloud scan
- Resolve all Trivy CRITICAL/HIGH vulnerabilities
- Remove boolean = integer comparison that crashes PostgreSQL
- Update OpenAPI spec and normalize email case
- Update reset-password script for email identity
- Harden backup import security with admin gates, scoped identity, logging, and rate limits
- Improve dictation reliability and error handling
- Add autoAdvance cleanup on unmount and remove duplicate useAiSettings call
- UsageHeatmap UTC date formatting and tooltip transition scope
- Avery label specs, color bleed, drop print contrast flipping
- Bust apk upgrade docker layer per CI run
- Reset item sheet loading when QR generation is disabled
- Deep-merge itemListOptions and nameCardOptions on load
- Move dashboard tour anchor to search input to avoid auto-scroll
- Scope ask-ai selector per viewport, add voice-input step, rewrite bin-qr copy
- Conditionally mount attachments router
- Scope authenticate middleware to attachment paths only
- Resolve missing bin_name in AI command actions
- Ask-ai item review findings and optimistic updates
- Ask-ai edge cases, truncation, and bulk chunking
- Preserve quantity input focus on +/- click
- Forbid meta tags, bin-name echoes, and fabricated contents in tag suggestions
- Ask AI gallery button opens file picker, not camera
- Dialog flow forwards capture groups to BinCreateForm wizard
- Lift form to wizard when photos accumulate to 2 or more
- Lift accumulated photos to wizard, clear form ownership on lift
- Strip camera/gallery query params after first trigger to prevent loop
- Gate /api/plans dev origin to non-prod + match test pattern
- Use CSS theme vars + WCAG AA contrast for ProgressBar/UsageStrip
- Parameterize trial denominator + null-coalesce trial days display
- Defensive empty-catalog guard + bump AnnualToggle touch target
- Guard dismiss during pending downgrade + use Skeleton primitive
- Use canonical locked-state helpers + trial test + focusRing on downgrade buttons
- Remove double JSON.stringify in downgrade hooks; pass trialPeriodDays to StatusHeader
- Restore trial trust line + switch link, remove plan-spec feature creep
- Rename migration 0010 to 0008 and add DDL to schema files
- Move grace=0 check before side effects, normalize is_admin coercion, type notifyDeletionScheduled as async
- Rate-limit /api/auth/recover-deletion with sensitiveAuthLimiter
- Route inactivity-based deletion through requestDeletion orchestrator
- Skip admin_audit_log for system-initiated deletions
- Relax attachments + shopping_list_items created_by FK to SET NULL
- HardDeleteUser preserves shared-location content via FK SET NULL
- Remove unused getDb import in memberCounts test
- Add viewerCounts to ZERO_USAGE default in SubscriptionSection
- Exclude viewers from Pro→Plus downgrade-impact email count
- Remove deletion_scheduled_at index from schema.pg.sql
- Cast payload_json to text in migration 0009 for PostgreSQL
- Handle OAuth linking for users with an existing email account
- Address 7 security findings from audit
- Preserve item quantity on bin create and duplicate (#106)
- Correct tab order on login page (#107)
- Hide Reanalyze AI affordance for viewer role (#108)
- Route AI inventory queries to quickText group
- Extend CSP for Cloudflare beacon, surface default-role toggle
- Unblock planGating server tests via mockable feature lookup
- Defer dialect-dependent SQL fragment to call time
- Include un-stemmed normalized form in findLiteralMatches search terms
- Planner robustness — provider key aliases, plural symmetry, conversational routing
- Locations import path and tour anchor test

### 📚 Documentation

- Add parent/child tag hierarchy design spec
- Add parent/child tags implementation plan
- Add per-task-group AI model routing implementation plan
- Update spec with implementation notes
- Add subscription page redesign spec
- Add subscription page implementation plan
- Add social login (Google/Apple) design spec
- Add social login implementation plan
- Refresh CLAUDE.md — bulk-add/capture notes, useMountOnOpen, Ask AI batch
- Document BILLING_INTERNAL_URL/KEY in .env.example
- Document account deletion lifecycle in CLAUDE.md
- Document account deletion + recovery in OpenAPI spec
- Document free-viewer accounting rules in CLAUDE.md
- Account deletion lifecycle (CLAUDE.md + OpenAPI)

### ⚡ Performance

- Reduce payload and redundant fetches

### 🚜 Refactor

- Remove editing parameter from useBinDetailActions
- Rewrite toolbar and page for unified auto-save
- Remove old edit-mode files, update skeleton
- Extract visibility and dates into Information card
- Make Information card collapsible
- Make Notes and Organization collapsible, redesign tag dropdown
- Simplify admin metrics code after review
- Remove legacy taskModelOverrides in favor of task routing
- Eliminate duplicate DB queries, parallelize saves, tighten types
- Move cloud-only server modules to server/src/ee/
- Split email modules — lifecycle emails move to ee/
- Switch auth and admin routes to EE hooks
- Move cloud UI components to src/ee/
- Move metrics infrastructure to ee/
- Move userCleanup to ee/
- __EE__ gate admin plan/subscription UI sections
- Simplify — deduplicate resolveTemplate, remove unreachable guards
- Remove old settings page files replaced by sidebar layout
- Simplify subscription section - use plural(), remove dead code, fix polling deps
- Extract finalizeOAuthLogin, fix N+1 username gen, add transaction
- Deduplicate AI routes and remove deprecated exports
- Stack icon/color pickers and convert reanalyze to icon button
- Move API keys to Account settings and clean up settings UI
- Simplify init.ts by delegating migrations to runner
- Simplify migration code after review
- Extract CommandActionList and QueryAnswerBody for reuse in chat turns
- Chat polish — simplify API, unified composer pill, and guard concurrent chats
- Extract useTranscription and compose useDictation
- Compact dictation UI and share formatElapsed utility
- Simplify and polish bin usage heatmap
- ItemList footerSlot API and QuickAddWidget inline variant
- Polish bin detail rail and related card components
- Settings tokens, WCAG contrast, and a11y polish
- Unify AI prompt hardening and polish bin detail UI
- Share formatBytes util and lift attachments state
- Extract ActivityTableSkeleton and sectionHeaderRow util
- Extract mergeBinChanges helper in activityLog
- Use formatKeys for ask-ai shortcut label
- Extract tour route helpers, align qr-section anchor with step id, fix comment numbering
- Simplification sweep across client and server
- Convert ask-ai answer to plain-text intro
- Ask-ai layout polish and selection visibility
- Dashboard layout with 2-column grid and split widgets
- Remove unused helpers and dead code paths
- Tighten exports and polish bin create/photo bulk UI
- Overhaul dashboard settings menu with icon tile grid
- Drive heatmap cell colors from CSS tokens
- Restructure bin detail Information tab
- Consolidate /api/auth/status callers, tighten EE gates, and code-review cleanup
- Consolidate UI typography classes and settings primitives
- Drop AI notes field, enforce suggestions schema, and polish settings hints
- Drop non-streaming AI analyze endpoints and tags from suggestions
- Polish ItemList and extract reusable ActionMenu
- Convert reorganize AI output to indexed schema
- Dedupe reorganize parser helpers and tighten index filters
- Polish bulk edit UI with consistent checkboxes and RadioOption component
- Simplify onboarding and dashboard, polish UI
- Collapse onboarding to 3 steps with deep-linked completion actions
- UseReopenCreateOnCapture delivers captured files to callers
- Extract useBinCreateFromCapture to share dialog wiring
- Replace tour_completed/tour_version with tours_seen/tours_version
- Remove legacy TOUR_STEPS, TOUR_VERSION, and startTour nav state
- Polish dashboard, bin cards, and settings UI
- Clean up bulk-add photo stack visuals
- Drop custom fields from AI analyze/correct flows
- Extract bulk-add review primitives and scan visuals
- Move PhotoBulkAdd from features/ai to features/bins
- Rename PhotoBulkAdd props to onComplete/onExitToForm/initialPhotos
- ConversationUI is chat-only; photo path moved to /new-bin
- Retire useAutoOpenOnCapture; useReopenCreateOnCapture passes groups
- Update capturedPhotos comment after useAutoOpenOnCapture removal
- Collapse capturedPhotos returnTarget to bin-create only
- Extract bulk-add review primitives, scan visuals, and drop custom fields from AI flows
- Introduce ai Button variant and adopt at AI accent call sites
- Hoist VALID_PERIODS to module scope to match validPlans pattern
- Hoist isTrial + downgradeLinkClass to remove duplication
- Replace billing client with portal-flow redirect for active-paid downgrade
- Move cloud-only modules into EE folders
- Redesign LocationSwitcher trigger for affordance
- Lazy-load EE modules in plan-catalog and downgrade-impact
- Use NavButton for collapsed-mode location link
- Move userCleanup to lib, drive off deletion_scheduled_at, wire onHardDeleteUser hook
- Simplify AI middleware, stream utils, and minor copy tweak
- Collapse count subqueries and invalidate over-limit cache on role change
- Use NavButton for collapsed-mode location link
- Simplify AI middleware, stream utils, and minor copy tweak
- Move userCleanup to lib, drive off deletion_scheduled_at, preserve shared content via FK SET NULL
- Extract invite share logic into LocationInviteShare component
- Remove obsolete query intent classifier and formatter prompt
- Extract shared probe builder, drop dead fields, parallelize work
- Split bins routes into modular directory structure
- Decompose bulk-add GroupReviewStep and PhotoGroupingGrid into focused modules
- Decompose CapturePage into focused single-bin and shared modules
- Decompose ReorganizePage into focused sub-components and hooks
- Decompose useConversation into focused sub-hooks
- Extract batch input helpers and operation validators into dedicated modules
- Extract AI error types and SSRF utilities into dedicated modules
- Split auth routes into modular directory structure
- Dedupe location-membership and login-attempt helpers in auth/
- Decompose planGate into focused sub-modules
- Decompose ItemList into focused row sub-components
- Decompose BinCreateForm into focused sub-components and hooks
- Split export routes into modular directory structure
- Split top-5 monolithic route files into modular directories
- Split locations routes and decompose AdminUserDetailPage

### 🎨 Styling

- Refine search input, pagination background, add text-quaternary
- Add lock confirmation CSS keyframes

### 🧪 Testing

- Update test file locations for EE module separation
- Update dateOf expectation for ::date::text cast
- Add failing tests for subscription page redesign
- Add social button component tests
- Add OAuth route-level tests
- Add server tests for item checkout/return endpoints
- Add client hook tests for item checkouts
- Add CheckoutsPage component tests
- Update all tests for email-based identity
- Assert chips render in BinDetailActivitySection
- Update tour step tests for new 10-step set
- Remove stale checkout count assertion
- Strengthen initialPhotos re-seed test to exercise ref guard
- Cover reduced-motion fast-path for lock confirmation
- NewBinPage forwards captured groups to BinCreateForm
- Lock in UpgradePrompt no-X regression when dismissKey omitted
- Verify UpgradePrompt dismiss click persists key via updatePreferences
- Verify UpgradePrompt returns null when dismissKey is already dismissed
- E2E happy path for account deletion lifecycle
- Race-condition E2E tests for account deletion
- Data residue policy E2E — shared content preserved, PII purged
- Confirm viewers cannot use AI streaming endpoints
- Confirm downgrade impact ignores viewer counts
- E2e free-viewer flow — unlimited viewers, blocked promotions
- Lock in 413 response for oversized attachment uploads (#111)
- Lock in 413 response for oversized attachment uploads (#110)
- Expand and tighten test coverage across batch, planGate, subscriptions, and EE

### ⚙️ Miscellaneous Tasks

- Add husky and lint-staged for pre-commit checks
- Build Docker image on every push to main with edge and SHA tags
- Remove obsolete docs deployment workflow
- Add .worktrees/ to gitignore
- Add enterprise edition license files for ee/ directories
- Polish, docs, and demo seed for bin usage
- Assorted backend and UI improvements
- Remove obsolete delete_user webhook action and drain outbox

### 💼 Other

- Restore lost focus indicators and refine bin detail rail
- Route billing checkout JWTs through POST body (CheckoutAction)
- Layout and visual refinements to subscription section
- Simplify and tighten SubscriptionSection
## [0.2.8] - 2026-04-05

### 🚀 Features

- Add Ctrl+A select-all on bin list page
- Add persistent bottom tab bar on mobile
- Add persistent onboarding checklist on dashboard
- Add Free tier server foundation — schema, planGate, middleware, enforcement
- Wire AI credit enforcement and update plan route for 3 tiers
- Update client types and UI for Free/Plus/Pro tiers
- Add Free tier, Plus monthly AI credits, and security hardening
- Add monthly AI credits and concrete tier limits
- Track bin count in usage, refresh AI credits on use, suppress rate-limit IP warnings

### 🐛 Bug Fixes

- Path traversal in restore, CI cleanup, CLAUDE.md updates
- Stop camera when scan dialog closes during initialization
- CI, security, perf quick wins and broken test fixes
- Surface Edit button on mobile bin detail toolbar
- Skip delete confirmation for soft-deletable bins
- Harden UI/UX security across input, auth, export, and state flows
- Use JWT secret for AI key encryption, harden admin query and export limits
- Address pentest findings — SSRF DNS pinning, key separation, URL validation, ORDER BY hardening
- Add PostgreSQL backup/restore support and on-demand backup endpoint
- Unify email validation, use isGated for AI check, and restyle warning tokens
- Resolve biome lint errors blocking CI

### 🚜 Refactor

- Remove plan-based rate limiting, parallelize photo uploads, add trigram indexes
- Separate bin UUID from short_code, simplify config, remove docs site
- Extract upgrade dialog, clean up docs and AI gating
- Unify item editing with BinItem[], hoist CommandInput, redesign bottom nav
- Optimistic item edits, extract sliding indicator, polish UI consistency
- Streaming export, batch trash purge, route error boundaries, cloud AI gating
- Improve loading skeletons, harden tag validation, polish bin selector
- Improve photo upload flow — concurrent uploads, fewer queries, format-aware compression
- Deduplicate plan middleware and optimize AI credit queries
- Extract parseStrictInt helper, remove redundant plusAiCredits config key

### 💼 Other

- Refine navbar consistency, tokenize radii, promote Ask AI button
- Clarify API key scope, add AI button aria-labels, improve non-AI tour step
## [0.2.7] - 2026-04-01

### 🚀 Features

- Enhance dashboard and AI command UX
- Add database engine types and SQL dialect helpers
- Extract SQLite engine into db/sqlite.ts
- Add PostgreSQL engine module with pg client
- Add engine init module and rewrite db.ts as thin facade
- Add PostgreSQL schema file
- Migrate simple getDb() one-liners to query()
- Migrate SQLite-specific SQL to dialect helpers
- Migrate all transaction blocks to withTransaction()
- Update test setup for new db init path
- Docker and config updates for dual-database support
- Add PostgreSQL backup support via pg_dump
- Add tag rename/delete, items qty column, auth UX improvements, and legal pages
- Add binIds filtering to AI context builders
- Add scoped prompt instructions for bulk AI
- Accept binIds in ask/stream for scoped AI context
- Extend useStreamingAsk to accept binIds
- Add scope state to useCommandInputState for bulk AI
- Add context banner and selectedBinIds prop to CommandInput
- Add scoped examples to CommandIdleInput for bulk AI
- Add AI button and Reorganize to BulkActionBar
- Pass selectedBinIds through BinListDialogs to CommandInput
- Wire up bulk AI and reorganize in BinListPage
- Externalize config for private deploy repo
- Add error states to activity log and bin list pages

### 🐛 Bug Fixes

- Improve locations page UX with better layout, accessibility, and safety
- Improve print page UX with accessibility, mobile support, and page navigation
- Improve reorganize page UX with accessibility, validation, and feedback
- Improve settings page UX with grouping, accessibility, and save feedback
- Improve profile page UX with validation, accessibility, and shared utilities
- Use explicit BEGIN/COMMIT for SQLite withTransaction
- Address code review findings — PRAGMA handling, PG bigint, savepoints, shared helpers
- PostgreSQL compatibility — booleans, datetime casts, shared unique-violation helper
- Add canWrite guard to AI button in BulkActionBar
- Use ai-accent tokens for scope banner instead of undefined tokens
- Add spacing below scope banner in Ask AI dialog
- Resolve biome lint errors in db test files
- Resolve 5 launch blockers — secure admin seed, backup restore, transactional migrations, graceful shutdown, member removal confirmation
- DB safety — closeDb before restore, busy_timeout, recovery on failure
- Harden ZIP import — reduce upload limit, add decompression guard

### 📚 Documentation

- Add PostgreSQL dual-database support design spec

### 🚜 Refactor

- Simplify bulk AI integration code

### ⚙️ Miscellaneous Tasks

- Cleanup unused queryOneSync and fix biome import ordering

### 💼 Other

- Resolve conflicts with main (bulk AI, tag operations, qty sort)
## [0.2.6] - 2026-03-31

### 🚀 Features

- Add upload quotas, demo account guards, and orphan photo cleanup
- Add AI input sanitization, usage tracking, and demo rate limits
- Add prev/next navigation to bin detail page
- Enhance demo tour with print mode steps and keyboard shortcut toggle
- Move close button to far right in bin detail toolbar and add dynamic QR sizing
- Add configurable QR code payload mode with openbin:// URI default
- Add validateCodeFormat helper for bin code reassignment
- Add POST /bins/:id/change-code route for shortcode reassignment
- Add changeCode and lookupBinByCodeSafe client mutations
- Add ChangeCodeDialog component with scan and manual entry
- Wire ChangeCodeDialog into bin detail overflow menu
- Add per-task AI model overrides
- Add cloud tier config, schema, and migration
- Add plan gate module and PlanRestrictedError
- Initialize plan columns on registration and expose plan in auth endpoints
- Add requirePro and requireWriteApi plan-gating middleware
- Add plan info and subscription callback API endpoints
- Gate AI, export, API key, and custom field routes behind Pro plan
- Add plan types, usePlan hook, and client plan gate utility
- Add UpgradePrompt, ProBadge, and SubscriptionSection UI components
- Integrate plan gating into client UI components
- Add S3 storage backend for photo uploads
- Enforce plan quotas for bins, photos, locations, members, and activity retention
- Add plan-aware API rate limiter for cloud-mode users
- Add bin sharing, email system, and subscription management
- Add global admin role, admin panel, and dynamic registration mode
- Add admin user detail page and create user flow
- Add manager webhook, plan-aware rate limiting, and auto-admin promotion
- Add admin user management, quota helpers, self-deletion, and manager webhooks
- Add explore features, post-trial, and password reset email templates
- Enrich admin users list with stats and sort param
- Add sort param and stat fields to useAdminUsers
- Add AdminUsersTable component for desktop sortable table
- Redesign admin users page with wide desktop layout
- Add page-content-wide CSS class for admin pages
- Add responsive column hiding to admin users table
- Unify admin users page to single responsive rendering path
- Add Users/Metrics tabs to admin page, declutter users view
- Add user soft-delete, auth guard, cleanup job, plan usage and trial emails
- Redesign email templates, add registration email capture, and improve accessibility
- Add self-service forgot password flow
- Add previous_sub_status column for downgrade banner detection
- Add OverLimitError class and computeOverLimits pure function
- Add usage cache, checkLocationWritable, getEffectiveMemberRole
- Add overLimits to usage endpoint and previousSubStatus to plan endpoint
- Enforce location over-limit and effective member role in mutation routes
- Invalidate over-limit cache on usage-changing mutations
- Set previous_sub_status on subscription transitions
- Block API key auth for Lite plan users
- Add subscription-aware email templates and downgrade impact email
- Add over-limit state to usePlan hook and handle OVER_LIMIT errors
- Subscription-aware locked banner with over-limit amber variant
- Subscription-aware settings badge and over-limit usage bars
- Handle OVER_LIMIT error code in plan error toast
- Add plan/status state machine validation
- Make trial period configurable, differentiate Lite activity retention
- Add webhook_outbox and job_locks tables
- Add SQLite-based leader lock for background jobs
- Add persistent webhook outbox with exponential backoff
- Reject stale subscription webhooks via updatedAt timestamp
- Add leader locks and self-hosted guards to background jobs
- Atomic claim-then-send email dedup to prevent duplicates
- Enforce location writability check on all mutation routes
- Return effective member roles based on owner plan limits
- Invalidate over-limit cache after quota-affecting mutations
- Wrap quota checks in transactions to prevent race conditions
- Fire lifecycle emails when admin changes user plan/status
- Auto-refresh plan state when server returns plan-related errors
- Add ClamAV malware scanning for file uploads

### 🐛 Bug Fixes

- Address 14 security audit findings across auth, API, and data layers
- Address 6 high-priority best practices findings
- Block demo users from using custom AI endpoint URLs
- Polish ChangeCodeDialog input styling, icons, and submission state
- Add idx_users_plan index creation for existing databases
- Clean up planGate test imports for Biome compliance
- Use cn() for className composition in AdminUsersTable
- Polish admin users page — table containment, header bg, skeleton, mobile density, disclosure card
- Redirect non-admin users away from admin pages
- Add backTo prop for admin detail page, fix toolbar overflow on mobile
- Polish admin pages — prevent content flash, organize state, use Tailwind for opacity
- Address biome import ordering in email and photo routes
- Escape displayName in email templates to prevent XSS
- Add unique constraint on user email to prevent duplicates
- Require explicit SUBSCRIPTION_JWT_SECRET, remove jwtSecret fallback
- Update test for JWT secret change, handle email uniqueness in profile update
- Resolve TypeScript errors in tests and qr utility

### 📚 Documentation

- Refresh README with badges, screenshot, and updated env var reference
- Overhaul docs site with updated screenshots, medium-zoom, and screenshots gallery
- Use horizontal logo with dark mode support in README and docs site
- Add screenshots to guide pages missing visual references
- Move badges above logo in README
- Update all documentation screenshots to reflect current UI
- Add change-code endpoint to OpenAPI spec
- Add design spec for bin code reassignment feature
- Fix spec issues from review — photo cleanup, FK deferral, activity log timing
- Add implementation plan for bin code reassignment
- Add cloud tier endpoints and schemas to OpenAPI spec
- Update project subtitle in CLAUDE.md
- Add print names and item list screenshots
- Add FRAME_ANCESTORS env var to .env.example

### 🚜 Refactor

- Extract duplicated import/export logic from export routes
- Clean up change-code feature with shared constants and reusable scanner
- Simplify ChangeCodeDialog with unified mode selector and docs
- Deduplicate plan gate logic and remove unnecessary comments
- Extract useAdminMetrics hook from AdminMetricsSection
- Rewrite AdminUsersTable to use shared flex Table components
- Restructure AdminUsersPage to use shared layout patterns
- Use CardHeader/CardTitle for AdminUserDetailPage section titles
- Split AdminMetricsSection into separate Cards per metric group
- Consolidate usage queries, eliminate duplicate lookups, extract banner helpers
- Remove unimplemented webhooks from plan feature matrix
- Simplify cloud hardening code from review feedback
- Harden cloud migrations and simplify review feedback
- Normalize server logging with createLogger utility
- Replace high-risk dependencies with safer alternatives
- Reorganize sidebar sections and add frame embedding support
- Unify error handling with getErrorMessage and polish UI touch targets
- Improve bin detail UX with keyboard nav, saving state, and accessibility

### 🎨 Styling

- Auto-fix import ordering via biome check

### 🧪 Testing

- Fix server tests for cloud hardening changes
- Add comprehensive test coverage and fix bulk tag refresh

### 💼 Other

- Update product descriptions to 'Inventory with intelligence'
## [0.2.5] - 2026-03-23

### 🚀 Features

- *(import)* Add CSV import with unified export/import dialogs
- *(import)* Add ZIP import with polished export/import dialogs
- *(areas)* Add hierarchical nesting with parent_id and tree UI
- Add in-app camera capture with getUserMedia for consecutive photo taking
- Add context-aware AI reanalysis with photos and previous results
- Add undo support for swipe-delete items with 5s delay
- Add inline quantity parsing for quick-add item input
- Add invite code preview on registration page
- Replace exact word_match with fuzzy_match using Levenshtein distance
- Add dry-run preview for JSON, CSV, and ZIP import
- Expand demo seed with quantities, custom fields, nested areas, viewer role, trash, and activity log
- Differentiate bin access errors with 403/410 and improve scan/create UX
- Export and import full location data including settings, areas, trash, pins, views, and members
- Remap custom fields when moving bins between locations, simplify theme state
- Add inline location selector to export and import dialogs
- Add sort direction toggle and improve area filter layout
- Replace AI scan-line with diffusion denoise animation
- Conditional shimmer class for denoise resolve transition
- Refine denoise animation timing, white grid lines, colored QR codes in onboarding
- Progressive denoise animation, shimmer on photo thumbnails, hide single-photo counter
- Add interactive guided tour with replay option and 2-location quick switcher

### 🐛 Bug Fixes

- *(lint)* Resolve biome warnings in ItemList and PreviewPanel
- *(docs)* Correct inaccuracies and add missing API references
- *(docs)* Audit and fix OpenAPI spec against actual API
- *(ui)* Polish settings page and simplify README architecture section
- *(ui)* Use consistent SectionHeader for Saved Searches on dashboard
- Remove double borders on item/tag inputs, tone down AI icon, fix tag dropdown persistence, and inline critical design tokens
- Clear bulk selection when switching locations
- Prevent sidebar item shift when selecting by adding transparent border to inactive items
- Prevent focus loss when clicking add-item button

### 📚 Documentation

- Trim redundant sections, UI narration, and ceremonial content

### 🚜 Refactor

- *(ui)* Flatten design system and improve onboarding transitions
- *(print)* Improve preview fidelity and name card typography
- *(ui)* Use full bin cards on dashboard and polish filter dialog
- *(ui)* Simplify filter dialog and remove color filter
- *(ui)* Rename glass-* tokens to flat-*, show member usernames, and fix dialog remount
- Extract duplicated auto-open-on-capture effect into shared hook
- Remove first-scan success overlay from QR scan flow

### ⚙️ Miscellaneous Tasks

- Delete unused ScanSuccessOverlay component
## [0.2.4] - 2026-03-18

### 🚀 Features

- Improve onboarding and settings UX
- Add progressive disclosure and inline filter for large item lists
- Add GET /api/health endpoint with DB connectivity check
- Add admin-initiated password reset flow
- *(print)* Add name cell print styles
- *(print)* Add name card layout pure functions with tests
- *(print)* Add NameCardOptions type and persistence
- *(print)* Add NameCell component for name card rendering
- *(print)* Add NameCardOptionsCard settings UI
- *(print)* Add name card PDF generation and download
- *(print)* Add NameSheet grid layout component
- *(print)* Wire up names mode in PrintPage, actions, and PreviewPanel
- *(ui)* Add heading font, semantic color tokens, and dashboard polish

### 🐛 Bug Fixes

- Prevent dialog content flash during close animation; add item sort dropdown
- Center shortcode under QR code on iOS Safari print preview
- Harden security headers and cookie policy for self-hosted use
- Auto-expand AI settings panel when navigated via onboarding hash link
- *(print)* Address biome lint issues in name cards mode

### 📚 Documentation

- Sync documentation with recent features; update README and guides
- Add reverse proxy guide and fix config errors
- Add backup restore guide and fix backup config errors
- Clean up prose and fix PascalCase API titles

### 🚜 Refactor

- Use shared usePopover/useClickOutside hooks for item sort dropdown
- Make all settings page sections collapsible via Disclosure
- Reword reorganize options for clarity
- Extract onboarding overlay into modular step components
- Extract demo seed data into separate module
- Extract dashboard dialogs, skeleton, and widgets into separate modules
- Extract command handlers, add query/route helpers, consolidate AI validation
- Extract pin routes, avatar routes, and area dialogs into separate modules
- Extract AnimatedHeight into reusable component and apply to onboarding overlay
- Declutter members dialog with overflow menu
- *(print)* Simplify name cards after code review
- *(ui)* Polish components with shared ResizeObserver, design tokens, and Liquid Glass refinements
- *(ai)* Extract shared token constants and bump output limits
- *(ai)* Polish copy and simplify streaming preview in photo flows
- *(ui)* Polish settings copy and trim CLAUDE.md design section
- *(ui)* Flatten design with reduced blur, shadows, and rounded corners
## [0.2.3] - 2026-03-07

### 🚀 Features

- Add AiThinkingState component with skeleton placeholders
- Group bins by area in BinSelectorCard and improve UI
- Add viewer role and default_join_role to schema
- Add requireMemberOrAbove role helper with tests
- Enforce viewer restrictions on bin create/edit/pin/photo
- Configurable default join role per location
- Add REGISTRATION_MODE env var and invite-based registration
- Update types and permissions for viewer/member/admin roles
- Viewer role UI guards, invite code registration, invite QR, default join role setting
- Enforce viewer role restrictions on batch ops, duplicate, tags, and UI
- Enforce tag reuse across AI prompts and reorganize with tags support
- Export/import tag colors, custom fields, visibility; fix first-load flash

### 🐛 Bug Fixes

- Add migrations for viewer role on existing databases

### 🚜 Refactor

- Unify popover styling with glass-popover class and polish UI
- Change CSV export to one row per item with quantity column

### ⚙️ Miscellaneous Tasks

- Switch license from GPL-3.0 to AGPL-3.0 and add refreshSession to auth
- Sort imports alphabetically in Sidebar
## [0.2.2] - 2026-03-07

### 🚀 Features

- Overhaul demo seed with family-themed bins, two locations, and enable color labels by default
- Add premade bin background support to photo card style
- Replace placeholder premade backgrounds with actual bin images
- Add external links and version to sidebar footer
- Add household members to demo seed data
- Overhaul demo seed data and add demo-specific onboarding flow
- Add demo-aware step count to onboarding hook
- Implement demo-specific 4-step guided tour onboarding
- Migrate AI backend to Vercel AI SDK with streaming (#64)
- Add location-scoped custom fields for bins
- Add bin selection & bulk actions to dashboard
- Add CSS composition classes for repeated Tailwind patterns
- Add CardContent padding/spacing variants, Button fullWidth prop, simplify Card guards
- Add quantity column to bin_items schema and types
- *(server)* Support quantity in POST /bins/:id/items
- *(server)* Support quantity in PUT /bins/:id/items/:itemId
- *(server)* Add PATCH /bins/:id/items/:itemId/quantity endpoint
- *(ui)* Add quantity stepper and edit field to ItemList
- *(server)* Support quantity in export/import helpers
- *(server)* Include quantity in all bin_items INSERT queries
- *(ui)* Replace quantity steppers with inline editable fields
- Add item quantity support to AI system, commands, and UI components
- *(print)* Add printMode and itemListOptions to PrintSettings
- *(print)* Add item list print mode with options card and sheet
- Add reorganization system prompt
- Add POST /api/ai/reorganize/stream endpoint
- Add partial JSON parser for reorganization stream
- Add useReorganize hook with streaming and apply logic
- Add ReorganizePreview component
- Add ReorganizePage component
- Add /reorganize route
- Add custom reorganization prompt to AI settings
- Add AI progress bar to reorganize page
- Add AI progress bar to command input dialog

### 🐛 Bug Fixes

- Remove skeleton-to-content flash and page fade-in animations
- Set light theme on demo login and reduce Avery 5160 QR size
- Add custom fields to AI context, harden streaming response parsing
- *(ui)* Move quantity display to left of item name
- *(ui)* Resolve double-tap-to-edit issue on touch devices
- Address lint issues in reorganize feature
- Address lint issues in reorganize and bulk-add features
- Reset progress bar on parse error so error message is visible

### 📚 Documentation

- Add demo link to README
- Add quantity to OpenAPI spec
- Document item quantity support across README, guides, and API reference

### 🚜 Refactor

- Harden security, remove admin logs, and sync OpenAPI spec
- Deduplicate AI helpers — extract photo loader, simplify prompts and context builders
- Unify AI command & query into single streaming endpoint
- Extract shared UI constants, add toast variants & button destructive styles
- Migrate CardContent and Button call sites to variant props
- Replace icon h-N w-N with composition classes
- Replace space-y-* with stack composition classes
- Replace flex row patterns with composition classes
- Replace typography and layout patterns with composition classes
- Replace template literal classNames with cn() calls
- Use BinSelectorCard from print page, add nav entry

### 🎨 Styling

- Increase default option-group size and item list border radius
- Remove entrance animations and refine card shadows
- Replace selected bin ring with outline-based glow
- Add shimmer and item-reveal animations for demo onboarding
- Extract BrandIcon component, polish onboarding transitions and theming
- Replace scale transforms with color-based active/hover feedback

### ⚙️ Miscellaneous Tasks

- Expand ignore files and remove biome.json from Docker build

### 💼 Other

- Harden auth, crypto, path safety, and API rate limiting
- Configurable AI rate limits, full API key masking, and CSP update
## [0.2.1] - 2026-03-01

### 🚀 Features

- Add demo mode with seed data and auto-login endpoint
- *(client)* Auto-login in demo mode and show demo toast

### 🐛 Bug Fixes

- *(client)* Deduplicate print button in onboarding, restyle items input
- Add rate limiting to demo-login and clean up effect deps

### 📚 Documentation

- Add DEMO_MODE to .env.example

### 🎨 Styling

- *(client)* Add OpenBin logo to login screen
## [0.2.0] - 2026-03-01

### 🚀 Features

- Add bin duplicate, tag overflow, bulk appearance dialog, and misc improvements
- Return full Bin from addBin, expand onboarding to 4 steps, enhance create form
- Add copy & paste style to bulk action bar
- Add card_style to MCP/batch/AI commands, refine QR display and onboarding
- Add unsaved changes warning for bin edit page
- Add label format search by Avery product number, UI tweaks
- Add text alignment option (left/center) to print labels
- Add sliding indicator animation to OptionGroup
- Add smooth expand/collapse and entrance animations across UI
- Add toolbar overflow menu, dashboard empty state, and QR print button
- Add compact/table view modes with server-side pagination
- Add sortable table views for items/tags and bidirectional sorting
- Add tooltips to icon buttons across all pages, move area picker to dedicated card in bin edit
- Add live preview card to bin edit appearance section, support photo variant in BinPreviewCard
- Add black and white fixed color presets to color pickers
- Add duplicate bin API endpoint, reorganize bin form layout
- Add QR-bin logo icon to sidebar brand area
- Expand AI command actions and enrich context with trash, visibility, pins, photos
- Redesign onboarding flow and rebrand accent to purple
- Add advanced AI settings (temperature, max tokens, top-p, timeout)
- Add QR code styling options and polish print page UI
- Polish areas page with icon cards, info bar, and invite copy
- Add QR code styling options and polish print page UI
- Add configurable column visibility for bin list views
- Add collapsible sidebar with keyboard shortcut and portal tooltips
- Add mobile overflow menu for search bar controls
- *(docs)* Scaffold VitePress site with theme, nav config, and page stubs
- *(server)* Add in-memory log ring buffer with pub/sub
- *(server)* Add request logger middleware and wire into Express
- Add DeletePhotoDialog confirmation component
- Wire photo delete buttons to confirmation dialog
- *(client)* Add server logs page with live SSE streaming

### 🐛 Bug Fixes

- Clamp card padding to prevent label overflow on compact formats
- Security hardening — SSRF protection, JWT algorithm pinning, query token removal
- Upgrade bcrypt to v6, fix npm audit vulnerabilities
- Use fetch+reset for deploy to avoid merge conflicts
- Adjust bin card sizing and dashboard spacing
- Use radius-sm for inputs, pickers, and color swatches
- Improve dark mode contrast for option group and pagination indicators
- Simplify AI button labels and add safe-area padding to mobile drawer
- Accent-color active icons in sidebar and clean up dashboard spacing
- Override serialize-javascript to 7.0.3 to resolve RCE vulnerability
- *(docs)* Switch to GitHub Actions pages deployment to avoid Jekyll build
- *(docs)* Use root base path and add CNAME for custom domain
- *(server)* Update multer to 2.1.0 to resolve DoS vulnerabilities
- *(server)* Skip compression for SSE streams
- *(client)* Use rAF for reliable auto-scroll in log viewer

### 📚 Documentation

- Add documentation site design document
- Add documentation site implementation plan
- Add complete documentation site content and GitHub Actions deploy workflow
- Move plans out of VitePress source to exclude from public site
- Add MCP server documentation with 43 tools across 9 categories
- Expand guide content and split API reference into per-resource pages
- Update Discord link and add favicon to docs site
- Add logo to docs site navbar
- Update docs site color scheme to match app purple palette
- Add server logs feature design document
- Update default AI model names to latest versions
- Simplify AI provider table and update default models

### 🚜 Refactor

- Extract BinDetailPage into smaller components
- Extract shared BinCreateForm from dialog and onboarding
- Use short code as bin ID, remove separate short_code column
- Remove short code customization from bin creation
- Replace inline AI setup form with settings page redirect
- Overhaul print label system with new formats and centering
- Unify segmented controls into shared OptionGroup component
- Extract DismissibleBadge, EmptyState, LocationSelectList components
- Extract useInlineEdit hook, AreaActionMenu, adopt useClickOutside and EmptyState children
- Extract shared AiSetupDialog, simplify items page
- Replace bottom nav with mobile drawer, extract shared UI components and hooks
- Extract usePopover hook, add exit animations to badges/dialogs/toasts
- Extract inline search styles into SearchInput component
- Remove inline pin toggles from bin cards, add mm/in unit toggle to print labels
- Unify bin detail header across edit/view modes, remove input focus rings
- Extract BinDetailPage into sub-components and actions hook
- Move bin name and icon into toolbar, consolidate view layout
- Decompose large files into focused modules
- Extract activity table view and add label direction override
- Extract shared layout model and decompose print module hooks
- Replace QR scanner page with dialog overlay
- *(settings)* Redesign Data section with grouped action rows
- *(server)* Use shift() for ring buffer eviction, tighten test assertions
- *(client)* Move server logs to settings, restyle data section rows

### 🎨 Styling

- *(client)* Apply grouped container pattern to item lists

### 🧪 Testing

- Add server and frontend feature test suites

### ⚙️ Miscellaneous Tasks

- Upgrade to Node 22 + Vite 6, fix npm audit vulnerabilities
- Update lockfiles
- Unify default server port to 1453 and add Discord links
- Unify biome config and apply consistent formatting across codebase
- Remove tracked .claude/skills/sqlite
- Add GitHub Actions workflow to publish Docker image to GHCR
## [0.1.0] - 2026-02-22

### 🚀 Features

- Add tag color management and enhanced tag input UX
- Add onboarding flow, account deletion, and scan success celebration
- Add dashboard home page with stats, recent bins, and scan history
- Add Items page and technical roadmap
- Add items input to onboarding bin creation step
- Add AI-powered photo analysis for bin contents
- Add photo upload and AI analysis to onboarding flow
- Always show AI analyze button and guide users to configure
- Add auto theme mode with system preference support
- Add photo upload and AI analysis to bin create dialog
- Support multi-photo AI analysis across all flows
- Improve desktop layout with wider container and per-page max-widths
- Enhance print labels with customization and improve dashboard scan UX
- Add bin filtering by tags, colors, and content
- Add areas for organizing bins into named zones within locations
- Persist print label settings to database per user
- Add soft deletes, activity log, trash page, and saved views
- Add bulk bin creation from photos with improved AI analysis
- Add custom AI prompts, configurable retention, and dashboard settings
- Add voice dictation and natural language AI commands
- Add API keys, headless AI endpoints, and server-side bin filtering
- Add pinned bins, sidebar styling, and cleanup
- Add search bar to dashboard that navigates to bins page
- Add Gemini provider, multi-provider switching, and AI toggle
- Extract ItemList component with item count, comma-separated entry, and paste support
- Move saved views to dashboard, add section visibility settings, and replace sort cycle with dropdown
- Migrate bin items from JSON column to dedicated bin_items table
- Consolidate migrations into single init file, fix mobile page padding, and improve BinCard touch handling
- Migrate user settings from localStorage to server-backed preferences
- Improve print label layout with dynamic sizing and QR icon overlay
- Create frontend Docker image and simplify CI/CD deploy
- Rename Sanduk to OpenBin
- Update app icons and improve README setup instructions
- Add bin move between locations, extract shared UI components, and introduce AI accent tokens
- Add swipe-to-dismiss for mobile dialogs and improve AI analysis UX
- Add customizable terminology, merge locations into areas page, and improve migration tracking
- Persist active location server-side, rename areas route to /locations, and simplify AI prompts
- Harden security, add dev tooling, and refine UI
- Add server integration tests, password strength UI, and testability refactors
- Add scheduled automatic backups with configurable retention
- Refactor locations page into card-based layout
- Centralize env config and consolidate to single-container Docker
- Move active filter badges inline into search bar
- Add max-width constraint to utility pages for consistent layout
- Improve UX with lazy-load retry, SW auto-reload, search bar refinements, and filter dialog consolidation
- Add admin/member permission roles for locations
- Replace location cards with tabbed switcher and area grid
- Admin/member roles, location tabs, and bin visibility (#42)
- Add location switcher to sidebar
- Add server-side pagination and extended filters for bins endpoint
- Collapse tags in filter dialog to 12 with expand toggle
- Move auth to httpOnly cookies with refresh token rotation
- Add location switcher to sidebar
- Convert photo gallery to horizontal scroll strip
- Add server-side paginated items and tags endpoints
- Add bulk bin modifications with hover checkboxes and expanded action bar
- Add keyboard shortcuts and command palette
- Add MCP server for OpenBin
- Add high-value MCP tools for areas, trash, pins, items, export, activity
- Improve MCP server tools and add activity auth tracking
- Track API key identity in activity logs and UI refinements
- Add POST /api/batch endpoint for bulk bin operations
- Merge rapid activity log entries and improve activity display
- Name-derived short codes and PDF label export
- Simplify short codes to all-letter format with random suffixes
- Two-column layout for print page on desktop
- Use URL search params for bin list filters instead of location.state
- Dynamic back button label on bin detail page
- Add 14 new MCP tools for locations, members, tag colors, and scan history
- Add bin_count to locations API and remove stale useLocations.ts
- Return bin_count and unassigned_count from areas API
- Add photo thumbnail generation and serving
- Add customizable card styles for bins
- Replace fixed color palette with continuous hue-based color picker
- Use color-mix for theme-adaptive color backgrounds
- Change AI sparkle buttons to match normal accent color
- Add scan button to header, rename outline to border style, update gitignore
- Add compression, caching headers, and deduplicate tag/area fetching

### 🐛 Bug Fixes

- Skip onboarding overlay when user already has locations
- Resolve broken photo images by passing JWT token via query param
- Improve bin detail UX and fix print settings stale ref
- Polish AI feature UX with clearer labels, inline setup, and better errors
- Paginate print labels to prevent multi-page margin misalignment
- Add safe.directory for deploy repo owned by different user
- Simplify location card areas section and normalize unassigned row styling
- Resolve PWA dark mode color desync on iOS initial load
- Harden CSP, unify area row actions, and refine active location card
- Use restore endpoint for bin undo instead of re-creating
- Improve AreaCard accessibility and mobile action visibility
- Sort locations alphabetically, fix input padding, hide single-location switcher
- Improve area grid responsiveness, touch targets, and tooltip positioning
- Improve activity page card styling and skeleton loading
- Debounce app settings saves with optimistic updates
- Restrict admin-only pages and settings sections to admins
- Use fake timers in appSettings test for debounced updateSettings
- Move location switcher into nav items group in sidebar
- Improve AreaCard accessibility and mobile action visibility
- Sort locations alphabetically, fix input padding, hide single-location switcher
- Improve area grid responsiveness, touch targets, and tooltip positioning
- Improve activity page card styling and skeleton loading
- Debounce app settings saves with optimistic updates
- Restrict admin-only pages and settings sections to admins
- Use fake timers in appSettings test for debounced updateSettings
- Move location switcher into nav items group in sidebar
- Portal dropdowns inside dialogs and refine selected bin card style
- Make bulk action bar a fixed floating element with slide-up animation
- Make bulk action bar responsive with icon-only buttons on mobile
- Style active location tab with accent ring and glow
- Hide hover select checkbox on dashboard bin cards
- Wait for permissions to load before redirecting on admin pages
- Address high/medium severity audit issues across server and client
- Prevent iOS PWA blank screen after idle cache eviction
- Change bin detail back button label to generic "Back"
- Use word-boundary matching for search instead of substring matching
- Update CommandInput test to expect navigation state
- Add search bar skeletons and fix activity page loading state
- Deduplicate user-preferences requests via shared context
- CSP hash for recovery script, appSettings provider crash, and auth 401 noise
- Improve loading skeletons for dashboard, trash, and members dialog
- Update test mocks to match LocationsContext and skipRefresh changes
- Match bin icon size to select circle size (20px → 22px)
- Use tag filters instead of text search when clicking tags
- Read backup config from env vars at call time
- Update AI accent tokens to match standard accent colors
- Polish UI for color pickers, style picker, onboarding, and header buttons
- Improve color picker active shade visibility and use bgCss for dot previews

### 📚 Documentation

- Update project docs to reflect current architecture and features
- Add OpenAPI spec and Swagger UI for API documentation
- Update CLAUDE.md with missing conventions and fix stale notes
- Fix markdown reference syntax in CLAUDE.md

### 🚜 Refactor

- Rename homes to locations throughout codebase
- Rename project from QR Bin Inventory to Sanduk
- Remove theme toggle from sidebar
- Consolidate location management into Settings page
- Improve bin detail layout and simplify settings API responses
- Redesign sidebar, remove app subtitle, fix avatar URLs
- Migrate from PostgreSQL to SQLite with better-sqlite3
- Replace DictationInput with inline AI item extraction
- Extract shared AI utilities into dedicated modules
- Extract AI caller module and consolidate default prompts
- Extract shared server utilities and frontend hooks to reduce duplication
- Move theme toggle inline with settings title, remove Appearance card
- Move bin icon and select checkbox to top right of card
- Tighten card style types, extract helpers, add to OpenAPI spec
- Extract hooks, components, and CSS from BinListPage, cardStyle, StylePicker, and index.css
- Extract validation, query builder, update helpers, and photo cleanup from bins route
- Unify secondary color field across card style variants and remove legacy migration code
- Replace migration system with single schema.sql

### 🧪 Testing

- Add unit tests for hooks, utilities, and feature modules

### ⚙️ Miscellaneous Tasks

- Add MIT license
- Clean up repo metadata
- Update CLAUDE.md conventions and add Claude Code config

### 🛡️ Security

- Harden server with rate limiting, input validation, and encryption
