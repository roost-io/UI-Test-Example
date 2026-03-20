# Generated Test Scenarios Summary

## Overview

- **Total Scenarios**: 1
- **Application Base URL**: https://mortgage.leumi.co.il/minisite/mortgage
- **Generated On**: 2026-03-17 08:06:30

## Scenarios

### 1. Discovered Workflow: First-Time Buyer - End-to-End Mortgage Approval Journey
_Comprehensive test covering the first-time digital mortgage approval workflow for a single, individual, non-contractor, without commitments._

**Complexity**: High | **Priority**: High | **Risk Level**: High  
**Tags**: e2e, form-submission, validation, navigation, otp, consent, personal-information, error-handling, workflow  
**Est. Execution Time**: 185 seconds | **Flakiness Potential**: Low  

**Type**: End-to-End Business Workflow  
**Pages Involved:**
- https://mortgage.leumi.co.il/minisite/mortgage
- https://leumimortgage.formtitan.com/ftproject/mortgagerequest

#### Steps:
- Navigate to homepage
- Close cookie banner
- Click Start Approval Flow
- Switch to new tab for form
- Select 'משכנתא לקניית דירה או בית קיים'
- Click 'קדימה'
- Select 'יותר מ-3 חודשים'
- Click 'קדימה'
- Select 'דירה חדשה מקבלן'
- Click 'המשך'
- Select 'דירה יחידה' (No property owned)
- Click 'המשך'
- Input city ('אחיסמך'), select from dropdown
- Select city suggestion 'אחיסמך'
- Click 'המשך' to progress
- Click 'המשך' without filling intermediate data
- Select 'לא' for מחיר למשתכן
- Click 'המשך' after מחיר למשתכן selection
- Input property price (2,000,000)
- Click 'המשך' after price input
- Select 'רק אני' for mortgagees
- Click 'המשך' (0 children)
- Input net income (40,000)
- Click 'המשך' after income input
- Click commitments checkbox (אין לי כרגע התחייבויות)
- Click 'המשך' after commitments
- Input first name (strict Hebrew, use fallback as required)
- Input last name
- Input ID number
- Input date of birth
- Click 'המשך' after personal details
- Input phone number
- Input email address
- Check consent checkbox
- Click 'המשך' after contact info
- Click 'המשך' to advance to OTP prompt
- OTP code entry required

#### Expected Results:
- User completes mortgage workflow up to OTP prompt
- Validation and errors are handled for Hebrew-only fields and format
- Inputs match business rules and selectors precisely
- No unexpected errors or failures

---
