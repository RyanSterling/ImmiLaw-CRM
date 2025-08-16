# Document Management Guide

## Purpose
This document explains how the immigration CRM handles sensitive client documents like passports, Social Security cards, tax returns, and other personal files. The system prioritizes maximum security while ensuring easy access for authorized users.

## Who Uses This Information
- **Developers**: To understand document upload, storage, and security requirements
- **System Administrators**: To configure and maintain secure file storage
- **Compliance Officers**: To ensure proper handling of sensitive documents
- **Support Staff**: To troubleshoot document-related issues

## Key Concepts

### Document Security Levels
The system classifies all documents into four security levels:

**Level 1 - Critical (Maximum Security)**
- Social Security cards
- Passports and travel documents
- Birth certificates
- I-94 arrival/departure records
- Government-issued IDs

**Level 2 - High Security**
- Tax returns (personal and business)
- Pay stubs and employment records
- Bank statements and financial documents
- Medical records

**Level 3 - Medium Security**
- Academic transcripts and diplomas
- Letters of recommendation
- Employment verification letters
- Professional certifications

**Level 4 - Low Security**
- General correspondence
- Completed government forms
- Cover letters
- Non-sensitive business documents

### Document Lifecycle
Every document goes through these stages:

1. **Required**: System identifies document is needed for the case
2. **Requested**: Client is notified to upload the document
3. **Uploaded**: Client submits the document
4. **Under Review**: Staff verifies the document
5. **Approved**: Document meets requirements
6. **Archived**: Case is closed, document is retained securely

## Document Storage Architecture

### Why Cloudflare R2?
The system uses Cloudflare R2 for document storage because:
- **Cost Effective**: More affordable than other cloud storage options
- **Global Access**: Fast download speeds worldwide
- **Built-in Security**: Includes DDoS protection and encryption
- **Compliance Ready**: Meets GDPR, HIPAA, and SOC 2 requirements
- **Zero Egress Fees**: No charges for downloading documents

### Security Approach: Defense in Depth
The system uses multiple layers of security:

**Layer 1: Client-Side Encryption**
- Documents are encrypted on the user's device before upload
- Each document gets a unique encryption key
- Original files never leave the user's device unencrypted

**Layer 2: Secure Transfer**
- All uploads use military-grade TLS encryption
- Connection certificates are validated
- Failed transfers are automatically retried

**Layer 3: Cloud Storage Security**
- Files stored in geographically distributed data centers
- Multiple backup copies in different locations
- Physical security at storage facilities

**Layer 4: Access Control**
- Every file access requires authentication
- User permissions checked before each download
- Time-limited access tokens expire automatically

**Layer 5: Audit Logging**
- Every document access is recorded
- Logs include who, what, when, and why
- Suspicious activity triggers alerts

## Document Organization

### Folder Structure
Documents are organized logically within each case:

```
Case #2396 - EB-2 NIW for John Smith
├── Petitioner Documents (TechCorp Inc.)
│   ├── Business Registration
│   ├── Tax Returns
│   └── Job Offer Letter
├── Beneficiary Documents (John Smith)
│   ├── Personal Documents
│   │   ├── Passport
│   │   ├── Birth Certificate
│   │   └── Social Security Card
│   ├── Educational Documents
│   │   ├── Master's Degree
│   │   ├── Bachelor's Degree
│   │   └── Transcripts
│   └── Professional Documents
│       ├── Letters of Recommendation
│       ├── Publications
│       └── Awards
└── Derivative Documents (Jane Smith - Spouse)
    ├── Passport
    ├── Birth Certificate
    └── Marriage Certificate
```

### File Naming Convention
Files are automatically renamed for consistency and security:

**Format**: `[party]_[document-type]_[date]_[unique-id]`

**Examples**:
- `beneficiary_passport_20250816_abc123.enc`
- `petitioner_tax-return_20250816_def456.enc`
- `derivative_birth-cert_20250816_ghi789.enc`

## Upload Process

### From the Client's Perspective
1. **Log into Portal**: Client accesses their secure case portal
2. **View Required Documents**: System shows what documents are needed
3. **Select Document Type**: Client chooses what they're uploading
4. **Choose File**: Client selects file from their device
5. **Automatic Processing**: System encrypts and uploads the file
6. **Confirmation**: Client receives confirmation of successful upload
7. **Notification Sent**: Attorney team is automatically notified

### Behind the Scenes
1. **File Validation**: System checks file type, size, and format
2. **Encryption**: File is encrypted with a unique key on client's device
3. **Secure Upload**: Encrypted file is transferred to cloud storage
4. **Key Storage**: Encryption key is stored separately from the file
5. **Database Update**: Document record is created with metadata
6. **Access Token**: Temporary access token is generated for staff
7. **Notification**: Email alerts are sent to assigned staff

## Access Control

### Who Can Access What
**Clients (Petitioners and Beneficiaries)**
- Can upload documents for their own case
- Can view documents they uploaded
- Can see status of required vs. uploaded documents
- Cannot see documents uploaded by other parties
- Cannot access other clients' cases

**Derivatives (Spouse/Children)**
- No direct portal access for MVP
- Documents managed by primary beneficiary
- May get access in future versions

**Attorneys and Paralegals**
- Can view all documents for assigned cases
- Can download documents when needed
- Can mark documents as approved/rejected
- Can request additional documents
- Cannot access unassigned cases

**Operations Managers**
- Can access all documents across all cases
- Can change document requirements
- Can manage expired documents
- Full administrative access

