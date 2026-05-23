# 🗺️ AuraGate AI — Intelligent Lead Processing & CRM Orchestration System

AuraGate AI is an automated lead-ingestion pipeline built with n8n, JavaScript, and OpenAI that transforms unstructured B2B communication into validated CRM-ready records.

The system processes inbound emails, form submissions, and text-based lead messages, extracts structured business data using AI, validates malformed inputs through a defensive middleware layer, and orchestrates relational entity creation inside HubSpot.

---

# 🚀 Core System Features

## 🧠 AI-Powered Data Extraction

Incoming lead messages are processed through an LLM extraction layer that converts unstructured text into structured JSON objects containing:

- contact details
- company information
- budget values
- lead intent signals

### Example Input

> “We have around five million naira allocated for this quarter. Reach me at chioma@apex…”

---

## ⚙️ Validation Middleware Layer

Before data reaches the CRM pipeline, the system applies JavaScript-based validation and normalization logic to prevent malformed records from entering downstream systems.

### Validation Includes

- email syntax verification
- numeric normalization
- missing-field detection
- negative-value rejection
- schema consistency checks

Invalid payloads are isolated and routed away from the production CRM workflow.

---

## 📊 Confidence Scoring & Manual Review Routing

The system assigns confidence scores to AI-extracted outputs using structured validation rules and prompt-based scoring logic.

Leads with ambiguous or low-confidence data are automatically redirected to a manual review queue instead of being inserted into the CRM.

### This Prevents

- corrupted CRM records
- broken automation loops
- unreliable sales data

---

## 🔗 CRM Entity Orchestration (HubSpot)

AuraGate AI maintains relational consistency across HubSpot entities by sequentially creating and linking:

1. Company records  
2. Contact records linked to Company IDs  
3. Deal records linked to both Company and Contact entities  

This preserves clean relational mapping throughout the CRM pipeline.

---

## 🛡️ Fault Isolation & Error Handling

The workflow separates successful and failed executions into independent processing paths.

### Successful Leads
→ inserted into HubSpot

### Malformed or Failed Payloads
→ routed to an administrative review queue with diagnostic error metadata

This prevents single-point workflow failures from interrupting the ingestion pipeline.

---

# 🧩 System Workflow

```text
Lead Input
   ↓
AI Extraction Layer
   ↓
Validation & Confidence Scoring
   ↓
Approved? ── Yes ──→ HubSpot CRM
      │
      No
      ↓
Manual Review Queue
```

---

# 📂 Repository Structure

```text
├── workflow.json          # Complete production n8n pipeline blueprint
├── DataValidator.js       # Core middleware script running inside the n8n Code Node
│                          # Handles string-wrapped JSON parsing, boundary validation,
│                          # and confidence score gatekeeping.
└── README.md              # Technical system documentation

---

🛠️ Tech Stack
1. Workflow Automation: n8n (Advanced Node Orchestration)

2. AI Processing: OpenAI API (Advanced Chat Agent Engine)

3. Backend Logic: JavaScript / Node.js (Sandboxed Code Execution Engine)

4. CRM Integration: HubSpot REST API

5. Error Queue & Review Layer: Google Sheets API

🎯 System Objectives
1. Reduce manual lead-processing overhead

2. Eliminate malformed CRM records

3. Improve speed-to-lead response time

4. Preserve relational CRM integrity

5. Create a fault-tolerant automation workflow
