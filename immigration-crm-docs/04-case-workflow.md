# Case Workflow Guide

## Purpose
This document explains the complete lifecycle of an immigration case from initial client contact through case closure. It covers how cases are created, managed, and progressed through the immigration process based on real attorney workflows.

## Who Uses This Information
- **Developers**: To understand business logic and workflow automation
- **Operations Managers**: To set up and manage case processes
- **Attorneys and Paralegals**: To understand case progression and responsibilities
- **Project Managers**: To track progress and identify bottlenecks

## Key Concepts

### What is a Case?
A case represents one immigration application or petition. Each case:
- Has a unique sequential number (2001, 2002, 2003, etc.)
- Involves specific parties (petitioner, beneficiary, derivatives)
- Follows a defined process with milestones
- Tracks documents, forms, and communications
- Has deadlines and time-sensitive requirements

### Case Statuses (Based on Real Attorney Workflow)
Unlike generic CRM systems, these statuses reflect actual immigration law practice:

1. **ONBOARDING** - Initial client setup and contract execution
2. **INFORMATION_COLLECTION** - Gathering client documents and questionnaire data
3. **BUSINESS_PLAN_CREATION** - Developing supporting business documentation (for business cases)
4. **WELL_POSITIONED_DOCUMENTS** - Organizing and preparing evidence documents
5. **LEGAL_DOCUMENTS_CREATION** - Drafting legal briefs, forms, and cover letters
6. **QUALITY_CONTROL** - Final review and accuracy checking
7. **MAIL_OFF_REQUEST** - Preparing physical application package
8. **APPLICATION_MAILED** - Sent to USCIS/immigration authorities
9. **APPLICATION_DELIVERED** - Confirmed delivery and receipt
10. **APPLICATION_PENDING** - Waiting for government decision
11. **CASE_CLOSED** - Final disposition received

### Non-Linear Status Progression
Unlike assembly-line processes, immigration cases can move between statuses as needed:
- Attorneys can change status in any order
- Cases may return to earlier statuses if issues arise
- Status changes trigger automatic client notifications
- Progress tracking adapts to non-linear workflow

## Case Creation Process

### Trigger Conditions
Cases are only created when BOTH conditions are met:
1. **Signed Contract**: Client has executed the legal services agreement
2. **Payment Received**: Initial invoice payment has been processed

### Who Creates Cases
- **Only Operations Managers** can create new cases
- Prevents unauthorized case creation
- Ensures proper contract and payment verification
- Maintains financial controls

### Case Creation Steps
1. **Contract Verification**: Operations manager confirms signed agreement
2. **Payment Confirmation**: Billing department confirms payment receipt
3. **Case Creation**: Manager creates case in system with sequential number
4. **Party Information**: Petitioner and beneficiary details are entered
5. **Template Application**: System applies case type template (forms, documents, tasks)
6. **Staff Assignment**: Attorney and paralegal are assigned to the case
7. **Client Notification**: Automated portal invitations sent to clients

### Case Number Generation
- Sequential numbering: 2001, 2002, 2003, etc.
- No gaps in sequence (helps with auditing)
- Year prefix optional: 2025-0001, 2025-0002
- Case numbers are permanent and never reused

## Milestone Management

### Dynamic Milestone System
Based on attorney feedback, the system provides clear, specific milestones rather than generic ones:

**Current Milestone Examples**
- "Attorney is completing Form G-28 and I-140"
- "Paralegal is reviewing your employment letters"
- "Preparing cover letter explaining nature of your employment"
- "Quality control review of completed application package"

**Not Generic Milestones Like**
- "Information Collection" (too vague)
- "Case Development" (meaningless to clients)
- "Pending Requests" (unhelpful)

### Milestone Visibility
- **Client View**: Clear explanation of what's happening and why
- **Staff View**: Specific tasks and responsibilities
- **Progress Tracking**: Percentage completion based on milestone advancement
- **Time Estimates**: Expected duration for each milestone

### Milestone Automation
The system generates milestones based on case type:

**EB-2 NIW Milestones**
1. Complete client questionnaire review
2. Draft petition letter highlighting achievements
3. Prepare Form I-140 and supporting forms
4. Organize evidence documents by category
5. Review and finalize application package
6. Submit to USCIS

