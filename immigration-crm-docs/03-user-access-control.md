# User Access Control Guide

## Purpose
This document explains who can access the immigration CRM, what they can do once logged in, and how the system controls access to sensitive case information. It covers both internal staff and external clients.

## Who Uses This Information
- **System Administrators**: To set up user accounts and permissions
- **Developers**: To implement proper access controls in the system
- **Operations Managers**: To understand how to grant and revoke access
- **Security Officers**: To audit and maintain system security

## Key Concepts

### User Categories
The system has two main categories of users:

**Internal Users (Staff)**
- Work for the law firm
- Have broad access to multiple cases
- Can perform administrative functions
- Always access through the main system interface

**External Users (Clients)**
- Are immigration applicants or sponsors
- Have limited access to their own case only
- Use a simplified client portal interface
- Cannot see other clients' information

### Permission Levels
Rather than complex role hierarchies, the system uses a simplified permission model:

**For Staff**: Single permission level with case-based access
- All attorneys and paralegals have the same system capabilities
- Access is controlled by case assignment, not job title
- Reduces complexity and training requirements

**For Clients**: Read-only access with limited write permissions
- Can view their case status and documents
- Can upload new documents
- Can send messages to their attorney team
- Cannot modify case data or see other cases

## Internal User Management

### Staff User Types
**Attorneys**
- Full access to assigned cases
- Can change case status and milestones
- Can review and approve documents
- Can communicate with clients
- Can generate forms and legal documents

**Paralegals** 
- Identical access to attorneys for simplicity
- Can perform all the same functions
- Reduces training complexity
- Prevents permission-based bottlenecks

**Operations Managers**
- Can access all cases, not just assigned ones
- Can create new cases in the system
- Can assign staff to cases
- Can manage user accounts
- Can view system-wide reports

### Case Assignment System
Access control is primarily managed through case assignments:

**How It Works**
1. Operations manager assigns staff to specific cases
2. Staff can only see cases they're assigned to
3. Multiple staff members can be assigned to one case
4. Staff can be assigned to multiple cases
5. Assignments can be changed at any time

**Benefits of This Approach**
- Simple to understand and manage
- Scales easily as firm grows
- Reduces accidental access to wrong cases
- Makes it clear who's responsible for each case

### Staff Authentication Process
1. **Initial Setup**: Operations manager creates staff account
2. **Email Invitation**: Staff receives secure login credentials
3. **First Login**: Staff sets up their password and 2FA
4. **Case Assignment**: Manager assigns staff to relevant cases
5. **Daily Access**: Staff logs in and sees only their assigned cases

## External User Management

### Client User Types
**Petitioners**
- Companies or individuals filing immigration petitions
- Get full portal access to track case progress
- Can upload documents and communicate with attorneys
- Examples: Tech companies sponsoring employees

**Beneficiaries**
- Individuals receiving the immigration benefit
- Get full portal access to manage their documents
- Can track case status and communicate with team
- Examples: Employees getting work visas

**Derivatives (Family Members)**
- Spouses and children of beneficiaries
- DO NOT get separate portal access in MVP
- Their information is managed by the beneficiary
- May get access in future system versions

### Client Invitation Process
When a case is created, clients need portal access:

1. **Case Creation**: Operations manager creates case with client information
2. **Automatic Invitation**: System generates secure invitation emails
3. **Email Delivery**: Clients receive personalized invitation links
4. **Account Setup**: Clients click link and create their portal account
5. **Portal Access**: Clients can immediately view their case

### Client Portal Restrictions
Clients have carefully limited access:

**What Clients CAN Do**
- View their case status and progress
- See list of required documents
- Upload documents to their case
- Download documents they've uploaded
- Send messages to their attorney team
- View case timeline and milestones
- Update their contact information

**What Clients CANNOT Do**
- See other clients' cases or information
- Modify case status or milestones
- Access attorney internal notes
- See billing or payment information
- Change case assignments
- View system administration functions

## Access Control Implementation

### Case-Based Security
The system ensures users only see what they should:

**For Staff**
- Database queries filter to only assigned cases
- Navigation menus only show accessible cases
- Direct URL access to unassigned cases is blocked
- All actions are logged with user information

**For Clients**
- Portal only shows their specific case
- Document uploads are limited to their case
- Messages are isolated to their case communication
- No access to system-wide functions

### Session Management
User sessions are managed securely:

**Session Duration**
- Staff sessions: 8 hours (full work day)
- Client sessions: 2 hours (security-focused)
- Automatic logout after inactivity
- Secure session token storage

**Multi-Device Access**
- Users can be logged in on multiple devices
- Each device gets a separate session token
- Logout from one device doesn't affect others
- Suspicious activity logs out all sessions

### Two-Factor Authentication (2FA)
All users must enable 2FA for additional security:

**Staff 2FA Requirements**
- Required for all staff accounts
- SMS or authenticator app options
- Backup codes provided for emergencies
- Re-authentication required for sensitive actions

**Client 2FA Requirements**
- Strongly recommended but not required initially
- Can be enabled by client in portal settings
- SMS-based for simplicity
- May become required based on case sensitivity

