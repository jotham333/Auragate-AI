// ==========================================================
// 1. EXTRACT & PARSE RAW AI TEXT STRING
// ==========================================================
const incomingPayload = items[0].json;

let inputData = {};

try {
    // If the AI node wraps the JSON inside an "output" text key, parse it
    if (incomingPayload.output && typeof incomingPayload.output === 'string') {
        inputData = JSON.parse(incomingPayload.output);
    } else {
        // Fallback case if it directly returns a clean JSON object
        inputData = incomingPayload;
    }
} catch (e) {
    // Catch scenario where the AI sends completely broken text that can't be parsed
    return [{
        json: {
            isValid: false,
            extractedData: null,
            diagnosticLog: `CRITICAL_MALFORMED_JSON: Could not parse AI payload string. Raw: ${incomingPayload.output || 'Empty'}`
        }
    }];
}

// ==========================================================
// 2. CONFIGURATION, EXTRACTION & THRESHOLDS
// ==========================================================
const CONFIDENCE_THRESHOLD = 0.75; 

// Safely extract properties with fallback defaults from parsed object
const firstName = inputData.first_name || null;
const lastName = inputData.last_name || null;
const companyName = inputData.company || null;
const emailAddress = inputData.email || null;
const dealAmount = inputData.deal_amount !== undefined ? inputData.deal_amount : null;
const confidenceScore = inputData.confidence_score !== undefined ? parseFloat(inputData.confidence_score) : 0;

let isOutputValid = true;
let systemErrorNotes = [];

// ==========================================================
// 3. GATEKEEPER 1: AI CONFIDENCE EVALUATION
// ==========================================================
if (confidenceScore < CONFIDENCE_THRESHOLD) {
    isOutputValid = false;
    systemErrorNotes.push(`Low AI Extraction Confidence (${(confidenceScore * 100).toFixed(0)}%). Message text too ambiguous.`);
}

// ==========================================================
// 4. GATEKEEPER 2: EMAIL FORMATTING CHECKS
// ==========================================================
if (!emailAddress) {
    isOutputValid = false;
    systemErrorNotes.push("Missing required communication path (Email is null).");
} else if (!emailAddress.includes('@') || emailAddress.trim().endsWith('@')) {
    isOutputValid = false;
    systemErrorNotes.push(`Malformed email format intercepted: "${emailAddress}"`);
}

// ==========================================================
// 5. GATEKEEPER 3: DATA-TYPE & FINANCIAL VALIDATION
// ==========================================================
if (dealAmount === null || isNaN(dealAmount)) {
    isOutputValid = false;
    systemErrorNotes.push("Deal amount is missing or could not be parsed into a valid number.");
} else if (dealAmount < 0) {
    isOutputValid = false;
    systemErrorNotes.push(`Negative financial value detected (${dealAmount}). Pipeline parameters must be positive numbers.`);
}

// ==========================================================
// 6. OUTPUT OBJ FOR THE IF NODE
// ==========================================================
return [{
    json: {
        isValid: isOutputValid,
        extractedData: {
            first_name: firstName,
            last_name: lastName,
            company: companyName,
            email: emailAddress,
            deal_amount: dealAmount,
            confidence_score: confidenceScore
        },
        diagnosticLog: isOutputValid ? "PRISTINE_RECORD" : systemErrorNotes.join(" | ")
    }
}];