**O-1A Milestones**
1. Review portfolio of achievements
2. Draft petition letter for extraordinary ability
3. Prepare Form I-129 and consultation letters
4. Compile media coverage and awards documentation
5. Finalize application for premium processing
6. Submit to USCIS

## Task Management

### Automated Task Generation
Unlike Camp Legal's manual task creation, this system automatically generates tasks:

**Case Type-Specific Tasks**
- Tasks are pre-defined for each immigration case type
- Automatically created when case is opened
- Include estimated time requirements
- Can be customized by operations managers

**Dynamic Task Creation**
- New tasks created based on case developments
- Example: "Client uploaded new passport - update forms"
- Example: "USCIS issued RFE - prepare response"
- Tasks trigger email notifications to assigned staff

### Task Assignment Rules
- **Multiple Assignment**: Tasks can be assigned to multiple staff members
- **Skill-Based Assignment**: Tasks routed based on staff expertise
- **Workload Balancing**: System considers current staff workload
- **Deadline Management**: Critical deadlines get priority assignment

### Task Templates
Operations managers maintain templates for common scenarios:

**New Case Tasks**
- Send welcome email to client
- Review signed contract and payment
- Set up case folder and file structure
- Schedule initial client call
- Generate document request list

**Form Preparation Tasks**
- Review client questionnaire responses
- Verify form auto-population accuracy
- Check for missing required information
- Prepare supporting documentation
- Review with supervising attorney

**Pre-Filing Tasks**
- Final accuracy review of all forms
- Verify all required documents are included
- Prepare filing fee payment
- Create application package with dividers
- Schedule filing appointment or mail date

## Status Change Management

### Who Can Change Status
- **Any assigned staff member** can change case status
- Promotes flexibility and removes bottlenecks
- All status changes are logged with user and timestamp
- Status changes trigger automatic notifications

### Status Change Notifications
When status changes:

**To Clients**
- Immediate email notification with status explanation
- Portal update shows new status and next steps
- Timeline updated with status change date
- Optional SMS notification for major milestones

**To Staff**
- Internal notification to all assigned team members
- Task list updated based on new status requirements
- Calendar events created for time-sensitive items
- Supervisor notification for major status changes

### Status Change Business Rules
- **Documentation Required**: Some status changes require explanation notes
- **Document Dependencies**: Certain statuses require specific documents
- **Approval Workflows**: Some changes may require supervisor approval
- **Reversal Tracking**: System tracks when cases move backward in status

## Progress Tracking

### Percentage Calculation
Progress is calculated based on:
- **Status Advancement**: Major factor in percentage calculation
- **Document Completion**: Required documents uploaded and approved
- **Form Completion**: Government forms completed and reviewed
- **Task Completion**: Case-specific tasks marked complete

### Visual Progress Indicators
- **Client Portal**: Simple progress bar with current status
- **Staff Dashboard**: Detailed breakdown of completion factors
- **Reports**: Progress tracking across multiple cases
- **Alerts**: Notifications when progress stalls or regresses

### Time Tracking Integration
Based on attorney feedback about timing importance:

**Automatic Time Tracking**
- Staff can start/stop timers for case work
- Time automatically logged to specific cases
- Integration with billing systems
- Reporting on time spent per case type

**Time Estimates vs. Actuals**
- System learns from historical data
- Provides more accurate estimates over time
- Identifies cases that may need additional resources
- Helps with client expectation management

## Communication Integration

### Status-Based Communication
Communication templates are tied to case status:

**Status Change Communications**
- Pre-written templates for each status transition
- Customizable based on case specifics
- Automatic sending with option for manual review
- Client language preferences considered

**Proactive Communication**
- Automatic reminders for missing documents
- Deadline alerts sent to clients and staff
- Weekly progress summaries
- Holiday and processing delay notifications

## Document and Form Integration

### Document Requirements by Status
Each status has associated document requirements:

**INFORMATION_COLLECTION Status**
- All personal documents (passport, birth certificate, etc.)
- Educational documents (degrees, transcripts)
- Employment documents (letters, pay stubs)
- Financial documents (tax returns, bank statements)

**LEGAL_DOCUMENTS_CREATION Status**
- All supporting documents finalized
- Forms completed and reviewed
- Cover letters drafted
- Evidence organized by legal argument