## Special Access Scenarios

### Emergency Access
Sometimes normal access patterns need to be bypassed:

**Staff Emergency Access**
- Operations managers can grant temporary access to any case
- Emergency access expires after 24 hours
- All emergency access is logged and reviewed
- Used for vacation coverage or urgent issues

**Client Emergency Access**
- Clients can reset passwords through email verification
- Account lockout after 5 failed attempts
- Phone verification available for account recovery
- Emergency contact can be designated

### Audit and Compliance Access
For legal and compliance purposes:

**Audit Trail Access**
- All user actions are logged with timestamps
- Logs include what was accessed and when
- Special compliance officers can review all access logs
- Logs are retained for 7 years minimum

**Legal Discovery Access**
- Court orders can require case data production
- Special legal access accounts for attorney review
- Read-only access prevents evidence tampering
- Complete access history is maintained

## Data Migration Access

### CSV Import Process
When law firms switch to this CRM from another system:

**Who Can Perform Imports**
- Only operations managers have import permissions
- Requires special training on data mapping
- Must verify data accuracy before import
- Import actions are logged and auditable

**Client Notification**
- Clients are notified when their data is imported
- Portal invitations sent after successful import
- Clients can verify their imported information
- Discrepancies can be reported and corrected

### Data Verification
After migration, data accuracy must be confirmed:

**Staff Verification Process**
- Random case sampling for accuracy checks
- Client contact information verification
- Document attachment validation
- Case status and milestone alignment

**Client Verification Process**
- Clients review imported personal information
- Document upload status confirmation
- Contact information updates if needed
- Approval confirmation before case work begins

## Communication Access Control

### In-Case Messaging System
The system includes secure messaging within each case:

**Message Visibility**
- Only case-assigned staff can see messages
- Clients can only see messages in their case
- Message history is retained permanently
- Deleted messages are soft-deleted (hidden, not removed)

**Email Integration**
- New messages trigger email notifications
- Both staff and clients get immediate alerts
- Email includes message preview but not full content
- Users click link to view full message in secure portal

**Message Permissions**
- All case participants can send messages
- Staff can mark messages as internal-only
- Clients cannot see internal staff discussions
- Message attachments follow document security rules

## Integration with External Systems

### Email System Integration
The CRM integrates with email for notifications:

**Outbound Email Access**
- System sends emails through secure mail service
- Templates prevent sensitive data exposure
- All emails are logged for audit purposes
- Bounced emails trigger alternative contact attempts

**Inbound Email Security**
- Clients cannot reply directly to system emails
- All communication must go through secure portal
- Prevents email spoofing and security breaches
- Maintains complete audit trail

### Payment System Integration
While maintaining access control:

**Payment Information Access**
- Billing staff can view payment status
- Clients can see their payment history
- Case staff cannot modify billing information
- Payment disputes are handled separately

## Troubleshooting Access Issues

### Common Access Problems
**"Access Denied" Errors**
- User may not be assigned to the case
- Session may have expired
- Account may be deactivated
- Contact operations manager for resolution

**"Case Not Found" Errors**
- Case number may be incorrect
- Case may not be assigned to current user
- Case may have been archived
- Verify case assignment with manager

**Login Failures**
- Check username and password accuracy
- Verify 2FA code is current
- Account may be locked after failed attempts
- Use password reset if needed

### User Account Maintenance
**Regular Maintenance Tasks**
- Review and update case assignments monthly
- Deactivate accounts for departed staff
- Update client contact information as needed
- Audit access logs for suspicious activity

**Seasonal Maintenance**
- Annual password reset requirements
- Review and update emergency contacts
- Validate backup authentication methods
- Update compliance and security training

## Future Access Control Enhancements

### Planned Features
**Enhanced Client Access**
- Derivative family member portal access
- Mobile app authentication
- Biometric login options
- Advanced notification preferences

**Advanced Staff Features**
- Role-based permissions (Attorney vs. Paralegal differences)
- Time-based access restrictions
- Location-based access controls
- Advanced audit reporting

### Integration Possibilities
**Single Sign-On (SSO)**
- Integration with firm's existing authentication
- Reduced password management burden
- Centralized access control
- Simplified user experience

**Advanced Security**
- Risk-based authentication
- Machine learning for suspicious activity detection
- Hardware security keys
- Advanced threat protection

## Questions This Guide Answers

1. **Can paralegals do everything attorneys can do?**
   - Yes, for simplicity all staff have the same permissions within assigned cases

2. **How do clients get access to their portal?**
   - They receive email invitations after their case is created

3. **Can a client see another client's case?**
   - No, clients can only access their own case information

4. **What happens if a staff member leaves the firm?**
   - Operations manager deactivates their account and reassigns their cases

5. **Can clients print documents from the portal?**
   - Yes, they can download and print documents they have permission to access

6. **How long do user sessions last?**
   - Staff: 8 hours, Clients: 2 hours, with automatic logout after inactivity

## Next Steps
After understanding user access control, review the Case Workflow guide to learn how cases move through the immigration process within this security framework.