# Data Organization Guide

## Purpose
This document explains how the immigration CRM organizes and stores information about cases, clients, documents, and all related data. Think of this as the blueprint for how all the information in the system fits together.

## Who Uses This Information
- **System Developers**: To understand what data needs to be stored and how it connects
- **Database Administrators**: To maintain and optimize the data storage
- **Product Managers**: To understand system capabilities and limitations
- **Quality Assurance**: To test data relationships and integrity

## Key Concepts

### What is a Case?
A case is the central unit of work in the system. Every immigration application is tracked as a case. Each case has:
- A unique case number (like "2396")
- A type (EB-2 NIW, EB-1A, O-1A, E-2, or Adjustment of Status)
- A current status showing where it is in the process
- Progress tracking from 0% to 100%
- Important dates and deadlines

### Understanding Case Parties
Every case involves multiple people, called "parties":

**Petitioner**: The person or company filing the petition
- Example: A tech company sponsoring an employee's visa
- Has full portal access to track the case

**Beneficiary**: The person receiving the immigration benefit
- Example: The employee getting the visa
- Has full portal access to upload documents and track progress

**Derivatives**: Family members (spouse and children) of the beneficiary
- They're included in the case but don't get separate portal access
- Their documents and forms are managed by the beneficiary

### Document Categories
Documents are organized by sensitivity level:

**Level 1 - Critical** (Highest Security)
- Social Security cards
- Passports
- Birth certificates
- I-94 arrival records

**Level 2 - High**
- Tax returns
- Pay stubs
- Bank statements

**Level 3 - Medium**
- Academic transcripts
- Letters of recommendation
- Employment letters

**Level 4 - Low**
- General correspondence
- Completed forms
- Cover letters

## How Data is Organized

### The Case Hierarchy
Think of the data structure like a filing cabinet:

```
Immigration CRM
├── Cases (Filing Cabinet Drawers)
│   ├── Case #2396 (One Drawer)
│   │   ├── Parties (Folders for People)
│   │   │   ├── Petitioner Info
│   │   │   ├── Beneficiary Info
│   │   │   └── Derivative Info
│   │   ├── Documents (Document Folders)
│   │   │   ├── Required Documents
│   │   │   └── Uploaded Documents
│   │   ├── Forms (Government Forms)
│   │   │   ├── Form G-28
│   │   │   ├── Form I-140
│   │   │   └── Other Required Forms
│   │   ├── Tasks (To-Do Lists)
│   │   ├── Notes (Communication History)
│   │   └── Messages (Client-Attorney Chat)
```

### Information Flow
1. **Case Creation**: Operations manager creates a case after contract signing and payment
2. **Party Assignment**: Petitioner and beneficiary information is added
3. **Document Requirements**: System automatically lists required documents based on case type
4. **Form Generation**: Required government forms are identified based on case type
5. **Task Creation**: Workflow tasks are automatically generated
6. **Progress Tracking**: System tracks completion percentage as items are finished

## Business Rules

### Case Creation Rules
- Only operations managers can create new cases
- A case requires both a signed contract AND received payment
- Case numbers are generated sequentially (2001, 2002, 2003, etc.)
- Each case must have at least one petitioner and one beneficiary

### Document Management Rules
- All documents must be associated with a specific party
- Documents have expiration dates (like passports)
- Each document upload creates an audit trail
- Sensitive documents require additional security measures
- Clients can only see their own documents

### Form Requirements by Case Type
Each case type requires specific government forms:

**EB-2 NIW Cases**
- Form I-140 (Main petition)
- Form G-28 (Attorney representation)
- Form ETA-9089 (Labor certification)
- Form I-907 (Premium processing - optional)
- Form I-485 (Adjustment of status - optional)

**EB-1A Cases**
- Form I-140 (Main petition)
- Form G-28 (Attorney representation)
- Form I-907 (Premium processing - optional)
- Form I-485 (Adjustment of status - optional)

**O-1A Cases**
- Form I-129 (Main petition)
- Form G-28 (Attorney representation)
- Form I-907 (Premium processing - optional)

**E-2 Cases**
- Form I-129 (Main petition)
- Form G-28 (Attorney representation)
- Form I-907 (Premium processing - optional)

**Adjustment of Status Cases**
- Form I-485 (Main application)
- Form G-28 (Attorney representation)

### Data Retention Requirements
- All case data must be retained for 7 years (legal requirement)
- Closed cases remain in the system but are archived
- Document access logs are permanent
- Deleted items are soft-deleted (marked as deleted but not removed)

## Status Workflow

Cases move through these statuses (not necessarily in order):

1. **ONBOARDING**: Initial client setup
2. **INFORMATION_COLLECTION**: Gathering client documents and data
3. **BUSINESS_PLAN_CREATION**: Developing supporting documentation
4. **WELL_POSITIONED_DOCUMENTS**: Preparing evidence documents
5. **LEGAL_DOCUMENTS_CREATION**: Drafting legal briefs and forms
6. **QUALITY_CONTROL**: Final review before submission
7. **MAIL_OFF_REQUEST**: Preparing physical mailing
8. **APPLICATION_MAILED**: Sent to USCIS
9. **APPLICATION_DELIVERED**: Confirmed delivery
10. **APPLICATION_PENDING**: Waiting for USCIS decision
11. **CASE_CLOSED**: Final status after decision

## Integration Points

### Connected Systems
- **Email System**: Sends notifications for status changes and new messages
- **Document Storage**: Secure cloud storage for uploaded files
- **Payment System**: Tracks payments and invoices per case
- **Calendar System**: Manages deadlines and appointments
- **Communication System**: In-app messaging between clients and attorneys

### Data That Flows Between Systems
- User authentication information
- Document upload notifications
- Payment confirmations
- Status change alerts
- Message notifications
- Task assignments

## Common Scenarios

### Scenario 1: New Client Onboarding
1. Client signs contract and makes payment
2. Operations manager creates case in system
3. System sends portal invitation to client email
4. Client creates account and logs in
5. Client sees required documents list
6. Client begins uploading documents

### Scenario 2: Family Application
1. Primary beneficiary's case is created
2. Spouse and children are added as derivatives
3. Each derivative's information is collected
4. Documents are organized by family member
5. Forms may be combined or separate depending on case type

### Scenario 3: Status Update
1. Attorney changes case status in system
2. System automatically emails client about status change
3. Client can log in to see new status and any action items
4. Progress percentage updates automatically

## Important Considerations

### Privacy and Security
- Each user can only see cases they're involved in
- Attorneys can only see cases they're assigned to
- Clients can only see their own case information
- All document access is logged for security audits

### Data Accuracy
- Client-entered data must be verified by staff
- Forms auto-populate from questionnaire responses
- Manual review required before form submission
- Changes to data create an audit trail

### System Performance
- Case searches need to be fast even with thousands of cases
- Document uploads should handle files up to 50MB
- Status updates should reflect immediately
- System should support multiple users working simultaneously

## Questions This Structure Answers

1. **How do we handle multiple family members in one case?**
   - They're added as derivatives under the main beneficiary
   
2. **What happens to data when a case is closed?**
   - It's archived but retained for 7 years
   
3. **Can clients see attorney notes?**
   - Only notes marked as "client-visible"
   
4. **How do we track who made changes?**
   - Every change is logged with user, timestamp, and what changed
   
5. **What if a document expires during the case?**
   - System tracks expiration dates and alerts when renewal is needed

## Next Steps
After understanding data organization, review the Document Management guide to learn how files are uploaded, stored, and accessed within this structure.