### Form Auto-Population Triggers
Status changes can trigger form updates:
- New information from client questionnaires
- Updated document uploads
- Changed personal circumstances
- Corrections from attorney review

## Quality Control Process

### Built-in Review Points
The system enforces quality control at key stages:

**Before Status Advancement**
- Required documents must be uploaded
- Forms must pass validation checks
- Attorney review may be required
- Client confirmation for major changes

**Pre-Filing Quality Control**
- Comprehensive checklist completion required
- Supervisor sign-off for first-time filers
- Document accuracy verification
- Fee calculation confirmation

### Error Prevention
- **Form Validation**: Real-time checking of form completion
- **Document Verification**: Automated checks for document quality
- **Deadline Monitoring**: Alerts before critical deadlines
- **Conflict Detection**: Warnings for conflicting information

## Case Closure Process

### Closure Triggers
Cases are closed when:
- USCIS approval is received
- Application is denied (with option to appeal)
- Client withdraws application
- Case is transferred to another attorney

### Closure Steps
1. **Final Documentation**: All decisions and correspondence filed
2. **Client Notification**: Final status communication sent
3. **File Archival**: Case data moved to archived status
4. **Retention Setup**: 7-year retention timer activated
5. **Billing Closure**: Final invoices generated and sent

### Post-Closure Access
- **Client Access**: Read-only access for 1 year
- **Staff Access**: Full access for active appeals or follow-up
- **Compliance Access**: Full access for audits and legal discovery
- **Archive Access**: Long-term storage according to legal requirements

## Workflow Automation

### Trigger-Based Actions
The system automates routine tasks:

**Document Upload Triggers**
- Staff notification of new documents
- Form field updates if applicable
- Status progression if requirements met
- Quality control checks initiated

**Deadline Triggers**
- Reminder emails at 30, 14, and 7 days before deadlines
- Escalation to supervisors for missed deadlines
- Client notifications about time-sensitive requirements
- Emergency contact activation for critical deadlines

### Integration with External Systems
**Calendar Integration**
- Important dates automatically added to staff calendars
- Client deadlines shared with client calendar systems
- Court date tracking for appeal cases
- Government office closure notifications

**Email Integration**
- All system communications logged
- Client replies routed to appropriate staff
- Automatic classification of email types
- Integration with existing firm email systems

## Reporting and Analytics

### Case Progress Reports
**Individual Case Reports**
- Status history and timeline
- Document completion status
- Time spent by staff member
- Client communication history

**Portfolio Reports**
- Cases by status across all clients
- Average processing times by case type
- Staff workload distribution
- Bottleneck identification

### Performance Metrics
**Efficiency Tracking**
- Average time in each status
- Comparison to industry benchmarks
- Staff productivity metrics
- Client satisfaction indicators

**Quality Metrics**
- Approval rates by case type
- RFE (Request for Evidence) rates
- Appeal and denial tracking
- Error rate analysis

## Future Workflow Enhancements

### Planned Features
**AI-Powered Insights**
- Predictive case outcome analysis
- Optimal case timing recommendations
- Risk factor identification
- Resource allocation optimization

**Advanced Automation**
- Smart document categorization
- Automated form field population
- Intelligent task prioritization
- Predictive deadline management

### Integration Possibilities
**Government System Integration**
- Real-time case status updates from USCIS
- Automatic receipt notice processing
- Decision notification integration
- Fee payment automation

**Third-Party Service Integration**
- Translation service integration
- Document apostille services
- Medical examination scheduling
- Background check coordination

## Questions This Guide Answers

1. **When does a case get created in the system?**
   - Only after both contract signing and payment receipt

2. **Can case status go backward?**
   - Yes, cases can move to any status as needed

3. **Who gets notified when status changes?**
   - All assigned staff and the client automatically

4. **How are tasks different from milestones?**
   - Tasks are specific work items; milestones are progress indicators

5. **What happens if a deadline is missed?**
   - Automatic escalation to supervisors and emergency procedures

6. **Can clients see internal attorney notes?**
   - Only notes marked as "client-visible"

## Next Steps
After understanding case workflow, review the Forms and Questionnaires guide to learn how client information is collected and used to populate government forms.