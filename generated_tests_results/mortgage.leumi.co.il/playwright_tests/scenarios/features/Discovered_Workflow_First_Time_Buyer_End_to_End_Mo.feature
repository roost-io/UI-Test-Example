Feature: First-Time Buyer Digital Mortgage Approval Workflow
  As a first-time individual homebuyer,
  I want to apply for mortgage approval online via https://mortgage.leumi.co.il/minisite/mortgage,
  so that I can complete all steps, including input, validation, navigation, and receive the OTP business prompt
  without errors or missed actions.

  @critical @mortgage @e2e @firstTimeBuyer
  Scenario: End-to-End digital mortgage approval journey for individual user (no commitments, single property, all fields granularly validated)

    # HOMEPAGE INITIALIZATION
    Given I am on the homepage 'https://mortgage.leumi.co.il/minisite/mortgage'
    Then the cookie consent banner with button 'סגור' should be visible

    # COOKIE CONSENT
    When I click the cookie consent 'סגור' button
    Then the cookie consent banner should not be visible

    # START APPROVAL FLOW
    When I click the link 'לחץ להתחלת תהליך לקבלת משכנתא לפי נתוני נפח באת׳ר חיצוני' on the homepage
    Then a new browser tab should open
    And I should be on the 'Mortgage Request Form' page with URL 'https://leumimortgage.formtitan.com/ftproject/mortgagerequest'
    And the heading 'על איזו עסקה מדובר?' should be visible

    # TRANSACTION TYPE
    When I select the radio button labeled 'משכנתא לקניית דירה או בית קרקע'
    Then the radio button labeled 'משכנתא לקניית דירה או בית קרקע' should be selected

    When I click the button 'קדימה'
    Then the question 'מתי תכננת לבצע את העסקה?' should be visible

    # TRANSACTION TIMING
    When I select the radio button labeled 'יותר מ-3 חודשים'
    Then the radio button labeled 'יותר מ-3 חודשים' should be selected

    When I click the button 'קדימה'
    Then the question 'על איזה דירה אנחנו מדברים?' should be visible

    # PROPERTY TYPE
    When I select the radio button labeled 'דירה חדשה מקבלן'
    Then the radio button labeled 'דירה חדשה מקבלן' should be selected

    When I click the button 'המשך'
    Then the question 'מה מטרת הרכישה?' should be visible

    # PURCHASE PURPOSE (NO PROPERTY OWNED)
    When I select the radio button labeled 'דירה יחידה'
    Then the radio button labeled 'דירה יחידה' should be selected

    When I click the button 'המשך'
    Then the section for location selection should be visible with the combobox labeled 'עיר/יישוב'

    # CITY (LOCATION) - AUTOCOMPLETE
    When I fill in the 'עיר/יישוב' field with 'אחיסמך'
    Then the dropdown suggestion 'אחיסמך' should appear

    When I select the dropdown option 'אחיסמך' in the city suggestion list
    Then the 'עיר/יישוב' field should have the value 'אחיסמך' selected

    When I click the button 'המשך'
    Then the section 'רק אם ידוע לך, נשמח לדעת' should be visible

    # SKIP OPTIONAL INFO
    When I click the button 'המשך'
    Then the radio group labeled 'מחיר למשתכן' should be visible

    # PRICE PROGRAM SELECTION
    When I select the radio button labeled 'לא' in the 'מחיר למשתכן' radio group
    Then the radio button labeled 'לא' should be selected

    When I click the button 'המשך'
    Then the input field labeled 'כמה כותבים את הסכום' should be visible

    # PROPERTY PRICE
    When I fill in the 'כמה כותבים את הסכום' field with '2000000'
    Then the 'כמה כותבים את הסכום' field should show the value '2000000'

    When I click the button 'המשך'
    Then the question 'מי לוקחים משכנתא?' should be visible

    # MORTGAGEE SELECTION
    When I select the radio button labeled 'רק אני'
    Then the radio button labeled 'רק אני' should be selected

    When I click the button 'המשך'
    Then the section for adding children should be visible

    # NO CHILDREN (0 CHILDREN)
    When I click the button 'המשך'
    Then the input field labeled 'ממוצע נטו חודשי' should be visible

    # NET INCOME
    When I fill in the 'ממוצע נטו חודשי' field with '40000'
    Then the 'ממוצע נטו חודשי' field should show the value '40000'

    When I click the button 'המשך'
    Then the question 'מה סכום ההתחייבויות החודשיות שלך?' should be visible

    # COMMITMENTS (NONE)
    When I check the checkbox labeled 'אין לי כרגע התחייבויות'
    Then the checkbox labeled 'אין לי כרגע התחייבויות' should be checked

    When I click the button 'המשך'
    Then the heading 'פרטים אישיים' should be visible

    # PERSONAL DETAILS (FIELD-BY-FIELD) WITH STRICT HEBREW VALIDATION
    When I fill in the 'שם פרטי' field with 'דני'
    Then the 'שם פרטי' field should show the value 'דני'
    And the field validation for 'שם פרטי' should pass for Hebrew-only input

    When I fill in the 'שם משפחה' field with 'ישראלי'
    Then the 'שם משפחה' field should show the value 'ישראלי'
    And the field validation for 'שם משפחה' should pass

    When I fill in the 'מספר תעודת זהות' field with '123456789'
    Then the 'מספר תעודת זהות' field should show the value '123456789'
    And the field validation for 'מספר תעודת זהות' should pass

    When I fill in the 'תאריך לידה' field with '01/01/1992'
    Then the 'תאריך לידה' field should show the value '01/01/1992'
    And the field validation for 'תאריך לידה' should pass

    When I click the button 'המשך'
    Then the section for contact details should be visible

    # CONTACT INFO
    When I fill in the 'טלפון נייד' field with '0541234567'
    Then the 'טלפון נייד' field should show the value '0541234567'
    And the field validation for 'טלפון נייד' should pass

    When I fill in the 'מייל' field with 'testbuyer@example.com'
    Then the 'מייל' field should show the value 'testbuyer@example.com'
    And the field validation for 'מייל' should pass

    # CONSENT
    When I check the checkbox labeled 'סימון V'
    Then the checkbox labeled 'סימון V' should be checked

    When I click the button 'המשך'
    Then the OTP code prompt screen should appear
    And the input field for entering the OTP code should be visible

    # OTP MANUAL ENTRY (AUTOMATION EXCLUSION)
    Then I should be prompted to manually enter the OTP code as per instructions

    # SCENARIO END: State should be ready for business confirmation, with all steps and fields individually validated.

  # Edge Cases Covered:
  # - Hebrew-only input validation for 'שם פרטי'
  # - Automated retry in case of form validation errors
  # - Explicit check for consent checkbox selection
  # - Slow autocomplete dropdown, explicit selection of city
  # - Navigation and tab switching verified