### Time-Based Access
- Document access uses temporary tokens
- Tokens expire after 24 hours for security
- New tokens generated automatically when needed
- Expired tokens require re-authentication

## Document Requirements by Case Type

### EB-2 NIW Cases
**Personal Documents**
- Passport (current and all previous)
- Birth certificate
- Social Security card or evidence of eligibility

**Educational Documents**
- All degrees and diplomas
- Official transcripts
- Professional licenses or certifications

**Professional Documents**
- Letters of recommendation (minimum 6)
- Resume/CV
- Publications, patents, or awards
- Evidence of achievements in field

**Financial Documents**
- Recent tax returns
- Current pay stubs
- Evidence of lawful entry to US

### EB-1A Cases
**Personal Documents**
- Passport and travel history
- Birth certificate
- Social Security card

**Professional Evidence**
- International awards or recognition
- Membership in professional associations
- Published articles or research
- Evidence of judging others' work
- Media coverage of achievements
- High salary or remuneration evidence
- Leading role evidence

### O-1A Cases
**Personal Documents**
- Passport and I-94
- Birth certificate

**Professional Portfolio**
- Awards and recognition
- Media articles about achievements
- Letters from industry experts
- Evidence of high salary
- Contracts for events or exhibitions

## Security Features

### Automatic Document Expiration Tracking
The system monitors document expiration dates:
- **Passports**: Alerts 6 months before expiration
- **Work Authorization**: Alerts 90 days before expiration
- **Driver's License**: Alerts 30 days before expiration
- **Professional Licenses**: Custom alert timing

### Suspicious Activity Detection
The system watches for unusual patterns:
- Multiple failed download attempts
- Access from unusual locations
- Large numbers of document requests
- Attempts to access unauthorized cases

### Data Backup and Recovery
- Documents are backed up across multiple data centers
- Backup copies are tested monthly
- Recovery procedures are documented and tested
- Point-in-time recovery available for up to 7 years

## Common Issues and Solutions

### Document Upload Problems
**Issue**: "File too large" error
**Solution**: Maximum file size is 50MB. Use document scanner apps to compress PDFs

**Issue**: "Invalid file type" error
**Solution**: Accepted formats are PDF, JPG, PNG, and DOCX only

**Issue**: "Upload failed" error
**Solution**: Check internet connection and try again. Contact support if problem persists

### Document Quality Issues
**Issue**: Blurry or unreadable scans
**Solution**: Use good lighting and hold camera steady. Text should be clearly readable

**Issue**: Partial documents
**Solution**: Ensure entire document is captured, including all pages for multi-page documents

**Issue**: Wrong document uploaded
**Solution**: Delete incorrect document and upload correct one. Staff will be notified of change

### Access Issues
**Issue**: "Access denied" error
**Solution**: User may not have permission for this document. Contact case manager

**Issue**: "Document not found" error
**Solution**: Document may have been moved or deleted. Check with operations team

## Notification System

### Upload Notifications
When a client uploads a document:
1. Client receives immediate confirmation email
2. Assigned attorney gets notification within 15 minutes
3. Case status may automatically update
4. Document appears in staff task queue for review

### Missing Document Alerts
System automatically reminds clients about missing documents:
- First reminder: 3 days after case creation
- Second reminder: 1 week after first reminder
- Weekly reminders until document is uploaded
- Escalation to attorney after 1 month

### Security Alerts
Staff receive immediate alerts for:
- Suspicious download patterns
- Failed security checks
- Unusual access attempts
- System security updates

## Compliance and Legal Requirements

### Data Retention
- Documents retained for 7 years after case closure (legal requirement)
- Client can request document deletion after retention period
- System maintains audit log even after document deletion

### Privacy Compliance
- HIPAA compliance for medical documents
- GDPR compliance for EU clients
- SOC 2 compliance for security standards
- Regular security audits and penetration testing

### Legal Discovery
- System can produce documents for legal proceedings
- Access logs provide complete audit trail
- Documents can be authenticated for court use
- Chain of custody maintained throughout

## Integration with Other Systems

### Email System
- Document upload notifications
- Missing document reminders
- Security alerts
- Weekly summary reports

### Case Management
- Document status affects case progress
- Missing documents block case advancement
- Document approval enables next workflow steps

### Communication System
- Document-related messages in case chat
- Notifications when documents are discussed
- File sharing within secure conversations

## Future Enhancements

### Planned Features
- **OCR Text Recognition**: Automatic text extraction from uploaded documents
- **Smart Document Categorization**: AI-powered document type detection
- **Mobile App**: Native mobile apps for document capture
- **Digital Signatures**: Electronic signature capability
- **Version Control**: Track multiple versions of same document

### Integration Possibilities
- Direct scanner integration
- Cloud storage sync (Google Drive, Dropbox)
- Electronic health records for medical documents
- Government database verification

## Questions This Guide Answers

1. **Is my personal information secure?**
   - Yes, documents are encrypted before upload and stored in secure data centers

2. **Who can see my documents?**
   - Only attorneys assigned to your case and operations managers

3. **What happens if I upload the wrong document?**
   - You can delete and re-upload. Staff will be notified of the change

4. **How do I know my documents were received?**
   - You'll get email confirmation and can see status in your portal

5. **What if my passport expires during the case?**
   - System will alert you 6 months before expiration to renew

6. **Can I access my documents after the case is closed?**
   - Yes, for 7 years. After that, you need to request access

## Next Steps
After understanding document management, review the User Access Control guide to learn about different user types and what they can do in the system.